/**
 * EXECUTIVE CONTROL CENTER — MODE KETUA PELAKSANA
 * Terintegrasi penuh dengan MUBES_DATA, MUBES_SHARED, dan MUBES_CLOUD (Supabase).
 */
(function () {
  const STORAGE_KEY = (window.MUBES_SHARED && MUBES_SHARED.STORAGE_KEY) || 'mubes_hipmi_portal_state_v2';
  const EVENT_DATE_STR = '2026-12-19';

  const NAV_ITEMS = [
    { id: 'overview', label: 'Dashboard Ketua', icon: 'shield-check' },
    { id: 'meeting', label: 'Agenda Rapat', icon: 'mic' },
    { id: 'divisions', label: 'Monitoring Divisi', icon: 'layers' },
    { id: 'followup', label: 'Follow-up', icon: 'bell-ring' },
    { id: 'decisions', label: 'Keputusan Rapat', icon: 'gavel' },
    { id: 'risks', label: 'Risk Monitor', icon: 'alert-triangle' },
    { id: 'reminders', label: 'Reminder', icon: 'calendar-clock' },
    { id: 'dday', label: 'Checklist Hari H', icon: 'radio' },
    { id: 'postevent', label: 'Evaluasi & Arsip', icon: 'archive' }
  ];

  let activeView = 'overview';
  let activeMeetingId = 'MTG-01';
  let overviewFilters = { div: 'all', status: 'all', priority: 'all', deadline: 'all', pic: '' };
  let followupFilters = { search: '', div: 'all', indicator: 'all', priority: 'all', pic: '' };
  let decisionFilters = { category: 'all', status: 'all' };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function esc(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function todayIso() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function diffDaysFromToday(dateStr) {
    if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
    const t0 = new Date(todayIso() + 'T00:00:00+07:00').getTime();
    const t1 = new Date(dateStr + 'T00:00:00+07:00').getTime();
    return Math.round((t1 - t0) / (1000 * 60 * 60 * 24));
  }

  function buildFullSeedState() {
    const s = clone(MUBES_DATA.portalSeedData);
    const ex = clone(MUBES_DATA.executiveSeedData);
    const rabRows = [];
    MUBES_DATA.rab.kategori.forEach(k => {
      k.items.forEach(it => {
        const volNum = parseFloat(String(it.volume).replace(/[^\d.]/g, '')) || 1;
        const unitText = String(it.volume).replace(/[\d.\s]/g, '') || 'Paket';
        rabRows.push({
          kode: it.no,
          divisi: k.nama.includes('Konsumsi') ? 'enterprise' : k.nama.includes('Kesekretariatan') ? 'po' : k.nama.includes('Perlengkapan') ? 'medkraf' : 'ti',
          kategori: k.nama,
          uraian: it.uraian,
          volume: volNum,
          satuan: unitText,
          hargaSatuan: it.satuan,
          realisasi: 0,
          status: 'Rancangan',
          catatan: it.catatan
        });
      });
    });
    const riskRows = MUBES_DATA.mitigasiRisiko.map(r => ({
      id: r.id,
      risiko: r.risiko,
      divisi: r.kategori,
      dampak: r.dampak,
      kemungkinan: r.level === 'Kritis' ? 'Sedang' : r.level,
      level: r.level,
      mitigasi: r.mitigasi[0] || '',
      pic: 'Panitia Terkait',
      status: 'Terpantau'
    }));

    return {
      seedVersion: s.seedVersion || '2026-12-09-panitia-v3',
      execVersion: ex.execVersion || '2026-12-09-exec-v1',
      tasks: s.tasks,
      workPrograms: s.workPrograms,
      milestones: s.milestones,
      raciAssignments: s.raciAssignments,
      rabItems: rabRows,
      documents: s.documents,
      risks: riskRows,
      inventory: s.inventory,
      lpjStatus: s.lpjStatus,
      evaluations: s.evaluations,
      activityLogs: [],
      readinessChecklist: s.readinessChecklist || [],
      operationalRundown: (MUBES_DATA.rundown || []).map(r => ({
        ...r,
        statusOperasional: 'Menunggu',
        waktuAktual: r.waktu,
        catatanLapangan: ''
      })),
      issuesDecisions: s.issuesDecisions || [],
      meetingMinutes: s.meetingMinutes || [],
      decrees: s.decrees || [],
      handoverNotes: s.handoverNotes || [],
      panitiaGuide: s.panitiaActionGuide || [],
      sidangLive: s.sidangLive,
      settings: s.defaultSettings,
      meetings: ex.meetings,
      decisions: ex.decisions,
      riskRegister: ex.riskRegister,
      reminders: ex.reminders,
      dDayControls: ex.dDayControls,
      dataValidations: ex.dataValidations,
      postEvent: ex.postEvent
    };
  }

  function ensureExecutiveState(st) {
    const seed = buildFullSeedState();
    if (!st || typeof st !== 'object') return seed;
    Object.keys(seed).forEach(k => {
      if (st[k] === undefined || st[k] === null) st[k] = seed[k];
    });
    const hasOldKestari = Array.isArray(st.panitiaGuide) && st.panitiaGuide.some(g => g.id === 'kestari');
    if (st.seedVersion !== seed.seedVersion || hasOldKestari) {
      const doneMap = {};
      (st.panitiaGuide || []).forEach(g => (g.checklistPersiapan || []).forEach(c => { if (c && c.id && c.selesai) doneMap[c.id] = true; }));
      st.panitiaGuide = seed.panitiaGuide.map(g => ({
        ...g,
        checklistPersiapan: (g.checklistPersiapan || []).map(c => ({ ...c, selesai: Boolean(doneMap[c.id] || c.selesai) }))
      }));
      st.operationalRundown = (st.operationalRundown || []).map(r => (
        r && r.pic === 'Kestari & Keamanan' ? { ...r, pic: 'Sekretaris, Acara & Humas' } : r
      ));
      st.seedVersion = seed.seedVersion;
    }
    if (!Array.isArray(st.meetings) || !st.meetings.length) st.meetings = seed.meetings;
    if (!Array.isArray(st.decisions)) st.decisions = seed.decisions;
    if (!Array.isArray(st.riskRegister) || !st.riskRegister.length) st.riskRegister = seed.riskRegister;
    if (!Array.isArray(st.reminders) || !st.reminders.length) st.reminders = seed.reminders;
    if (!Array.isArray(st.dDayControls) || !st.dDayControls.length) st.dDayControls = seed.dDayControls;
    if (!Array.isArray(st.dataValidations) || !st.dataValidations.length) st.dataValidations = seed.dataValidations;
    if (!st.postEvent || typeof st.postEvent !== 'object') st.postEvent = seed.postEvent;
    if (Array.isArray(st.tasks)) {
      st.tasks = st.tasks.map(t => (
        t && t.isSimulation === undefined && /^TSK-(0[1-9]|10)$/.test(String(t.task_id || ''))
          ? { ...t, isSimulation: true }
          : t
      ));
    }
    st.execVersion = seed.execVersion;
    return st;
  }

  let appState = (() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return ensureExecutiveState(JSON.parse(raw));
    } catch (e) {}
    return buildFullSeedState();
  })();

  function showToast(msg) {
    const el = document.getElementById('execToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(window._execToastTimer);
    window._execToastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function saveState(summary) {
    const pill = document.getElementById('execCloudPill');
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
      if (pill) {
        pill.textContent = 'Menyimpan...';
        pill.className = 'pill pill-amber';
      }
      if (window.MUBES_CLOUD) {
        MUBES_CLOUD.pushState(appState, 'Ketua Pelaksana', summary || 'Update Executive Control Center', true);
      } else if (pill) {
        pill.textContent = 'Tersimpan Lokal';
        pill.className = 'pill pill-green';
      }
    } catch (e) {
      if (pill) {
        pill.textContent = 'Gagal Simpan';
        pill.className = 'pill pill-red';
      }
    }
  }

  function getTaskIndicator(task) {
    if (task.status === 'Selesai') return 'COMPLETED';
    if (task.status === 'Tertunda / terhambat') return 'BLOCKED';
    if (task.status === 'Menunggu review' || task.status === 'Perlu revisi') return 'WAITING CONFIRMATION';
    const d = diffDaysFromToday(task.due_date);
    if (d !== null) {
      if (d < 0) return 'OVERDUE';
      if (d === 0) return 'DUE TODAY';
      if (d === 1) return 'DUE TOMORROW';
    }
    return 'ON TRACK';
  }

  function indicatorPill(ind) {
    if (ind === 'OVERDUE') return '<span class="pill pill-red">OVERDUE</span>';
    if (ind === 'DUE TODAY') return '<span class="pill pill-amber">DUE TODAY</span>';
    if (ind === 'DUE TOMORROW') return '<span class="pill pill-gold">DUE TOMORROW</span>';
    if (ind === 'WAITING CONFIRMATION') return '<span class="pill pill-blue">WAITING CONFIRMATION</span>';
    if (ind === 'BLOCKED') return '<span class="pill pill-red">BLOCKED</span>';
    if (ind === 'COMPLETED') return '<span class="pill pill-green">COMPLETED</span>';
    return '<span class="pill">ON TRACK</span>';
  }

  function getDivisionName(divId) {
    const pg = (appState.panitiaGuide || []).find(p => p.id === divId);
    if (pg) return pg.nama;
    const dept = (MUBES_DATA.departemenKabinet || []).find(d => d.id === divId);
    return dept ? dept.nama : divId;
  }

  function getPanitiaDivisionOptions() {
    const list = [];
    (appState.panitiaGuide || []).forEach(p => list.push({ id: p.id, nama: p.nama }));
    (MUBES_DATA.departemenKabinet || []).forEach(d => list.push({ id: d.id, nama: `Dept: ${d.nama}` }));
    return list;
  }

  function computeMetrics() {
    const allTasks = appState.tasks || [];
    const actualTasks = allTasks.filter(t => !t.isSimulation);
    const simTasks = allTasks.filter(t => t.isSimulation);

    const total = actualTasks.length;
    const done = actualTasks.filter(t => t.status === 'Selesai').length;
    const running = actualTasks.filter(t => t.status === 'Berjalan' || t.status === 'Menunggu review' || t.status === 'Perlu revisi').length;
    const notStarted = actualTasks.filter(t => t.status === 'Belum dimulai').length;
    const overdue = actualTasks.filter(t => {
      const ind = getTaskIndicator(t);
      return ind === 'OVERDUE' || ind === 'BLOCKED';
    }).length;

    const guides = appState.panitiaGuide || [];
    let totalChecks = 0;
    let doneChecks = 0;
    guides.forEach(g => {
      (g.checklistPersiapan || []).forEach(c => {
        totalChecks++;
        if (c.selesai) doneChecks++;
      });
    });
    const panitiaPct = totalChecks ? Math.round((doneChecks / totalChecks) * 100) : 0;

    const readiness = appState.readinessChecklist || [];
    const readyDone = readiness.filter(r => r.status === 'Siap').length;
    const readinessPct = readiness.length ? Math.round((readyDone / readiness.length) * 100) : 0;

    const lpj = appState.lpjStatus || [];
    const lpjAvg = lpj.length ? Math.round(lpj.reduce((s, l) => s + Number(l.progresPersen || 0), 0) / lpj.length) : 0;

    const activeIssues = (appState.issuesDecisions || []).filter(i => i.status !== 'Selesai' && i.status !== 'Diputuskan').length;
    const pendingDecisions = (appState.decisions || []).filter(d => d.status !== 'Selesai').length;
    const highRisks = (appState.riskRegister || []).filter(r => (Number(r.kemungkinan || 1) * Number(r.dampak || 1)) >= 15 && r.status !== 'Terkendali').length;

    return {
      actualTasks,
      simTasks,
      total,
      done,
      running,
      notStarted,
      overdue,
      totalChecks,
      doneChecks,
      panitiaPct,
      readinessPct,
      lpjAvg,
      activeIssues,
      pendingDecisions,
      highRisks
    };
  }

  function renderNav() {
    const m = computeMetrics();
    const counts = {
      overview: m.pendingDecisions,
      meeting: (appState.meetings || []).length,
      divisions: (appState.panitiaGuide || []).length,
      followup: m.overdue + m.actualTasks.filter(t => t.status !== 'Selesai').length,
      decisions: m.pendingDecisions,
      risks: m.highRisks,
      reminders: (appState.reminders || []).filter(r => r.status !== 'Selesai').length,
      dday: (appState.dDayControls || []).filter(d => d.status === 'Selesai').length + '/10',
      postevent: (appState.decrees || []).length
    };

    const side = document.getElementById('execSidebarNav');
    if (side) {
      side.innerHTML = NAV_ITEMS.map(it => `
        <button type="button" class="exec-nav-btn ${activeView === it.id ? 'active' : ''}" onclick="window.ExecCenter.switchView('${it.id}')">
          <span class="exec-nav-btn-left">
            <i data-lucide="${it.icon}" style="width:16px;height:16px;flex-shrink:0;"></i>
            <span>${it.label}</span>
          </span>
          <span class="exec-nav-count tabular">${counts[it.id]}</span>
        </button>
      `).join('');
    }

    const mob = document.getElementById('execMobileTabs');
    if (mob) {
      mob.innerHTML = NAV_ITEMS.map(it => `
        <button type="button" class="exec-mob-pill ${activeView === it.id ? 'active' : ''}" onclick="window.ExecCenter.switchView('${it.id}')">${it.label}</button>
      `).join('');
    }
  }

  function getCountdownText() {
    const target = new Date('2026-12-19T08:00:00+07:00').getTime();
    const diff = target - Date.now();
    if (diff <= 0) return 'HARI H BERLANGSUNG';
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    return `H-${d} (${d} Hari ${h} Jam ${m} Menit)`;
  }

  // ── 1. DASHBOARD KETUA (EXECUTIVE OVERVIEW) ──
  function renderOverview() {
    const m = computeMetrics();
    const el = document.getElementById('view-overview');
    if (!el) return;

    const filteredActual = m.actualTasks.filter(t => {
      if (overviewFilters.div !== 'all' && t.division_id !== overviewFilters.div) return false;
      if (overviewFilters.status !== 'all' && t.status !== overviewFilters.status) return false;
      if (overviewFilters.priority !== 'all' && t.priority !== overviewFilters.priority) return false;
      if (overviewFilters.deadline !== 'all' && t.due_date !== overviewFilters.deadline) return false;
      if (overviewFilters.pic && !String(t.owner || '').toLowerCase().includes(overviewFilters.pic.toLowerCase())) return false;
      return true;
    });

    const dueTodayOrOverdue = m.actualTasks.filter(t => ['OVERDUE', 'DUE TODAY', 'BLOCKED'].includes(getTaskIndicator(t)));
    const criticalRisks = (appState.riskRegister || [])
      .map(r => ({ ...r, skor: Number(r.kemungkinan || 1) * Number(r.dampak || 1) }))
      .sort((a, b) => b.skor - a.skor)
      .slice(0, 3);
    const pendingDecs = (appState.decisions || []).filter(d => d.status !== 'Selesai');
    const nextMeeting = (appState.meetings || []).find(mt => mt.status !== 'Selesai') || (appState.meetings || [])[0];
    const stalledDivs = (appState.panitiaGuide || []).filter(g => (g.checklistPersiapan || []).every(c => !c.selesai));

    const divOptions = getPanitiaDivisionOptions();

    el.innerHTML = `
      <div class="exec-head">
        <div>
          <h1 class="exec-title">Dashboard Ketua Pelaksana</h1>
          <p class="exec-sub">Pusat kendali eksekutif persiapan MUBES HIPMI PT Telkom University Purwokerto — Sabtu, 19 Desember 2026 (08.00–17.30 WIB • Ruang Kelas Connecting).</p>
        </div>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <span class="pill pill-gold" id="execCountdownPill">${getCountdownText()}</span>
          <button class="btn btn-primary btn-sm" onclick="window.ExecCenter.switchView('meeting')">Mulai / Pimpin Rapat</button>
          <button class="btn btn-gold btn-sm" onclick="window.ExecCenter.openAddActualTaskModal()">+ Tugas Aktual</button>
        </div>
      </div>

      ${m.total === 0 ? `
        <div class="card" style="border-left:4px solid var(--gold); margin-bottom:1.1rem; background:#FFFDF8;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
            <div>
              <strong style="font-size:0.9rem;">Catatan Progres Aktual vs Data Simulasi</strong>
              <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:0.2rem;">
                Saat ini terdapat <strong>${m.simTasks.length} tugas simulasi/template</strong> dan <strong>0 tugas aktual</strong>. Tugas simulasi sengaja <strong>tidak dihitung</strong> sebagai progres nyata agar laporan Ketua akurat. Anda dapat menambah tugas aktual atau mengonversi tugas di tab Follow-up.
              </p>
            </div>
            <button class="btn btn-sm btn-primary" onclick="window.ExecCenter.switchView('followup')">Kelola &amp; Konversi Tugas</button>
          </div>
        </div>
      ` : ''}

      <div class="kpi-grid-exec">
        <button type="button" class="kpi-card" onclick="window.ExecCenter.switchView('followup')">
          <div class="kpi-lbl">Pekerjaan Aktual</div>
          <div class="kpi-val tabular">${m.total}</div>
          <div class="kpi-hint">${m.simTasks.length} item simulasi dikecualikan</div>
        </button>
        <button type="button" class="kpi-card" onclick="window.ExecCenter.jumpFollowup('COMPLETED')">
          <div class="kpi-lbl">Selesai</div>
          <div class="kpi-val tabular" style="color:var(--green);">${m.done}</div>
          <div class="kpi-hint">Klik untuk lihat detail</div>
        </button>
        <button type="button" class="kpi-card" onclick="window.ExecCenter.switchView('followup')">
          <div class="kpi-lbl">Berjalan / Belum Mulai</div>
          <div class="kpi-val tabular">${m.running} / ${m.notStarted}</div>
          <div class="kpi-hint">Aktif vs belum dimulai</div>
        </button>
        <button type="button" class="kpi-card" onclick="window.ExecCenter.jumpFollowup('OVERDUE')">
          <div class="kpi-lbl">Terlambat / Terhambat</div>
          <div class="kpi-val tabular" style="color:${m.overdue ? 'var(--red)' : 'var(--text-primary)'};">${m.overdue}</div>
          <div class="kpi-hint">Perlu ditagih segera</div>
        </button>
        <button type="button" class="kpi-card" onclick="window.ExecCenter.switchView('risks')">
          <div class="kpi-lbl">Kendala &amp; Risiko Tinggi</div>
          <div class="kpi-val tabular" style="color:${m.activeIssues + m.highRisks ? 'var(--amber)' : 'var(--text-primary)'};">${m.activeIssues} / ${m.highRisks}</div>
          <div class="kpi-hint">Isu aktif / skor risiko &ge;15</div>
        </button>
        <button type="button" class="kpi-card" onclick="window.ExecCenter.switchView('decisions')">
          <div class="kpi-lbl">Keputusan Menunggu</div>
          <div class="kpi-val tabular">${m.pendingDecisions}</div>
          <div class="kpi-hint">Belum tuntas dilaksanakan</div>
        </button>
        <button type="button" class="kpi-card" onclick="window.ExecCenter.switchView('divisions')">
          <div class="kpi-lbl">Checklist 6 Divisi</div>
          <div class="kpi-val tabular">${m.panitiaPct}%</div>
          <div class="progress-bar"><div class="progress-fill" style="width:${m.panitiaPct}%"></div></div>
        </button>
        <button type="button" class="kpi-card" onclick="window.ExecCenter.switchView('dday')">
          <div class="kpi-lbl">Kesiapan &amp; LPJ 9 Dept</div>
          <div class="kpi-val tabular">${m.readinessPct}% / ${m.lpjAvg}%</div>
          <div class="kpi-hint">Kesiapan acara / rata-rata LPJ</div>
        </button>
      </div>

      <!-- 9 EXECUTIVE QUESTIONS BRIEF -->
      <div class="grid-3">
        <div class="card">
          <div style="font-size:0.78rem; font-weight:800; color:var(--gold-dark); text-transform:uppercase; margin-bottom:0.45rem;">Yang Harus Ditagih Hari Ini</div>
          ${dueTodayOrOverdue.length ? dueTodayOrOverdue.slice(0, 4).map(t => `
            <div style="padding:0.45rem 0; border-bottom:1px solid var(--border); font-size:0.8rem;">
              <div style="font-weight:700;">${esc(t.title)}</div>
              <div style="color:var(--text-secondary);">PIC: ${esc(t.owner)} &bull; ${indicatorPill(getTaskIndicator(t))}</div>
            </div>
          `).join('') : '<p style="font-size:0.82rem; color:var(--text-secondary);">Belum ada tugas aktual terlambat hari ini.</p>'}
          <div style="margin-top:0.6rem; font-size:0.78rem; color:var(--text-secondary);">
            <strong>Divisi belum mencentang checklist:</strong> ${stalledDivs.length ? stalledDivs.map(d => esc(d.kode)).join(', ') : 'Semua divisi sudah mulai bergerak'}
          </div>
        </div>

        <div class="card">
          <div style="font-size:0.78rem; font-weight:800; color:var(--red); text-transform:uppercase; margin-bottom:0.45rem;">Kendala Kritis &amp; Keputusan Menunggu</div>
          ${criticalRisks.map(r => `
            <div style="padding:0.4rem 0; border-bottom:1px solid var(--border); font-size:0.8rem; display:flex; justify-content:space-between; gap:0.5rem;">
              <span><strong>${esc(r.risiko)}</strong> (${esc(r.pic)})</span>
              <span class="pill pill-red">Skor ${r.skor}</span>
            </div>
          `).join('')}
          <div style="margin-top:0.55rem; font-size:0.8rem;">
            <strong>Keputusan menunggu (${pendingDecs.length}):</strong>
            ${pendingDecs.length ? esc(pendingDecs[0].topik) : 'Semua keputusan sudah dijalankan'}
          </div>
        </div>

        <div class="card card-dark">
          <div style="font-size:0.76rem; font-weight:800; color:var(--gold-bright); text-transform:uppercase; margin-bottom:0.45rem;">Agenda Rapat Berikutnya &amp; Kesiapan</div>
          <div style="font-size:0.95rem; font-weight:700;">${nextMeeting ? esc(nextMeeting.judul) : 'Belum ada rapat'}</div>
          <div style="font-size:0.78rem; color:#D4D0C8; margin:0.25rem 0 0.65rem;">
            ${nextMeeting ? `${esc(nextMeeting.tanggal)} • ${esc(nextMeeting.waktu)} • ${esc(nextMeeting.status)}` : '-'}
          </div>
          <div style="font-size:0.8rem; padding:0.55rem 0.7rem; border-radius:8px; background:rgba(255,255,255,0.08); margin-bottom:0.7rem;">
            <strong>Apakah acara siap?</strong>
            <div style="color:${m.readinessPct >= 80 && m.panitiaPct >= 80 ? '#4ADE80' : '#FBBF24'}; font-weight:700; margin-top:0.15rem;">
              ${m.readinessPct >= 80 && m.panitiaPct >= 80 ? 'SIAP DILAKSANAKAN' : `BELUM FINAL (Checklist ${m.panitiaPct}% • Kesiapan ${m.readinessPct}%)`}
            </div>
          </div>
          <button class="btn btn-gold btn-sm" style="width:100%;" onclick="window.ExecCenter.switchView('meeting')">Buka Live Meeting Assistant &rarr;</button>
        </div>
      </div>

      <!-- FILTER TUGAS AKTUAL -->
      <div class="card" style="margin-bottom:1.25rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
          <h2 style="font-size:1rem; font-weight:800;">Filter Pekerjaan Aktual (${filteredActual.length})</h2>
          <button class="btn btn-sm" onclick="window.ExecCenter.resetOverviewFilters()">Reset Filter</button>
        </div>
        <div class="form-row" style="margin-bottom:0.85rem;">
          <select onchange="window.ExecCenter.setOverviewFilter('div', this.value)">
            <option value="all">Semua Divisi / Unit</option>
            ${divOptions.map(d => `<option value="${esc(d.id)}" ${overviewFilters.div === d.id ? 'selected' : ''}>${esc(d.nama)}</option>`).join('')}
          </select>
          <select onchange="window.ExecCenter.setOverviewFilter('status', this.value)">
            <option value="all">Semua Status</option>
            ${MUBES_DATA.portalSeedData.statuses.map(s => `<option value="${esc(s)}" ${overviewFilters.status === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
          </select>
          <select onchange="window.ExecCenter.setOverviewFilter('priority', this.value)">
            <option value="all">Semua Prioritas</option>
            ${MUBES_DATA.portalSeedData.priorities.map(p => `<option value="${esc(p)}" ${overviewFilters.priority === p ? 'selected' : ''}>${esc(p)}</option>`).join('')}
          </select>
          <input type="date" value="${esc(overviewFilters.deadline === 'all' ? '' : overviewFilters.deadline)}" onchange="window.ExecCenter.setOverviewFilter('deadline', this.value || 'all')" title="Filter Deadline">
          <input type="text" placeholder="Cari PIC..." value="${esc(overviewFilters.pic)}" oninput="window.ExecCenter.setOverviewFilter('pic', this.value)">
        </div>
        ${filteredActual.length ? `
          <div class="table-scroll">
            <table class="exec-table">
              <thead><tr><th>Tugas</th><th>Divisi</th><th>PIC</th><th>Prioritas</th><th>Deadline</th><th>Status</th><th>Progres</th></tr></thead>
              <tbody>
                ${filteredActual.map(t => `
                  <tr>
                    <td><strong>${esc(t.title)}</strong></td>
                    <td>${esc(getDivisionName(t.division_id))}</td>
                    <td>${esc(t.owner)}</td>
                    <td><span class="pill">${esc(t.priority)}</span></td>
                    <td class="tabular">${esc(t.due_date)}</td>
                    <td>${indicatorPill(getTaskIndicator(t))}</td>
                    <td class="tabular"><strong>${Number(t.progress || 0)}%</strong></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : '<p style="font-size:0.82rem; color:var(--text-secondary);">Tidak ada tugas aktual yang cocok dengan filter (tugas simulasi tidak ikut dihitung).</p>'}
      </div>

      <!-- PANEL VALIDASI DATA & KONSISTENSI DOKUMEN -->
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
          <div>
            <h2 style="font-size:1rem; font-weight:800;">Panel Validasi Data &amp; Konsistensi Dokumen</h2>
            <p style="font-size:0.78rem; color:var(--text-secondary);">Menandai perbedaan antar dokumen resmi tanpa mengubah isi dokumen secara sepihak.</p>
          </div>
        </div>
        <div class="table-scroll">
          <table class="exec-table">
            <thead>
              <tr>
                <th>Aspek Validasi</th>
                <th>Temuan Perbedaan Dokumen</th>
                <th>Pihak Berwenang</th>
                <th>Status Validasi</th>
                <th>Catatan Ketua</th>
              </tr>
            </thead>
            <tbody>
              ${(appState.dataValidations || []).map((v, idx) => `
                <tr>
                  <td><strong>${esc(v.item)}</strong></td>
                  <td style="font-size:0.78rem; color:var(--text-secondary);">${esc(v.detailDokumen)}</td>
                  <td><input type="text" value="${esc(v.pihakBerwenang)}" style="width:100%;" onchange="window.ExecCenter.updateValidation(${idx}, 'pihakBerwenang', this.value)"></td>
                  <td>
                    <select onchange="window.ExecCenter.updateValidation(${idx}, 'status', this.value)">
                      ${['SESUAI', 'PERLU KONFIRMASI', 'TIDAK KONSISTEN', 'SUDAH DISETUJUI'].map(st => `<option value="${st}" ${v.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                    </select>
                  </td>
                  <td><input type="text" value="${esc(v.catatan)}" style="width:100%;" onchange="window.ExecCenter.updateValidation(${idx}, 'catatan', this.value)"></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ── 2. MEETING ASSISTANT (LIVE MEETING) ──
  function renderMeeting() {
    const el = document.getElementById('view-meeting');
    if (!el) return;
    const meetings = appState.meetings || [];
    const mt = meetings.find(x => x.id === activeMeetingId) || meetings[0];
    if (!mt) {
      el.innerHTML = '<div class="card"><p>Belum ada rapat.</p></div>';
      return;
    }
    const agendas = mt.agendas || [];
    const agIdx = Math.min(Math.max(0, Number(mt.activeAgendaIndex || 0)), Math.max(0, agendas.length - 1));
    const ag = agendas[agIdx];
    const qStatuses = (MUBES_DATA.executiveSeedData && MUBES_DATA.executiveSeedData.questionStatuses) || ['BELUM DIBAHAS', 'SUDAH DIBAHAS', 'PERLU TINDAK LANJUT', 'SELESAI'];

    el.innerHTML = `
      <div class="exec-head">
        <div>
          <h1 class="exec-title">Meeting Assistant — Live Meeting</h1>
          <p class="exec-sub">Panduan langsung untuk memimpin rapat, mengecek pertanyaan tiap divisi, mencatat kendala, membuat keputusan, dan generate notulensi.</p>
        </div>
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap; align-items:center;">
          <select onchange="window.ExecCenter.selectMeeting(this.value)">
            ${meetings.map(x => `<option value="${esc(x.id)}" ${x.id === mt.id ? 'selected' : ''}>${esc(x.judul)} (${esc(x.status)})</option>`).join('')}
          </select>
          <button class="btn btn-sm" onclick="window.ExecCenter.createNewMeeting()">+ Rapat Baru</button>
          <button class="btn btn-gold btn-sm" onclick="window.ExecCenter.generateNotulensi('${esc(mt.id)}')">Generate Notulensi</button>
        </div>
      </div>

      <!-- HEADER RAPAT & LIVE CONTROLS -->
      <div class="card card-dark" style="margin-bottom:1rem;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.85rem;">
          <div style="flex:1; min-width:240px;">
            <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.35rem;">
              <span class="pill ${mt.status === 'LIVE' ? 'pill-green' : mt.status === 'Selesai' ? 'pill-blue' : 'pill-gold'}">${esc(mt.status)}</span>
              <span style="font-size:0.78rem; color:#D4D0C8;">${esc(mt.tanggal)} &bull; ${esc(mt.waktu)} &bull; ${esc(mt.lokasi || '')}</span>
            </div>
            <div style="font-size:1.15rem; font-weight:800;">${esc(mt.judul)}</div>
            <div style="font-size:0.78rem; color:#C7C2B8; margin-top:0.25rem;"><strong>Peserta:</strong> ${esc(mt.peserta)}</div>
            <div style="font-size:0.78rem; color:#C7C2B8; margin-top:0.15rem;"><strong>Koordinator:</strong> ${(mt.koordinatorHadir || []).map(esc).join(' &bull; ')}</div>
          </div>

          <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
            <button class="btn btn-gold btn-sm" onclick="window.ExecCenter.setMeetingStatus('${esc(mt.id)}', 'LIVE')">Mulai Rapat</button>
            <button class="btn btn-sm" onclick="window.ExecCenter.nextAgenda('${esc(mt.id)}')">Agenda Berikutnya &rarr;</button>
            <button class="btn btn-sm" style="background:#166534; color:#FFF; border-color:#166534;" onclick="window.ExecCenter.setMeetingStatus('${esc(mt.id)}', 'Selesai')">Selesaikan Rapat</button>
          </div>
        </div>
      </div>

      <div class="meeting-grid">
        <!-- DAFTAR AGENDA -->
        <div class="card">
          <div style="font-size:0.76rem; font-weight:800; text-transform:uppercase; color:var(--text-secondary); margin-bottom:0.55rem;">Agenda Pembahasan (${agendas.length})</div>
          ${agendas.map((item, i) => `
            <button type="button" class="agenda-step ${i === agIdx ? 'active' : ''}" onclick="window.ExecCenter.selectAgenda('${esc(mt.id)}', ${i})">
              <div style="display:flex; justify-content:space-between; gap:0.4rem; align-items:center;">
                <span style="font-size:0.78rem; font-weight:800;">${i + 1}. ${esc(item.divisiId.toUpperCase())}</span>
                <span class="pill ${item.status === 'SELESAI' ? 'pill-green' : item.status === 'PERLU TINDAK LANJUT' ? 'pill-amber' : item.status === 'SUDAH DIBAHAS' ? 'pill-blue' : ''}" style="font-size:0.65rem;">${esc(item.status)}</span>
              </div>
              <div style="font-size:0.76rem; color:var(--text-secondary); margin-top:0.2rem;">PIC: ${esc(item.pic)}</div>
            </button>
          `).join('')}
        </div>

        <!-- PANEL LIVE AGENDA AKTIF -->
        ${ag ? `
          <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.65rem; margin-bottom:0.85rem; padding-bottom:0.75rem; border-bottom:1px solid var(--border);">
              <div>
                <div style="font-size:0.74rem; font-weight:800; color:var(--gold-dark); text-transform:uppercase;">Agenda ${agIdx + 1} dari ${agendas.length}</div>
                <h2 style="font-size:1.15rem; font-weight:800;">${esc(ag.judul)}</h2>
                <div style="font-size:0.8rem; color:var(--text-secondary);">Penanggung Jawab: <strong>${esc(ag.pic)}</strong></div>
              </div>
              <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                <button class="btn btn-sm btn-primary" onclick="window.ExecCenter.markAgendaDiscussed('${esc(mt.id)}', ${agIdx})">Tandai Dibahas</button>
                <select onchange="window.ExecCenter.updateAgendaField('${esc(mt.id)}', ${agIdx}, 'status', this.value)">
                  ${qStatuses.map(st => `<option value="${st}" ${ag.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                </select>
              </div>
            </div>

            <!-- CHECKLIST PERTANYAAN DIVISI -->
            <div style="margin-bottom:1rem;">
              <div style="font-size:0.82rem; font-weight:800; margin-bottom:0.5rem;">Checklist Pertanyaan Wajib</div>
              <div style="display:grid; gap:0.5rem;">
                ${(ag.checklist || []).map((cq, qIdx) => `
                  <div style="border:1px solid var(--border); border-radius:10px; padding:0.65rem 0.75rem; background:var(--bg-page);">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem; flex-wrap:wrap;">
                      <div style="font-size:0.83rem; font-weight:600; flex:1 1 260px;">${qIdx + 1}. ${esc(cq.q)}</div>
                      <select onchange="window.ExecCenter.updateQuestion('${esc(mt.id)}', ${agIdx}, ${qIdx}, 'status', this.value)" style="font-size:0.74rem; padding:0.28rem 0.5rem;">
                        ${qStatuses.map(st => `<option value="${st}" ${cq.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                      </select>
                    </div>
                    <input type="text" placeholder="Catatan jawaban / temuan pertanyaan ini..." value="${esc(cq.catatan)}" style="width:100%; margin-top:0.4rem; font-size:0.78rem;" onchange="window.ExecCenter.updateQuestion('${esc(mt.id)}', ${agIdx}, ${qIdx}, 'catatan', this.value)">
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- CATATAN, KENDALA, KEPUTUSAN, PIC & DEADLINE -->
            <div style="display:grid; gap:0.75rem; border-top:1px solid var(--border); padding-top:0.85rem;">
              <div>
                <label style="font-size:0.78rem; font-weight:700; display:block; margin-bottom:0.25rem;">Catatan Pembahasan</label>
                <textarea id="agNote_${agIdx}" rows="2" placeholder="Catat poin diskusi langsung saat rapat..." onchange="window.ExecCenter.updateAgendaField('${esc(mt.id)}', ${agIdx}, 'catatan', this.value)">${esc(ag.catatan)}</textarea>
                <button class="btn btn-sm" style="margin-top:0.35rem;" onclick="window.ExecCenter.appendAgendaNote('${esc(mt.id)}', ${agIdx})">+ Tambah Catatan Cepat</button>
              </div>

              <div class="grid-2" style="margin-bottom:0;">
                <div>
                  <label style="font-size:0.78rem; font-weight:700; display:block; margin-bottom:0.25rem;">Kendala yang Disampaikan</label>
                  <textarea id="agIssue_${agIdx}" rows="2" placeholder="Tulis kendala jika ada..." onchange="window.ExecCenter.updateAgendaField('${esc(mt.id)}', ${agIdx}, 'kendala', this.value)">${esc(ag.kendala)}</textarea>
                  <button class="btn btn-sm btn-danger" style="margin-top:0.35rem;" onclick="window.ExecCenter.promoteAgendaIssue('${esc(mt.id)}', ${agIdx})">+ Tambah Kendala ke Daftar Isu</button>
                </div>
                <div>
                  <label style="font-size:0.78rem; font-weight:700; display:block; margin-bottom:0.25rem;">Keputusan Rapat</label>
                  <textarea id="agDec_${agIdx}" rows="2" placeholder="Tulis hasil keputusan..." onchange="window.ExecCenter.updateAgendaField('${esc(mt.id)}', ${agIdx}, 'keputusan', this.value)">${esc(ag.keputusan)}</textarea>
                  <button class="btn btn-sm btn-gold" style="margin-top:0.35rem;" onclick="window.ExecCenter.promoteAgendaDecision('${esc(mt.id)}', ${agIdx})">+ Buat Keputusan ke Decision Log</button>
                </div>
              </div>

              <div class="form-row">
                <div>
                  <label style="font-size:0.76rem; font-weight:700; display:block; margin-bottom:0.2rem;">Tetapkan PIC Tindak Lanjut</label>
                  <input type="text" value="${esc(ag.tindakLanjutPic)}" style="width:100%;" onchange="window.ExecCenter.updateAgendaField('${esc(mt.id)}', ${agIdx}, 'tindakLanjutPic', this.value)">
                </div>
                <div>
                  <label style="font-size:0.76rem; font-weight:700; display:block; margin-bottom:0.2rem;">Tetapkan Deadline Tindak Lanjut</label>
                  <input type="date" value="${esc(ag.tindakLanjutDeadline)}" style="width:100%;" onchange="window.ExecCenter.updateAgendaField('${esc(mt.id)}', ${agIdx}, 'tindakLanjutDeadline', this.value)">
                </div>
              </div>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  // ── 3. MONITORING DIVISI (6 DIVISI) ──
  function renderDivisions() {
    const el = document.getElementById('view-divisions');
    if (!el) return;
    const guides = appState.panitiaGuide || [];
    const actualTasks = (appState.tasks || []).filter(t => !t.isSimulation);

    const rows = guides.map(g => {
      const checks = g.checklistPersiapan || [];
      const divTasks = actualTasks.filter(t => t.division_id === g.id);
      const totalTugas = checks.length + divTasks.length;
      const selesai = checks.filter(c => c.selesai).length + divTasks.filter(t => t.status === 'Selesai').length;
      const berjalan = divTasks.filter(t => t.status === 'Berjalan' || t.status === 'Menunggu review' || t.status === 'Perlu revisi').length;
      const belumSelesai = totalTugas - selesai;
      const terlambat = divTasks.filter(t => getTaskIndicator(t) === 'OVERDUE').length;
      const kendala = divTasks.filter(t => t.status === 'Tertunda / terhambat' || (t.risk && t.risk !== '-')).length;
      const deadlines = divTasks.map(t => t.due_date).filter(Boolean).sort();
      const nearest = deadlines[0] || (checks.find(c => !c.selesai)?.target || '-');
      const updates = divTasks.map(t => t.updated_at).filter(Boolean).sort().reverse();
      const lastUpd = updates[0] || 'Belum ada update tugas';
      return { g, totalTugas, selesai, berjalan, belumSelesai, terlambat, kendala, nearest, lastUpd };
    });

    el.innerHTML = `
      <div class="exec-head">
        <div>
          <h1 class="exec-title">Monitoring 6 Divisi Panitia</h1>
          <p class="exec-sub">Klik nama divisi untuk membuka detail checklist persiapan dan catatan tanpa mengubah data secara otomatis.</p>
        </div>
        <button class="btn btn-gold btn-sm" onclick="window.ExecCenter.openAddActualTaskModal()">+ Tambah Tugas Divisi</button>
      </div>

      <div class="table-scroll">
        <table class="exec-table">
          <thead>
            <tr>
              <th>Nama Divisi</th>
              <th>Koordinator</th>
              <th>Total Tugas</th>
              <th>Selesai</th>
              <th>Berjalan</th>
              <th>Belum Selesai</th>
              <th>Terlambat</th>
              <th>Kendala</th>
              <th>Deadline Terdekat</th>
              <th>Update Terakhir</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => `
              <tr>
                <td>
                  <button type="button" class="btn btn-sm" style="font-weight:800; text-align:left; white-space:normal;" onclick="window.ExecCenter.openDivisionDetail('${esc(r.g.id)}')">
                    ${esc(r.g.nama)}
                  </button>
                </td>
                <td>${esc(r.g.koordinator)}</td>
                <td class="tabular"><strong>${r.totalTugas}</strong></td>
                <td class="tabular" style="color:var(--green); font-weight:700;">${r.selesai}</td>
                <td class="tabular">${r.berjalan}</td>
                <td class="tabular">${r.belumSelesai}</td>
                <td class="tabular" style="color:${r.terlambat ? 'var(--red)' : 'inherit'}; font-weight:700;">${r.terlambat}</td>
                <td class="tabular">${r.kendala}</td>
                <td>${esc(r.nearest)}</td>
                <td style="font-size:0.76rem; color:var(--text-secondary);">${esc(r.lastUpd)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // ── 4. FOLLOW-UP CENTER ──
  function renderFollowup() {
    const el = document.getElementById('view-followup');
    if (!el) return;
    const allTasks = appState.tasks || [];
    const divOptions = getPanitiaDivisionOptions();

    const filtered = allTasks.filter(t => {
      const ind = getTaskIndicator(t);
      if (followupFilters.div !== 'all' && t.division_id !== followupFilters.div) return false;
      if (followupFilters.indicator !== 'all' && ind !== followupFilters.indicator) return false;
      if (followupFilters.priority !== 'all' && t.priority !== followupFilters.priority) return false;
      if (followupFilters.pic && !String(t.owner || '').toLowerCase().includes(followupFilters.pic.toLowerCase())) return false;
      if (followupFilters.search) {
        const q = followupFilters.search.toLowerCase();
        const hay = `${t.task_id} ${t.title} ${t.owner} ${t.notes}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    el.innerHTML = `
      <div class="exec-head">
        <div>
          <h1 class="exec-title">Follow-up Center</h1>
          <p class="exec-sub">Daftar pekerjaan yang perlu ditindaklanjuti Ketua Pelaksana, lengkap dengan indikator tenggat dan copy reminder WhatsApp.</p>
        </div>
        <button class="btn btn-gold btn-sm" onclick="window.ExecCenter.openAddActualTaskModal()">+ Tambah Pekerjaan Aktual</button>
      </div>

      <div class="card" style="margin-bottom:1rem;">
        <div class="form-row">
          <input type="text" placeholder="Cari nama tugas, ID, atau catatan..." value="${esc(followupFilters.search)}" oninput="window.ExecCenter.setFollowupFilter('search', this.value)">
          <select onchange="window.ExecCenter.setFollowupFilter('div', this.value)">
            <option value="all">Semua Divisi</option>
            ${divOptions.map(d => `<option value="${esc(d.id)}" ${followupFilters.div === d.id ? 'selected' : ''}>${esc(d.nama)}</option>`).join('')}
          </select>
          <select onchange="window.ExecCenter.setFollowupFilter('indicator', this.value)">
            <option value="all">Semua Indikator</option>
            ${['OVERDUE', 'DUE TODAY', 'DUE TOMORROW', 'WAITING CONFIRMATION', 'BLOCKED', 'ON TRACK', 'COMPLETED'].map(i => `<option value="${i}" ${followupFilters.indicator === i ? 'selected' : ''}>${i}</option>`).join('')}
          </select>
          <select onchange="window.ExecCenter.setFollowupFilter('priority', this.value)">
            <option value="all">Semua Prioritas</option>
            ${MUBES_DATA.portalSeedData.priorities.map(p => `<option value="${esc(p)}" ${followupFilters.priority === p ? 'selected' : ''}>${esc(p)}</option>`).join('')}
          </select>
          <input type="text" placeholder="Filter PIC..." value="${esc(followupFilters.pic)}" oninput="window.ExecCenter.setFollowupFilter('pic', this.value)">
        </div>
      </div>

      <div style="display:grid; gap:0.75rem;">
        ${filtered.length ? filtered.map(t => {
          const ind = getTaskIndicator(t);
          return `
            <div class="card">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.6rem;">
                <div>
                  <div style="display:flex; gap:0.4rem; flex-wrap:wrap; align-items:center; margin-bottom:0.3rem;">
                    ${indicatorPill(ind)}
                    <span class="pill">${esc(t.priority)}</span>
                    ${t.isSimulation ? '<span class="pill pill-amber">Simulasi / Template</span>' : '<span class="pill pill-green">Data Aktual</span>'}
                    <span style="font-size:0.74rem; color:var(--text-secondary);">${esc(t.task_id)} &bull; ${esc(getDivisionName(t.division_id))}</span>
                  </div>
                  <div style="font-size:1rem; font-weight:800;">${esc(t.title)}</div>
                  <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:0.2rem;">
                    PIC: <strong>${esc(t.owner)}</strong> &bull; Deadline: <strong class="tabular">${esc(t.due_date || '-')}</strong> &bull; Update terakhir: ${esc(t.updated_at || '-')}
                  </div>
                </div>
                <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                  ${t.isSimulation ? `<button class="btn btn-sm" onclick="window.ExecCenter.convertToActual('${esc(t.task_id)}')">Jadikan Aktual</button>` : ''}
                  <button class="btn btn-gold btn-sm" onclick="window.ExecCenter.copyFollowupWA('${esc(t.task_id)}')">Copy Reminder WA</button>
                </div>
              </div>

              <div class="form-row" style="margin-top:0.75rem;">
                <select onchange="window.ExecCenter.updateTask('${esc(t.task_id)}', 'status', this.value)">
                  ${MUBES_DATA.portalSeedData.statuses.map(s => `<option value="${esc(s)}" ${t.status === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
                </select>
                <input type="text" placeholder="Catatan Ketua / tindak lanjut..." value="${esc(t.notes || '')}" onchange="window.ExecCenter.updateTask('${esc(t.task_id)}', 'notes', this.value)">
                <input type="text" placeholder="Link / bukti pekerjaan..." value="${esc(t.attachment_url || '')}" onchange="window.ExecCenter.updateTask('${esc(t.task_id)}', 'attachment_url', this.value)">
              </div>
            </div>
          `;
        }).join('') : '<div class="card"><p style="font-size:0.85rem; color:var(--text-secondary);">Tidak ada pekerjaan untuk filter ini.</p></div>'}
      </div>
    `;
  }

  // ── 5. DECISION LOG ──
  function renderDecisions() {
    const el = document.getElementById('view-decisions');
    if (!el) return;
    const cats = (MUBES_DATA.executiveSeedData && MUBES_DATA.executiveSeedData.decisionCategories) || ['Operasional', 'Administrasi', 'Anggaran', 'Persidangan', 'Perlengkapan', 'Komunikasi', 'Teknis'];
    const list = (appState.decisions || []).filter(d => {
      if (decisionFilters.category !== 'all' && d.kategori !== decisionFilters.category) return false;
      if (decisionFilters.status !== 'all' && d.status !== decisionFilters.status) return false;
      return true;
    });

    el.innerHTML = `
      <div class="exec-head">
        <div>
          <h1 class="exec-title">Decision Log — Keputusan Rapat</h1>
          <p class="exec-sub">Pusat pencatatan seluruh keputusan resmi. Keputusan yang belum selesai otomatis tampil di Dashboard Ketua.</p>
        </div>
      </div>

      <div class="card" style="margin-bottom:1rem;">
        <div style="font-size:0.84rem; font-weight:800; margin-bottom:0.55rem;">+ Catat Keputusan Baru</div>
        <div class="form-row" style="margin-bottom:0.5rem;">
          <input type="text" id="decTopik" placeholder="Topik keputusan">
          <select id="decKategori">${cats.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select>
          <input type="text" id="decPic" placeholder="Penanggung jawab">
          <input type="date" id="decDeadline" value="2026-12-15">
        </div>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <input type="text" id="decHasil" placeholder="Hasil keputusan..." style="flex:2 1 260px;">
          <input type="text" id="decCatatan" placeholder="Catatan tambahan (opsional)" style="flex:1 1 180px;">
          <button class="btn btn-primary" onclick="window.ExecCenter.addDecision()">Simpan Keputusan</button>
        </div>
      </div>

      <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.75rem;">
        <select onchange="window.ExecCenter.setDecisionFilter('category', this.value)">
          <option value="all">Semua Kategori</option>
          ${cats.map(c => `<option value="${esc(c)}" ${decisionFilters.category === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
        </select>
        <select onchange="window.ExecCenter.setDecisionFilter('status', this.value)">
          <option value="all">Semua Status</option>
          ${['Belum Dikerjakan', 'Sedang Dikerjakan', 'Selesai'].map(s => `<option value="${s}" ${decisionFilters.status === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </div>

      <div class="table-scroll">
        <table class="exec-table">
          <thead>
            <tr><th>Nomor</th><th>Tanggal</th><th>Kategori</th><th>Topik &amp; Hasil</th><th>PIC</th><th>Deadline</th><th>Status</th><th>Catatan</th></tr>
          </thead>
          <tbody>
            ${list.map(d => `
              <tr>
                <td class="tabular"><strong>${esc(d.nomor)}</strong></td>
                <td class="tabular">${esc(d.tanggal)}</td>
                <td><span class="pill pill-gold">${esc(d.kategori)}</span></td>
                <td><strong>${esc(d.topik)}</strong><div style="font-size:0.78rem; color:var(--text-secondary); margin-top:0.2rem;">${esc(d.hasil)}</div></td>
                <td><input type="text" value="${esc(d.pic)}" onchange="window.ExecCenter.updateDecision('${esc(d.id)}', 'pic', this.value)"></td>
                <td><input type="date" value="${esc(d.deadline)}" onchange="window.ExecCenter.updateDecision('${esc(d.id)}', 'deadline', this.value)"></td>
                <td>
                  <select onchange="window.ExecCenter.updateDecision('${esc(d.id)}', 'status', this.value)">
                    ${['Belum Dikerjakan', 'Sedang Dikerjakan', 'Selesai'].map(st => `<option value="${st}" ${d.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                  </select>
                </td>
                <td><input type="text" value="${esc(d.catatan || '')}" onchange="window.ExecCenter.updateDecision('${esc(d.id)}', 'catatan', this.value)"></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // ── 6. RISK MONITOR ──
  function renderRisks() {
    const el = document.getElementById('view-risks');
    if (!el) return;
    const sorted = (appState.riskRegister || [])
      .map(r => ({ ...r, skor: Number(r.kemungkinan || 1) * Number(r.dampak || 1) }))
      .sort((a, b) => b.skor - a.skor);

    el.innerHTML = `
      <div class="exec-head">
        <div>
          <h1 class="exec-title">Risk Monitor</h1>
          <p class="exec-sub">Diurutkan otomatis berdasarkan skor risiko tertinggi (Kemungkinan &times; Dampak). Risiko skor &ge;15 menjadi prioritas utama.</p>
        </div>
      </div>

      <div class="card" style="margin-bottom:1rem;">
        <div style="font-size:0.84rem; font-weight:800; margin-bottom:0.55rem;">+ Tambah Risiko Baru</div>
        <div class="form-row">
          <input type="text" id="rskNama" placeholder="Nama risiko">
          <input type="text" id="rskPic" placeholder="PIC mitigasi">
          <input type="number" id="rskProb" min="1" max="5" value="3" placeholder="Kemungkinan (1-5)">
          <input type="number" id="rskImp" min="1" max="5" value="4" placeholder="Dampak (1-5)">
          <input type="text" id="rskPlan" placeholder="Rencana cadangan">
          <button class="btn btn-primary" onclick="window.ExecCenter.addRisk()">Tambah</button>
        </div>
      </div>

      <div class="table-scroll">
        <table class="exec-table">
          <thead>
            <tr><th>Risiko</th><th>Kemungkinan (1–5)</th><th>Dampak (1–5)</th><th>Skor</th><th>PIC Mitigasi</th><th>Rencana Cadangan</th><th>Status</th></tr>
          </thead>
          <tbody>
            ${sorted.map(r => `
              <tr>
                <td><strong>${esc(r.risiko)}</strong><div style="font-size:0.74rem; color:var(--text-secondary);">${esc(r.kategori || 'Operasional')}</div></td>
                <td><input type="number" min="1" max="5" value="${Number(r.kemungkinan)}" style="width:66px;" onchange="window.ExecCenter.updateRisk('${esc(r.id)}', 'kemungkinan', Number(this.value))"></td>
                <td><input type="number" min="1" max="5" value="${Number(r.dampak)}" style="width:66px;" onchange="window.ExecCenter.updateRisk('${esc(r.id)}', 'dampak', Number(this.value))"></td>
                <td class="tabular"><span class="pill ${r.skor >= 15 ? 'pill-red' : r.skor >= 9 ? 'pill-amber' : 'pill-green'}">${r.skor}</span></td>
                <td><input type="text" value="${esc(r.pic)}" onchange="window.ExecCenter.updateRisk('${esc(r.id)}', 'pic', this.value)"></td>
                <td><input type="text" value="${esc(r.rencanaCadangan)}" style="width:100%;" onchange="window.ExecCenter.updateRisk('${esc(r.id)}', 'rencanaCadangan', this.value)"></td>
                <td>
                  <select onchange="window.ExecCenter.updateRisk('${esc(r.id)}', 'status', this.value)">
                    ${['Terpantau', 'Mitigasi Aktif', 'Terkendali', 'Kritis'].map(st => `<option value="${st}" ${r.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                  </select>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // ── 7. SMART REMINDER ──
  function renderReminders() {
    const el = document.getElementById('view-reminders');
    if (!el) return;
    const perm = typeof Notification !== 'undefined' ? Notification.permission : 'unsupported';
    const items = appState.reminders || [];

    el.innerHTML = `
      <div class="exec-head">
        <div>
          <h1 class="exec-title">Smart Reminder &amp; Countdown (19 Desember 2026)</h1>
          <p class="exec-sub">Milestone H-10 hingga H-0 dapat diedit dan tersinkron ke Supabase. Pengingat browser aktif saat halaman dibuka jika diizinkan.</p>
        </div>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <span class="pill pill-gold">${getCountdownText()}</span>
          <button class="btn btn-sm btn-primary" onclick="window.ExecCenter.requestBrowserNotify()">
            ${perm === 'granted' ? 'Notifikasi Browser Aktif' : perm === 'denied' ? 'Notifikasi Diblokir Browser' : 'Aktifkan Notifikasi Browser'}
          </button>
        </div>
      </div>

      <div class="card" style="margin-bottom:1rem;">
        <div style="font-size:0.84rem; font-weight:800; margin-bottom:0.55rem;">+ Tambah Milestone Reminder</div>
        <div class="form-row">
          <input type="text" id="remLabel" placeholder="Label (mis. H-4)">
          <input type="date" id="remDate" value="2026-12-15">
          <input type="text" id="remNama" placeholder="Nama pekerjaan">
          <input type="text" id="remPic" placeholder="PIC">
          <input type="text" id="remNext" placeholder="Tindakan berikutnya">
          <button class="btn btn-primary" onclick="window.ExecCenter.addReminder()">Tambah</button>
        </div>
      </div>

      <div class="table-scroll">
        <table class="exec-table">
          <thead>
            <tr><th>Milestone</th><th>Deadline</th><th>Sisa Waktu</th><th>Pekerjaan</th><th>PIC</th><th>Status</th><th>Tindakan Berikutnya</th></tr>
          </thead>
          <tbody>
            ${items.map(r => {
              const d = diffDaysFromToday(r.targetDate);
              const remText = d === null ? '-' : d < 0 ? `Terlewat ${Math.abs(d)} hari` : d === 0 ? 'HARI INI' : `${d} hari lagi`;
              return `
                <tr>
                  <td><input type="text" value="${esc(r.label)}" style="width:72px;" onchange="window.ExecCenter.updateReminder('${esc(r.id)}', 'label', this.value)"></td>
                  <td><input type="date" value="${esc(r.targetDate)}" onchange="window.ExecCenter.updateReminder('${esc(r.id)}', 'targetDate', this.value)"></td>
                  <td class="tabular"><span class="pill ${d !== null && d <= 0 && r.status !== 'Selesai' ? 'pill-red' : 'pill-gold'}">${remText}</span></td>
                  <td><input type="text" value="${esc(r.nama)}" style="width:100%;" onchange="window.ExecCenter.updateReminder('${esc(r.id)}', 'nama', this.value)"></td>
                  <td><input type="text" value="${esc(r.pic)}" onchange="window.ExecCenter.updateReminder('${esc(r.id)}', 'pic', this.value)"></td>
                  <td>
                    <select onchange="window.ExecCenter.updateReminder('${esc(r.id)}', 'status', this.value)">
                      ${['Belum dimulai', 'Berjalan', 'Selesai'].map(st => `<option value="${st}" ${r.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                    </select>
                  </td>
                  <td><input type="text" value="${esc(r.tindakanBerikutnya)}" style="width:100%;" onchange="window.ExecCenter.updateReminder('${esc(r.id)}', 'tindakanBerikutnya', this.value)"></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // ── 8. D-DAY CONTROL CENTER ──
  function renderDDay() {
    const el = document.getElementById('view-dday');
    if (!el) return;
    const live = appState.sidangLive || {};
    const activeSession = (appState.operationalRundown || []).find(r => Number(r.id) === Number(live.activeRundownId || 1)) || (appState.operationalRundown || [])[0];
    const controls = appState.dDayControls || [];

    el.innerHTML = `
      <div class="exec-head">
        <div>
          <h1 class="exec-title">D-Day Control Center — 19 Desember 2026</h1>
          <p class="exec-sub">Kendali operasional 10 sektor hari-H. Timer dan kuorum membaca langsung state tunggal <code>sidangLive</code> (terintegrasi dengan <code>sidang.html</code>).</p>
        </div>
        <a href="sidang.html" class="btn btn-gold btn-sm">Buka Layar Sidang Proyektor (sidang.html) &rarr;</a>
      </div>

      <div class="card card-dark" style="margin-bottom:1.1rem;">
        <div class="grid-3" style="margin-bottom:0;">
          <div>
            <div style="font-size:0.72rem; color:var(--gold-bright); font-weight:800; text-transform:uppercase;">Sesi Sidang Live (sidang.html)</div>
            <div style="font-size:1rem; font-weight:800; margin-top:0.2rem;">${activeSession ? esc(activeSession.sesi) : '-'}</div>
            <div style="font-size:0.78rem; color:#C7C2B8;">${activeSession ? `${esc(activeSession.waktu)} • PIC: ${esc(activeSession.pic)}` : ''}</div>
          </div>
          <div>
            <div style="font-size:0.72rem; color:var(--gold-bright); font-weight:800; text-transform:uppercase;">Kuorum Kehadiran Live</div>
            <div style="display:flex; align-items:center; gap:0.5rem; margin-top:0.25rem;">
              <strong class="tabular" style="font-size:1.5rem;">${Number(live.quorumCount || 0)} / 51</strong>
              <button class="btn btn-sm" onclick="window.ExecCenter.adjustQuorum(-1)">-1</button>
              <button class="btn btn-gold btn-sm" onclick="window.ExecCenter.adjustQuorum(1)">+1</button>
            </div>
          </div>
          <div>
            <div style="font-size:0.72rem; color:var(--gold-bright); font-weight:800; text-transform:uppercase;">Pindah Sesi Aktif</div>
            <select style="width:100%; margin-top:0.25rem;" onchange="window.ExecCenter.setActiveRundown(Number(this.value))">
              ${(appState.operationalRundown || []).map(r => `<option value="${r.id}" ${Number(r.id) === Number(live.activeRundownId) ? 'selected' : ''}>${r.id}. ${esc(r.sesi)}</option>`).join('')}
            </select>
          </div>
        </div>
      </div>

      <div class="table-scroll">
        <table class="exec-table">
          <thead>
            <tr><th>Bagian Operasional Hari-H</th><th>PIC</th><th>Status</th><th>Catatan Lapangan</th><th>Update Terakhir</th></tr>
          </thead>
          <tbody>
            ${controls.map(c => `
              <tr>
                <td><strong>${esc(c.bagian)}</strong></td>
                <td><input type="text" value="${esc(c.pic)}" onchange="window.ExecCenter.updateDDay('${esc(c.id)}', 'pic', this.value)"></td>
                <td>
                  <select onchange="window.ExecCenter.updateDDay('${esc(c.id)}', 'status', this.value)">
                    ${['Belum Dimulai', 'Siap', 'Berjalan', 'Kendala', 'Selesai'].map(st => `<option value="${st}" ${c.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                  </select>
                </td>
                <td><input type="text" value="${esc(c.catatan)}" style="width:100%;" onchange="window.ExecCenter.updateDDay('${esc(c.id)}', 'catatan', this.value)"></td>
                <td class="tabular" style="font-size:0.76rem; color:var(--text-secondary);">${esc(c.updatedAt)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // ── 9. POST EVENT & EVALUATION ──
  function renderPostEvent() {
    const el = document.getElementById('view-postevent');
    if (!el) return;
    const m = computeMetrics();
    const totalPlan = (appState.rabItems || []).reduce((s, r) => s + (Number(r.volume || 0) * Number(r.hargaSatuan || 0)), 0);
    const totalReal = (appState.rabItems || []).reduce((s, r) => s + Number(r.realisasi || 0), 0);
    const pe = appState.postEvent || {};

    el.innerHTML = `
      <div class="exec-head">
        <div>
          <h1 class="exec-title">Post Event, Evaluasi &amp; Arsip</h1>
          <p class="exec-sub">Rekapitulasi akhir kepanitiaan, realisasi RAB, keputusan sidang, dokumen ketetapan, dan rekomendasi periode selanjutnya.</p>
        </div>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" onclick="window.ExecCenter.exportJson()">Export Arsip JSON</button>
          <button class="btn btn-sm" onclick="window.print()">Cetak Laporan</button>
        </div>
      </div>

      <div class="kpi-grid-exec">
        <div class="kpi-card"><div class="kpi-lbl">Checklist 6 Divisi</div><div class="kpi-val tabular">${m.panitiaPct}%</div></div>
        <div class="kpi-card"><div class="kpi-lbl">Realisasi / RAB</div><div class="kpi-val tabular">Rp ${totalReal.toLocaleString('id-ID')}</div><div class="kpi-hint">dari Rp ${totalPlan.toLocaleString('id-ID')}</div></div>
        <div class="kpi-card"><div class="kpi-lbl">Keputusan Rapat</div><div class="kpi-val tabular">${(appState.decisions || []).length}</div></div>
        <div class="kpi-card"><div class="kpi-lbl">Ketetapan MUBES</div><div class="kpi-val tabular">${(appState.decrees || []).length}</div></div>
      </div>

      <div class="grid-2">
        <div class="card" style="display:grid; gap:0.75rem;">
          <h2 style="font-size:1rem; font-weight:800;">Evaluasi, Presensi &amp; LPJ Panitia</h2>
          <div>
            <label style="font-size:0.78rem; font-weight:700; display:block; margin-bottom:0.2rem;">Rekap Presensi Akhir</label>
            <input type="text" value="${esc(pe.rekapPresensi || '')}" style="width:100%;" onchange="window.ExecCenter.updatePostEvent('rekapPresensi', this.value)">
          </div>
          <div>
            <label style="font-size:0.78rem; font-weight:700; display:block; margin-bottom:0.2rem;">Evaluasi Pelaksanaan Keseluruhan</label>
            <textarea rows="3" placeholder="Ringkas jalannya acara, ketepatan waktu, dan koordinasi..." onchange="window.ExecCenter.updatePostEvent('evaluasiPelaksanaan', this.value)">${esc(pe.evaluasiPelaksanaan || '')}</textarea>
          </div>
          <div>
            <label style="font-size:0.78rem; font-weight:700; display:block; margin-bottom:0.2rem;">Laporan Pertanggungjawaban Ketua Pelaksana</label>
            <textarea rows="3" placeholder="Catatan pertanggungjawaban akhir panitia..." onchange="window.ExecCenter.updatePostEvent('laporanKetua', this.value)">${esc(pe.laporanKetua || '')}</textarea>
          </div>
          <div>
            <label style="font-size:0.78rem; font-weight:700; display:block; margin-bottom:0.2rem;">Rekomendasi Penyelenggaraan Berikutnya</label>
            <textarea rows="3" placeholder="Saran perbaikan untuk MUBES periode mendatang..." onchange="window.ExecCenter.updatePostEvent('rekomendasiBerikutnya', this.value)">${esc(pe.rekomendasiBerikutnya || '')}</textarea>
          </div>
        </div>

        <div class="card" style="display:grid; gap:0.75rem; align-content:start;">
          <h2 style="font-size:1rem; font-weight:800;">Arsip Keputusan, Ketetapan &amp; Kendala</h2>
          <div>
            <div style="font-size:0.78rem; font-weight:700; color:var(--gold-dark);">Dokumen Ketetapan MUBES</div>
            ${(appState.decrees || []).map(d => `<div style="font-size:0.8rem; padding:0.35rem 0; border-bottom:1px solid var(--border);"><strong>${esc(d.nomor)}</strong>: ${esc(d.judul)} <span class="pill">${esc(d.status)}</span></div>`).join('')}
          </div>
          <div>
            <div style="font-size:0.78rem; font-weight:700; color:var(--gold-dark);">Daftar Kendala &amp; Solusi</div>
            ${(appState.issuesDecisions || []).map(i => `<div style="font-size:0.8rem; padding:0.35rem 0; border-bottom:1px solid var(--border);"><strong>${esc(i.isu)}</strong> &rarr; ${esc(i.keputusan)}</div>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderAll() {
    renderNav();
    renderOverview();
    renderMeeting();
    renderDivisions();
    renderFollowup();
    renderDecisions();
    renderRisks();
    renderReminders();
    renderDDay();
    renderPostEvent();
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  // Public Controller API
  window.ExecCenter = {
    switchView(id) {
      activeView = id;
      document.querySelectorAll('.exec-view').forEach(v => v.classList.toggle('active', v.id === 'view-' + id));
      renderNav();
      if (typeof lucide !== 'undefined') lucide.createIcons();
    },
    jumpFollowup(indicator) {
      followupFilters.indicator = indicator;
      this.switchView('followup');
      renderFollowup();
    },
    setOverviewFilter(k, v) { overviewFilters[k] = v; renderOverview(); },
    resetOverviewFilters() { overviewFilters = { div: 'all', status: 'all', priority: 'all', deadline: 'all', pic: '' }; renderOverview(); },
    setFollowupFilter(k, v) { followupFilters[k] = v; renderFollowup(); },
    setDecisionFilter(k, v) { decisionFilters[k] = v; renderDecisions(); },
    updateValidation(idx, field, val) {
      if (!appState.dataValidations[idx]) return;
      appState.dataValidations[idx][field] = val;
      saveState(`Validasi data: ${appState.dataValidations[idx].item}`);
    },
    selectMeeting(id) { activeMeetingId = id; renderMeeting(); },
    createNewMeeting() {
      const judul = prompt('Judul Rapat Baru:', 'Rapat Evaluasi Persiapan MUBES 2026');
      if (!judul) return;
      const id = 'MTG-' + String((appState.meetings || []).length + 1).padStart(2, '0');
      const agendas = (MUBES_DATA.executiveSeedData.meetingTemplates || []).map((tpl, i) => ({
        id: 'AG-' + (i + 1),
        divisiId: tpl.id,
        judul: `${tpl.nama}`,
        pic: tpl.koordinator,
        status: 'BELUM DIBAHAS',
        catatan: '',
        kendala: '',
        keputusan: '',
        tindakLanjutPic: tpl.koordinator,
        tindakLanjutDeadline: '2026-12-16',
        checklist: tpl.questions.map(q => ({ q, status: 'BELUM DIBAHAS', catatan: '' }))
      }));
      appState.meetings.unshift({
        id,
        judul,
        tanggal: todayIso(),
        waktu: '19.30 WIB',
        lokasi: 'Ruang Sekretariat / Online',
        status: 'Terjadwal',
        peserta: 'Ketua Pelaksana, Sekretaris, Bendahara, SC, Seluruh Koordinator Divisi',
        koordinatorHadir: ['Syifa (Acara)', 'Cindy (Humas)', 'Devfan (PDD)', 'Hanif (Perkap)', 'Putri (Konsumsi)', 'TI & AV'],
        activeAgendaIndex: 0,
        agendas
      });
      activeMeetingId = id;
      saveState(`Buat rapat baru ${id}`);
      renderAll();
    },
    setMeetingStatus(id, status) {
      const mt = (appState.meetings || []).find(m => m.id === id);
      if (!mt) return;
      mt.status = status;
      saveState(`Status rapat ${id} -> ${status}`);
      renderAll();
      showToast(`Rapat ditandai ${status}`);
    },
    selectAgenda(mtId, idx) {
      const mt = (appState.meetings || []).find(m => m.id === mtId);
      if (!mt) return;
      mt.activeAgendaIndex = idx;
      renderMeeting();
    },
    nextAgenda(mtId) {
      const mt = (appState.meetings || []).find(m => m.id === mtId);
      if (!mt || !mt.agendas.length) return;
      mt.activeAgendaIndex = Math.min(mt.agendas.length - 1, Number(mt.activeAgendaIndex || 0) + 1);
      saveState('Pindah ke agenda rapat berikutnya');
      renderMeeting();
    },
    markAgendaDiscussed(mtId, agIdx) {
      const mt = (appState.meetings || []).find(m => m.id === mtId);
      if (!mt || !mt.agendas[agIdx]) return;
      mt.agendas[agIdx].status = 'SUDAH DIBAHAS';
      saveState(`Agenda ${agIdx + 1} ditandai sudah dibahas`);
      renderMeeting();
      showToast('Agenda ditandai SUDAH DIBAHAS');
    },
    updateAgendaField(mtId, agIdx, field, val) {
      const mt = (appState.meetings || []).find(m => m.id === mtId);
      if (!mt || !mt.agendas[agIdx]) return;
      mt.agendas[agIdx][field] = val;
      saveState(`Update agenda rapat (${field})`);
      renderNav();
    },
    updateQuestion(mtId, agIdx, qIdx, field, val) {
      const mt = (appState.meetings || []).find(m => m.id === mtId);
      if (!mt || !mt.agendas[agIdx] || !mt.agendas[agIdx].checklist[qIdx]) return;
      mt.agendas[agIdx].checklist[qIdx][field] = val;
      saveState('Update checklist pertanyaan rapat');
    },
    appendAgendaNote(mtId, agIdx) {
      const text = prompt('Masukkan catatan cepat:');
      if (!text) return;
      const mt = (appState.meetings || []).find(m => m.id === mtId);
      if (!mt || !mt.agendas[agIdx]) return;
      mt.agendas[agIdx].catatan = mt.agendas[agIdx].catatan ? mt.agendas[agIdx].catatan + '\n• ' + text : '• ' + text;
      saveState('Tambah catatan rapat');
      renderMeeting();
    },
    promoteAgendaIssue(mtId, agIdx) {
      const mt = (appState.meetings || []).find(m => m.id === mtId);
      if (!mt || !mt.agendas[agIdx]) return;
      const ag = mt.agendas[agIdx];
      const isu = ag.kendala.trim() || prompt('Tulis kendala yang disampaikan:');
      if (!isu) return;
      ag.kendala = isu;
      appState.issuesDecisions.unshift({
        id: 'ISS-' + String((appState.issuesDecisions || []).length + 1).padStart(2, '0'),
        waktu: todayIso(),
        kategori: ag.divisiId.toUpperCase(),
        isu,
        urgensi: 'Tinggi',
        pic: ag.tindakLanjutPic || ag.pic,
        keputusan: 'Menunggu tindak lanjut rapat',
        status: 'Terbuka'
      });
      saveState(`Tambah kendala rapat: ${isu}`);
      renderAll();
      showToast('Kendala ditambahkan ke daftar isu aktif.');
    },
    promoteAgendaDecision(mtId, agIdx) {
      const mt = (appState.meetings || []).find(m => m.id === mtId);
      if (!mt || !mt.agendas[agIdx]) return;
      const ag = mt.agendas[agIdx];
      const hasil = ag.keputusan.trim() || prompt('Tulis hasil keputusan rapat:');
      if (!hasil) return;
      ag.keputusan = hasil;
      const num = String((appState.decisions || []).length + 1).padStart(3, '0');
      appState.decisions.unshift({
        id: 'DEC-' + num,
        nomor: `KEP-${num}/MUBES/XII/2026`,
        tanggal: todayIso(),
        kategori: 'Operasional',
        topik: ag.judul,
        hasil,
        pic: ag.tindakLanjutPic || ag.pic,
        deadline: ag.tindakLanjutDeadline || '2026-12-16',
        status: 'Belum Dikerjakan',
        catatan: `Dari ${mt.judul}`
      });
      saveState(`Keputusan rapat dicatat: KEP-${num}`);
      renderAll();
      showToast(`Keputusan KEP-${num} disimpan ke Decision Log.`);
    },
    generateNotulensi(mtId) {
      const mt = (appState.meetings || []).find(m => m.id === mtId);
      if (!mt) return;
      const pembahasan = mt.agendas.map((a, i) => `${i + 1}. [${a.status}] ${a.judul} (PIC: ${a.tindakLanjutPic || a.pic}, Deadline: ${a.tindakLanjutDeadline || '-'}) — Catatan: ${a.catatan || '-'} | Kendala: ${a.kendala || '-'}`).join('\n');
      const keputusan = mt.agendas.filter(a => a.keputusan).map((a, i) => `${i + 1}. ${a.judul}: ${a.keputusan}`).join('\n') || 'Lihat Decision Log.';
      appState.meetingMinutes.unshift({
        id: 'NOT-' + String((appState.meetingMinutes || []).length + 1).padStart(2, '0'),
        judul: mt.judul,
        tanggal: mt.tanggal,
        waktu: mt.waktu,
        pimpinan: 'Yossika Putra Erlangga (Ketua Pelaksana)',
        notulis: 'Salumita Ardiana (Sekretaris)',
        agenda: mt.agendas.map(a => a.judul).join('; '),
        pembahasan,
        keputusan
      });
      saveState(`Generate notulensi ${mt.id}`);
      const fullText = `NOTULENSI RAPAT — ${mt.judul}\nTanggal: ${mt.tanggal} (${mt.waktu})\nPeserta: ${mt.peserta}\n\nPEMBAHASAN:\n${pembahasan}\n\nKEPUTUSAN:\n${keputusan}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(fullText).catch(() => {});
      }
      showToast('Notulensi tersimpan ke Arsip & disalin ke clipboard!');
    },
    openDivisionDetail(divId) {
      const g = (appState.panitiaGuide || []).find(p => p.id === divId);
      if (!g) return;
      const tasks = (appState.tasks || []).filter(t => t.division_id === divId);
      document.getElementById('execModalBody').innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.75rem; margin-bottom:1rem;">
          <div>
            <h3 style="font-size:1.2rem; font-weight:800;">${esc(g.nama)}</h3>
            <div style="font-size:0.8rem; color:var(--gold-dark); font-weight:700;">Koordinator: ${esc(g.koordinator)}</div>
            <div style="font-size:0.78rem; color:var(--text-secondary);">Anggota: ${g.anggota.length ? g.anggota.map(esc).join(', ') : '-'}</div>
          </div>
          <button class="btn btn-sm" onclick="closeExecModal()">Tutup</button>
        </div>
        <div style="font-size:0.82rem; padding:0.75rem; background:var(--gold-soft); border-radius:10px; margin-bottom:0.85rem;">
          <strong>Koordinasi Lintas Divisi:</strong> ${esc(g.koordinasiLintas)}
        </div>
        <div style="font-weight:700; font-size:0.84rem; margin-bottom:0.4rem;">Checklist Persiapan (${g.checklistPersiapan.filter(c => c.selesai).length}/${g.checklistPersiapan.length})</div>
        <div style="display:grid; gap:0.45rem; margin-bottom:1rem;">
          ${g.checklistPersiapan.map((c, idx) => `
            <label style="display:flex; gap:0.5rem; align-items:flex-start; padding:0.55rem; border:1px solid var(--border); border-radius:8px; font-size:0.82rem;">
              <input type="checkbox" ${c.selesai ? 'checked' : ''} onchange="window.ExecCenter.toggleDivCheck('${esc(g.id)}', ${idx}, this.checked)">
              <span><strong>${esc(c.id)}</strong>: ${esc(c.tugas)} <span style="color:var(--text-secondary);">(${esc(c.target)})</span></span>
            </label>
          `).join('')}
        </div>
        <div style="font-weight:700; font-size:0.84rem; margin-bottom:0.4rem;">Tugas Terkait (${tasks.length})</div>
        ${tasks.length ? tasks.map(t => `<div style="font-size:0.8rem; padding:0.35rem 0; border-bottom:1px solid var(--border);">${esc(t.title)} — <strong>${esc(t.status)}</strong> (PIC: ${esc(t.owner)})</div>`).join('') : '<p style="font-size:0.8rem; color:var(--text-secondary);">Belum ada tugas tambahan.</p>'}
      `;
      document.getElementById('execModal').classList.add('open');
    },
    toggleDivCheck(divId, idx, val) {
      const g = (appState.panitiaGuide || []).find(p => p.id === divId);
      if (!g || !g.checklistPersiapan[idx]) return;
      g.checklistPersiapan[idx].selesai = val;
      saveState(`Checklist ${g.kode} (${g.checklistPersiapan[idx].id})`);
      renderAll();
    },
    openAddActualTaskModal() {
      const divOpts = getPanitiaDivisionOptions();
      document.getElementById('execModalBody').innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.85rem;">
          <h3 style="font-size:1.15rem; font-weight:800;">Tambah Pekerjaan Aktual</h3>
          <button class="btn btn-sm" onclick="closeExecModal()">Tutup</button>
        </div>
        <div style="display:grid; gap:0.65rem;">
          <input type="text" id="newActualTitle" placeholder="Nama tugas / deliverables">
          <div class="form-row">
            <select id="newActualDiv">${divOpts.map(d => `<option value="${esc(d.id)}">${esc(d.nama)}</option>`).join('')}</select>
            <input type="text" id="newActualPic" placeholder="PIC Penanggung Jawab">
          </div>
          <div class="form-row">
            <select id="newActualPrio">${MUBES_DATA.portalSeedData.priorities.map(p => `<option value="${esc(p)}">${esc(p)}</option>`).join('')}</select>
            <input type="date" id="newActualDue" value="2026-12-15">
          </div>
          <textarea id="newActualNote" rows="2" placeholder="Catatan / instruksi Ketua..."></textarea>
          <button class="btn btn-primary" onclick="window.ExecCenter.submitActualTask()">Simpan Pekerjaan Aktual</button>
        </div>
      `;
      document.getElementById('execModal').classList.add('open');
    },
    submitActualTask() {
      const title = document.getElementById('newActualTitle').value.trim();
      const division_id = document.getElementById('newActualDiv').value;
      const owner = document.getElementById('newActualPic').value.trim() || 'Koordinator Divisi';
      const priority = document.getElementById('newActualPrio').value;
      const due_date = document.getElementById('newActualDue').value || '2026-12-15';
      const notes = document.getElementById('newActualNote').value.trim();
      if (!title) return alert('Isi nama tugas terlebih dahulu.');
      const id = 'ACT-' + String((appState.tasks || []).length + 1).padStart(2, '0');
      appState.tasks.unshift({
        task_id: id,
        division_id,
        title,
        description: '',
        category: 'Persiapan MUBES',
        owner,
        contributors: '',
        priority,
        status: 'Belum dimulai',
        start_date: todayIso(),
        due_date,
        progress: 0,
        budget_estimate: 0,
        dependency: '-',
        risk: '-',
        attachment_url: '',
        notes,
        updated_at: todayIso(),
        isSimulation: false
      });
      saveState(`Tambah tugas aktual ${id}: ${title}`);
      closeExecModal();
      renderAll();
      showToast('Pekerjaan aktual ditambahkan!');
    },
    convertToActual(taskId) {
      const t = (appState.tasks || []).find(x => x.task_id === taskId);
      if (!t) return;
      t.isSimulation = false;
      t.updated_at = todayIso();
      saveState(`Konversi ${taskId} ke data aktual`);
      renderAll();
      showToast(`${taskId} sekarang dihitung sebagai progres aktual.`);
    },
    updateTask(taskId, field, val) {
      const t = (appState.tasks || []).find(x => x.task_id === taskId);
      if (!t) return;
      t[field] = val;
      if (field === 'status' && val === 'Selesai') t.progress = 100;
      t.updated_at = todayIso();
      saveState(`Follow-up ${taskId} (${field})`);
      renderAll();
    },
    copyFollowupWA(taskId) {
      const t = (appState.tasks || []).find(x => x.task_id === taskId);
      if (!t) return;
      const msg = `Halo, izin follow-up progres persiapan MUBES 2026.\n\nUntuk ${t.title}, apakah sudah ada perkembangan?\n\nMohon update status, kendala apabila ada, dan estimasi penyelesaian agar bisa kita koordinasikan bersama.\n\nTerima kasih.`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg).then(() => showToast('Pesan reminder WhatsApp disalin!')).catch(() => prompt('Salin pesan WA:', msg));
      } else {
        prompt('Salin pesan WA:', msg);
      }
    },
    addDecision() {
      const topik = document.getElementById('decTopik').value.trim();
      const kategori = document.getElementById('decKategori').value;
      const pic = document.getElementById('decPic').value.trim() || 'Ketua Pelaksana';
      const deadline = document.getElementById('decDeadline').value || '2026-12-15';
      const hasil = document.getElementById('decHasil').value.trim();
      const catatan = document.getElementById('decCatatan').value.trim();
      if (!topik || !hasil) return alert('Isi topik dan hasil keputusan.');
      const num = String((appState.decisions || []).length + 1).padStart(3, '0');
      appState.decisions.unshift({
        id: 'DEC-' + num,
        nomor: `KEP-${num}/MUBES/XII/2026`,
        tanggal: todayIso(),
        kategori,
        topik,
        hasil,
        pic,
        deadline,
        status: 'Belum Dikerjakan',
        catatan
      });
      saveState(`Tambah keputusan KEP-${num}`);
      renderAll();
      showToast(`Keputusan KEP-${num} tersimpan.`);
    },
    updateDecision(id, field, val) {
      const d = (appState.decisions || []).find(x => x.id === id);
      if (!d) return;
      d[field] = val;
      saveState(`Update keputusan ${id}`);
      renderNav();
      renderOverview();
    },
    addRisk() {
      const risiko = document.getElementById('rskNama').value.trim();
      const pic = document.getElementById('rskPic').value.trim() || 'Ketua Pelaksana';
      const kemungkinan = Math.min(5, Math.max(1, Number(document.getElementById('rskProb').value || 3)));
      const dampak = Math.min(5, Math.max(1, Number(document.getElementById('rskImp').value || 3)));
      const rencanaCadangan = document.getElementById('rskPlan').value.trim();
      if (!risiko) return alert('Isi nama risiko.');
      const id = 'RSK-' + String((appState.riskRegister || []).length + 1).padStart(2, '0');
      appState.riskRegister.unshift({ id, risiko, kategori: 'Operasional', kemungkinan, dampak, pic, rencanaCadangan, status: 'Terpantau' });
      saveState(`Tambah risiko ${id}`);
      renderAll();
    },
    updateRisk(id, field, val) {
      const r = (appState.riskRegister || []).find(x => x.id === id);
      if (!r) return;
      r[field] = val;
      saveState(`Update risiko ${id}`);
      renderRisks();
      renderNav();
      renderOverview();
    },
    addReminder() {
      const label = document.getElementById('remLabel').value.trim() || 'H-X';
      const targetDate = document.getElementById('remDate').value || EVENT_DATE_STR;
      const nama = document.getElementById('remNama').value.trim();
      const pic = document.getElementById('remPic').value.trim() || 'Panitia';
      const tindakanBerikutnya = document.getElementById('remNext').value.trim();
      if (!nama) return alert('Isi nama pekerjaan.');
      const id = 'REM-' + Date.now().toString().slice(-4);
      appState.reminders.push({ id, label, targetDate, nama, pic, status: 'Belum dimulai', tindakanBerikutnya, catatan: '' });
      saveState(`Tambah reminder ${label}`);
      renderAll();
    },
    updateReminder(id, field, val) {
      const r = (appState.reminders || []).find(x => x.id === id);
      if (!r) return;
      r[field] = val;
      saveState(`Update reminder ${id}`);
      renderReminders();
      renderNav();
    },
    requestBrowserNotify() {
      if (typeof Notification === 'undefined') return alert('Browser tidak mendukung Notification API.');
      Notification.requestPermission().then(res => {
        if (res === 'granted') {
          new Notification('MUBES HIPMI 2026 — Reminder Aktif', {
            body: 'Notifikasi browser aktif selama halaman Executive Control Center terbuka.'
          });
        }
        renderReminders();
      });
    },
    adjustQuorum(delta) {
      if (!appState.sidangLive) appState.sidangLive = {};
      appState.sidangLive.quorumCount = Math.max(0, Math.min(200, Number(appState.sidangLive.quorumCount || 0) + delta));
      saveState(`Update kuorum -> ${appState.sidangLive.quorumCount}`);
      renderDDay();
    },
    setActiveRundown(id) {
      if (!appState.sidangLive) appState.sidangLive = {};
      appState.sidangLive.activeRundownId = id;
      saveState(`Ubah sesi aktif sidang -> #${id}`);
      renderDDay();
    },
    updateDDay(id, field, val) {
      const c = (appState.dDayControls || []).find(x => x.id === id);
      if (!c) return;
      c[field] = val;
      c.updatedAt = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';
      saveState(`Update D-Day ${c.bagian}`);
      renderDDay();
      renderNav();
    },
    updatePostEvent(field, val) {
      if (!appState.postEvent) appState.postEvent = {};
      appState.postEvent[field] = val;
      saveState(`Update evaluasi (${field})`);
    },
    exportJson() {
      const blob = new Blob([JSON.stringify(appState, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `MUBES-HIPMI-2026-Executive-Backup-${todayIso()}.json`;
      a.click();
    }
  };

  window.closeExecModal = function () {
    const m = document.getElementById('execModal');
    if (m) m.classList.remove('open');
  };

  document.addEventListener('DOMContentLoaded', () => {
    renderAll();
    setInterval(() => {
      const cd = document.getElementById('execCountdownPill');
      if (cd) cd.textContent = getCountdownText();
    }, 60000);

    if (window.MUBES_CLOUD) {
      MUBES_CLOUD.init({
        initialState: appState,
        onRemoteState: (remotePayload, row, source) => {
          appState = ensureExecutiveState(remotePayload);
          const activeEl = document.activeElement;
          const isTyping = activeEl && ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeEl.tagName);
          if (!isTyping) renderAll();
          if (source === 'realtime' && row && row.updated_by) {
            showToast(`Sinkronisasi masuk dari ${row.updated_by}`);
          }
        },
        onStatusChange: (status, detail) => {
          const pill = document.getElementById('execCloudPill');
          if (!pill) return;
          pill.textContent = detail || status;
          pill.className = 'pill ' + (status === 'live' ? 'pill-green' : status === 'offline' ? 'pill-red' : 'pill-amber');
        }
      });
    }
  });
})();
