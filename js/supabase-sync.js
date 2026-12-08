/**
 * MUBES_CLOUD — Sinkronisasi Real-Time Lintas Perangkat via Supabase
 * Project: oozmjwlwbzgnmpwyrhvm (ap-southeast-2)
 * Mendukung WebSocket Realtime (@supabase/supabase-js) + fallback REST + localStorage cache.
 */
(function (global) {
  const SUPABASE_URL = "https://oozmjwlwbzgnmpwyrhvm.supabase.co";
  const SUPABASE_KEY = "sb_publishable_YxFqYe1FCXaknpQIXpcwbA_eBJJ0dt4";
  const ROOM_CODE = "hipmi-mubes-2026";
  const CLIENT_ID = "cli_" + Math.random().toString(36).slice(2, 10) + "_" + Date.now().toString(36);

  let client = null;
  let realtimeChannel = null;
  let pollTimer = null;
  let pushTimer = null;
  let currentRevision = 0;
  let lastStatus = "idle";
  let callbacks = {
    onRemoteState: null,
    onStatusChange: null,
    onLogsUpdated: null
  };

  function emitStatus(status, detail) {
    lastStatus = status;
    if (typeof callbacks.onStatusChange === "function") {
      try { callbacks.onStatusChange(status, detail || ""); } catch (e) {}
    }
    try {
      global.dispatchEvent(new CustomEvent("mubes:cloud-status", { detail: { status, detail: detail || "", revision: currentRevision } }));
    } catch (e) {}
  }

  function getHeaders() {
    return {
      "apikey": SUPABASE_KEY,
      "Authorization": "Bearer " + SUPABASE_KEY,
      "Content-Type": "application/json",
      "Prefer": "return=representation"
    };
  }

  function ensureClient() {
    if (client) return client;
    if (global.supabase && typeof global.supabase.createClient === "function") {
      client = global.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
        realtime: { params: { eventsPerSecond: 10 } }
      });
    }
    return client;
  }

  function persistLocalSnapshot(payload) {
    if (!payload || typeof payload !== "object") return;
    if (!global.MUBES_SHARED || !global.localStorage) return;
    try {
      global.localStorage.setItem(global.MUBES_SHARED.STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {}
  }

  async function fetchWorkspaceRest() {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/mubes_workspaces?room_code=eq.${encodeURIComponent(ROOM_CODE)}&select=room_code,payload,revision,updated_by,updated_at`,
      { headers: getHeaders() }
    );
    if (!res.ok) throw new Error("HTTP " + res.status);
    const rows = await res.json();
    return Array.isArray(rows) && rows.length ? rows[0] : null;
  }

  async function upsertWorkspaceRest(payload, revision, updatedBy) {
    const body = {
      room_code: ROOM_CODE,
      payload,
      revision,
      updated_by: updatedBy || "Panitia",
      updated_at: new Date().toISOString()
    };
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/mubes_workspaces?on_conflict=room_code`,
      {
        method: "POST",
        headers: Object.assign({}, getHeaders(), { "Prefer": "resolution=merge-duplicates,return=representation" }),
        body: JSON.stringify(body)
      }
    );
    if (!res.ok) throw new Error("Upsert HTTP " + res.status);
    const rows = await res.json();
    return Array.isArray(rows) && rows.length ? rows[0] : body;
  }

  async function insertLogRest(actorRole, actorName, actionSummary) {
    if (!actionSummary) return;
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/mubes_activity_logs`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          room_code: ROOM_CODE,
          actor_role: String(actorRole || "Panitia").slice(0, 80),
          actor_name: String(actorName || "").slice(0, 80),
          action_summary: String(actionSummary).slice(0, 220)
        })
      });
    } catch (e) {}
  }

  async function fetchRecentLogs(limit = 15) {
    try {
      const sb = ensureClient();
      if (sb) {
        const { data, error } = await sb
          .from("mubes_activity_logs")
          .select("id,actor_role,actor_name,action_summary,created_at")
          .eq("room_code", ROOM_CODE)
          .order("created_at", { ascending: false })
          .limit(limit);
        if (!error && Array.isArray(data)) return data;
      }
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/mubes_activity_logs?room_code=eq.${encodeURIComponent(ROOM_CODE)}&select=id,actor_role,actor_name,action_summary,created_at&order=created_at.desc&limit=${limit}`,
        { headers: getHeaders() }
      );
      if (!res.ok) return [];
      const rows = await res.json();
      return Array.isArray(rows) ? rows : [];
    } catch (e) {
      return [];
    }
  }

  function handleIncomingRow(row, source) {
    if (!row || !row.payload || typeof row.payload !== "object") return false;
    const rev = Number(row.revision || 0);
    const meta = row.payload._syncMeta || {};
    if (meta.clientId === CLIENT_ID && rev <= currentRevision) {
      return false;
    }
    if (rev > 0 && rev < currentRevision) {
      return false;
    }
    if (rev === currentRevision && source !== "initial") {
      return false;
    }
    currentRevision = rev || currentRevision + 1;
    persistLocalSnapshot(row.payload);
    emitStatus("live", `Sinkron (${row.updated_by || "Tim"})`);
    if (typeof callbacks.onRemoteState === "function") {
      callbacks.onRemoteState(row.payload, row, source);
    }
    try {
      global.dispatchEvent(new CustomEvent("mubes:cloud-sync", { detail: { row, source } }));
    } catch (e) {}
    return true;
  }

  function startPollingFallback() {
    if (pollTimer) clearInterval(pollTimer);
    pollTimer = setInterval(async () => {
      try {
        const row = await fetchWorkspaceRest();
        if (row && Number(row.revision || 0) > currentRevision) {
          handleIncomingRow(row, "poll");
          refreshLogs();
        }
      } catch (e) {}
    }, 10000);
  }

  async function refreshLogs() {
    if (typeof callbacks.onLogsUpdated !== "function") return;
    const logs = await fetchRecentLogs(12);
    callbacks.onLogsUpdated(logs);
  }

  function subscribeRealtime() {
    const sb = ensureClient();
    if (!sb) {
      startPollingFallback();
      return;
    }
    if (realtimeChannel) {
      try { sb.removeChannel(realtimeChannel); } catch (e) {}
      realtimeChannel = null;
    }
    realtimeChannel = sb
      .channel("mubes-room-" + ROOM_CODE)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "mubes_workspaces",
          filter: `room_code=eq.${ROOM_CODE}`
        },
        (payload) => {
          if (payload && payload.new) {
            handleIncomingRow(payload.new, "realtime");
            refreshLogs();
          }
        }
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          emitStatus("live", "Realtime Aktif");
        } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          emitStatus("live", "Mode Sinkronisasi REST");
          startPollingFallback();
        }
      });
  }

  async function init(options = {}) {
    callbacks.onRemoteState = options.onRemoteState || callbacks.onRemoteState;
    callbacks.onStatusChange = options.onStatusChange || callbacks.onStatusChange;
    callbacks.onLogsUpdated = options.onLogsUpdated || callbacks.onLogsUpdated;
    emitStatus("connecting", "Menghubungkan Supabase...");

    try {
      let row = null;
      const sb = ensureClient();
      if (sb) {
        const { data, error } = await sb
          .from("mubes_workspaces")
          .select("room_code,payload,revision,updated_by,updated_at")
          .eq("room_code", ROOM_CODE)
          .maybeSingle();
        if (!error) row = data;
      }
      if (!row) {
        row = await fetchWorkspaceRest();
      }

      if (row && row.payload && Object.keys(row.payload).length > 0) {
        currentRevision = Number(row.revision || 1);
        handleIncomingRow(row, "initial");
        emitStatus("live", `Tersinkron (${row.updated_by || "Cloud"})`);
      } else if (options.initialState && typeof options.initialState === "object") {
        await pushImmediate(options.initialState, "Sistem", "Inisialisasi data master MUBES 2026 ke Supabase");
      } else {
        emitStatus("live", "Siap Sinkronisasi");
      }

      subscribeRealtime();
      await refreshLogs();
      return { connected: true, revision: currentRevision, room: ROOM_CODE };
    } catch (err) {
      emitStatus("offline", "Mode Lokal (Offline)");
      startPollingFallback();
      return { connected: false, error: err && err.message ? err.message : String(err) };
    }
  }

  async function pushImmediate(state, actorLabel, summary) {
    if (!state || typeof state !== "object") return false;
    emitStatus("syncing", "Menyimpan ke Cloud...");
    const nextRevision = Math.max(currentRevision + 1, Math.floor(Date.now() / 100));
    const stamped = Object.assign({}, state, {
      _syncMeta: {
        clientId: CLIENT_ID,
        updatedBy: actorLabel || "Panitia",
        summary: summary || "Update data",
        syncedAt: new Date().toISOString()
      }
    });
    currentRevision = nextRevision;
    persistLocalSnapshot(stamped);

    try {
      const sb = ensureClient();
      if (sb) {
        const { error } = await sb
          .from("mubes_workspaces")
          .upsert({
            room_code: ROOM_CODE,
            payload: stamped,
            revision: nextRevision,
            updated_by: actorLabel || "Panitia",
            updated_at: new Date().toISOString()
          }, { onConflict: "room_code" });
        if (error) throw error;
      } else {
        await upsertWorkspaceRest(stamped, nextRevision, actorLabel || "Panitia");
      }
      if (summary) {
        await insertLogRest(actorLabel || "Panitia", "", summary);
        await refreshLogs();
      }
      emitStatus("live", "Tersimpan di Cloud");
      return true;
    } catch (err) {
      emitStatus("offline", "Tersimpan Lokal (Offline)");
      return false;
    }
  }

  function schedulePush(state, actorLabel, summary, immediate = false) {
    if (pushTimer) clearTimeout(pushTimer);
    if (immediate) {
      return pushImmediate(state, actorLabel, summary);
    }
    pushTimer = setTimeout(() => {
      pushImmediate(state, actorLabel, summary);
    }, 280);
    return Promise.resolve(true);
  }

  global.MUBES_CLOUD = {
    ROOM_CODE,
    CLIENT_ID,
    SUPABASE_URL,
    init,
    pushState: schedulePush,
    pushImmediate,
    fetchRecentLogs,
    refreshLogs,
    getStatus: () => lastStatus,
    getRevision: () => currentRevision
  };
})(typeof window !== "undefined" ? window : globalThis);
