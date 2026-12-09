/**
 * MUBES_DATA — Single Source of Truth
 * Musyawarah Besar (MUBES) UKM HIPMI PT Telkom University Purwokerto
 * Kabinet Artha Jayana Periode 2025/2026
 *
 * Mengikuti Template Baku Dokumen Kemahasiswaan Telkom University Purwokerto (PROPOSAL TW 3.docx)
 * Digunakan oleh:
 * 1. Halaman Interaktif (mubes-hipmi.html)
 * 2. Dokumen Proposal Formal Print-Ready (proposal-mubes-hipmi.html)
 */

const MUBES_DATA = {
  meta: {
    namaKegiatan: "Musyawarah Besar (MUBES) Himpunan Pengusaha Muda Indonesia (HIPMI) Perguruan Tinggi Telkom University Purwokerto Tahun 2026",
    namaSingkat: "MUBES HIPMI PT Tel-U Purwokerto 2026",
    kabinet: "Kabinet Artha Jayana",
    periode: "2025/2026",
    tahun: "2026",
    nomorSurat: "001/0002/A.1/PRD.1/HIPMI-TUP/V/2026",
    tanggalSurat: "Purwokerto, 20 Mei 2026",
    tanggalKegiatan: "Sabtu, 19 Desember 2026",
    waktuKegiatan: "08.00–17.30 WIB",
    tempatKegiatan: "Ruang Kelas Connecting, Telkom University Purwokerto",
    alamatKampus: "Jalan D.I. Panjaitan No. 128, Kec. Purwokerto Selatan, Banyumas 53147",
    emailOrganisasi: "hipmitelkompurwokerto@gmail.com",
    statusDraft: "ACARA INTERNAL — JADWAL & LOKASI TERKONFIRMASI",
    targetPeserta: "Seluruh Pengurus & Panitia Internal (Est. 51 Orang — Tanpa Tamu Eksternal)",
    
    // Pimpinan & Pejabat Resmi Telkom University Purwokerto & HIPMI PT
    ketuaPelaksana: "Yossika Putra Erlangga",
    nimKetuaPelaksana: "103112430026",
    prodiKetuaPelaksana: "S1 Teknik Informatika, 2024",

    sekretarisPelaksana: "Salumita Ardiana",
    nimSekretarisPelaksana: "109092530004",
    prodiSekretarisPelaksana: "S1 Rekayasa Perangkat Lunak, 2025",

    bendaharaPelaksana: "Nuriyatul Wafiroh (Afi)",
    nimBendaharaPelaksana: "104062400057",
    prodiBendaharaPelaksana: "S1 Teknik Logistik, 2024",

    ketuaUmumHipmi: "Raden Aurel Aditya Kusumawaningyun",
    nimKetuaUmumHipmi: "103112430267",
    prodiKetuaUmumHipmi: "S1 Teknik Informatika, 2024",

    pembinaUkm: "Kurnia Indah Sumunar, S.E., M.S.Ak",
    nipPembina: "25910001",

    ketuaPanitiaPengarah: "Faizah, S.TP., M.Si.",
    nipKetuaPanitiaPengarah: "0608129203",

    kaurKemahasiswaan: "Kadarisman, S.Si.",
    nipKaurKemahasiswaan: "22960016",

    kaurSespinLegalPr: "Silvia Van Marsally, S.E., M.M.",

    warekAkademikRiset: "Dr. Catur Nugroho, S.Sos., M.I.Kom.",
    nipWarekAkademikRiset: "14780035-1",

    direkturTelU: "Dr. Tenia Wahyuningrum, S.Kom., M.T.",
    nipDirekturTelU: "07820045-1",

    // Logos
    logoTelu: "assets/img/logo-telkom-university-purwokerto.png",
    logoTeluWebp: "assets/img/logo-telkom-university-purwokerto.webp",
    logoTeluHorizontal: "assets/img/logo-telkom-university-horizontal.png",
    logoHipmiOfficial: "assets/img/logo-hipmi-pt-telu-official.png",
    logoHipmiOfficialWebp: "assets/img/logo-hipmi-pt-telu-official.webp",
    logoArthaJayana: "assets/img/logo-artha-jayana.webp",
    logoEmblemComposite: "assets/img/hipmi-artha-jayana-emblem.webp"
  },

  waktuTempat: {
    tempat: "Ruang Kelas Connecting, Telkom University Purwokerto",
    alamat: "Jl. D.I. Panjaitan No. 128, Karangreja, Kec. Purwokerto Selatan, Banyumas 53147",
    hariTanggal: "Sabtu, 19 Desember 2026",
    waktuMulai: "08.00 WIB",
    waktuSelesai: "17.30 WIB",
    countdownTarget: "2026-12-19T08:00:00+07:00",
    estimasiPeserta: "Seluruh Panitia & Pengurus Internal (Est. 51 Orang)",
    durasiTotal: "9 Jam 30 Menit (termasuk ISHOMA)"
  },

  temaKegiatan: {
    judul: "Estafet Wirausaha Muda Berintegritas",
    temaUtama: "Estafet Wirausaha Muda Berintegritas",
    temaAlternatif: "Navigating Synergy: Melahirkan Pemimpin Pengusaha Muda yang Adaptif, Akuntabel, dan Berkelanjutan",
    tagline: "Satu Portal, Satu Data, Tata Kelola MUBES yang Terarah",
    deskripsi: "Mengukuhkan sinergi antar departemen Kabinet Artha Jayana, mengevaluasi pertanggungjawaban program kerja secara transparan dan objektif, serta menetapkan arah strategis dan pedoman organisasi UKM HIPMI PT Telkom University Purwokerto yang adaptif, akuntabel, dan berkelanjutan."
  },

  validationFlags: [
    { id: "VAL-01", field: "Tanggal Pelaksanaan", detail: "Ditetapkan Sabtu, 19 Desember 2026.", status: "Terkonfirmasi" },
    { id: "VAL-02", field: "Lokasi Kegiatan", detail: "Ditetapkan di Ruang Kelas Connecting, Telkom University Purwokerto.", status: "Terkonfirmasi" },
    { id: "VAL-03", field: "Sifat & Peserta Acara", detail: "Acara internal (seluruh isi panitia & pengurus; tidak mengundang atasan eksternal luar). Hitung jumlah pasti kepala untuk konsumsi.", status: "Terkonfirmasi (Internal)" },
    { id: "VAL-05", field: "Status RAB (Rp 800.000)", detail: "Rancangan awal kebutuhan konsumsi & operasional; sesuaikan dengan jumlah final panitia internal & Ruang Kelas Connecting.", status: "Rancangan" }
  ],

  latarBelakang: [
    "Himpunan Pengusaha Muda Indonesia Perguruan Tinggi (HIPMI PT) Telkom University Purwokerto merupakan organisasi kemahasiswaan strategis yang berkomitmen menumbuhkembangkan ekosistem wirausaha, jiwa kepemimpinan inovatif, serta jejaring kolaborasi bisnis di lingkungan civitas akademika dan regional Banyumas.",
    "Sepanjang masa bakti periode 2025/2026, jajaran pengurus Kabinet Artha Jayana telah merealisasikan berbagai inisiatif program kerja di bidang organisasi, kaderisasi, pengembangan bisnis, inkubasi, kemitraan eksternal, teknologi informasi, hingga media publikasi. Setiap amanah dan anggaran yang diamanahkan memerlukan pertanggungjawaban komprehensif, terukur, dan transparan sebagai wujud akuntabilitas tata kelola kelembagaan.",
    "Musyawarah Besar (MUBES) merupakan forum permusyawaratan tertinggi UKM HIPMI PT Telkom University Purwokerto. Forum ini menjadi pilar konstitusional yang mengemban tugas krusial: menilai dan mengesahkan Laporan Pertanggungjawaban (LPJ) Kabinet Artha Jayana per departemen, mengevaluasi serta menyempurnakan AD/ART dan pedoman organisasi melalui sidang komisi, memberikan apresiasi atas dedikasi pengurus, serta merumuskan ketetapan dan rekomendasi strategis bagi kepengurusan periode berikutnya.",
    "Berdasarkan pedoman pengelolaan kegiatan organisasi mahasiswa Telkom University Purwokerto, pelaksanaan MUBES 2026 dirancang dengan standar tata kelola profesional, kepanitiaan yang solid, mitigasi risiko kegiatan yang komprehensif, serta akuntabilitas anggaran yang tepat sasaran demi terwujudnya keberlanjutan organisasi yang bermartabat."
  ],

  tujuan: [
    "Menyampaikan, menguji, dan mengesahkan Laporan Pertanggungjawaban (LPJ) kepengurusan HIPMI PT Telkom University Purwokerto Kabinet Artha Jayana Periode 2025/2026 secara transparan dan akuntabel.",
    "Memberikan apresiasi dan penghargaan kelembagaan atas kontribusi dedikatif seluruh jajaran Badan Pengurus Harian, Koordinator Bidang, Kepala Departemen, dan Staf Kabinet Artha Jayana.",
    "Membahas, menyempurnakan, dan menetapkan Anggaran Dasar / Anggaran Rumah Tangga (AD/ART), Pedoman Pokok Organisasi (PPO), serta Tata Tertib Persidangan MUBES.",
    "Merumuskan pokok-pokok pikiran strategis, arah haluan organisasi, dan rekomendasi program kerja bagi kepengurusan HIPMI PT Telkom University Purwokerto periode selanjutnya.",
    "Menetapkan dan mengesahkan seluruh konsideran ketetapan Musyawarah Besar (MUBES) secara musyawarah mufakat sebagai landasan hukum dan operasional organisasi ke depan."
  ],

  manfaat: [
    "Bagi Pengurus Kabinet Artha Jayana: Menjadi wahana evaluasi objektif, apresiasi nyata atas pencapaian program kerja, serta penuntasan amanah kepengurusan secara konstitusional dan terhormat.",
    "Bagi Anggota & Calon Pengurus: Memperoleh pemahaman mendalam terkait dinamika kepemimpinan organisasi, tata tertib persidangan formil, serta transfer wawasan strategis dari para demisioner.",
    "Bagi Institusi Telkom University Purwokerto: Memperkokoh iklim demokrasi mahasiswa yang sehat, akuntabel, dan mendukung pencapaian Capaian Pelaksanaan Program (CPP) kemahasiswaan yang berintegritas tinggi.",
    "Bagi Ekosistem HIPMI Banyumas Raya: Menjamin kesinambungan estafet kaderisasi pengusaha muda di kampus Telkom University Purwokerto yang adaptif terhadap tantangan ekonomi digital."
  ],

  peserta: "Seluruh Panitia Pelaksana, Badan Pengurus Harian (BPH), Kepala Bidang, Kepala Departemen, dan Staf Kabinet Artha Jayana UKM HIPMI PT Telkom University Purwokerto (acara internal; tanpa mengundang jajaran atasan eksternal luar).",

  // 9 Departemen Resmi Kabinet Artha Jayana (Berdasarkan Data Rilis Resmi Instagram)
  departemenKabinet: [
    {
      id: "bendum",
      posterUrl: "assets/img/feed-hipmi/bendum_poster.webp",
      kode: "BND",
      nama: "Bendahara Umum",
      instagramUrl: "https://www.instagram.com/p/DXgZ1SaExPk/",
      fokus: "Transparansi Arus Kas & Akuntabilitas Finansial Organisasi",
      prokerUtama: "SOP Pengelolaan Arus Kas, Penyusunan Anggaran Departemen, Rekonsiliasi Finansial Terbuka, Audit LPJ",
      deskripsi: "Sebagai pengelola keuangan organisasi, Bendahara bertanggung jawab menjaga transparansi, akuntabilitas, serta kestabilan finansial organisasi. Seluruh arus kas dikelola secara sistematis dan terdokumentasi dengan baik.",
      pimpinan: [
        { nama: "Muhammad Naufal Hanif", jabatan: "Bendahara Umum", prodi: "S1 Rekayasa Perangkat Lunak, 2024" },
        { nama: "Nabilah", jabatan: "Bendahara 1", prodi: "S1 Bisnis Digital, 2025" },
        { nama: "Nuriyatul Wafiroh", jabatan: "Bendahara 2", prodi: "S1 Teknik Logistik, 2024" }
      ],
      staf: []
    },
    {
      id: "kabid",
      posterUrl: "assets/img/feed-hipmi/kabid_poster.webp",
      kode: "KBD",
      nama: "Kepala Bidang (OKK, PPB, PRD)",
      instagramUrl: "https://www.instagram.com/p/DXe_DlIE7AU/",
      fokus: "Pengarahan Strategis, Sinergi Antar Bidang & Pengendalian Proker",
      prokerUtama: "Sinkronisasi Visi Misi Kabinet, Monitoring Kinerja Departemen, Evaluasi Pencapaian Target Organisasi",
      deskripsi: "Sebagai penggerak utama organisasi, Kepala Bidang bertanggung jawab dalam mengarahkan, mengendalikan, serta memastikan seluruh program kerja di setiap departemen berjalan selaras dengan visi HIPMI.",
      pimpinan: [
        { nama: "Raihan Marzo Yudhistira", jabatan: "Kepala Bidang OKK (Organisasi, Kaderisasi, Keanggotaan)", prodi: "S1 Bisnis Digital, 2024" },
        { nama: "Bintang Putra Angkasa", jabatan: "Kepala Bidang PPB (Pengembangan Potensi Bisnis)", prodi: "S1 Teknik Informatika, 2023" },
        { nama: "Ma’ruf Sarifudin", jabatan: "Kepala Bidang PRD (Pengembangan Riset & Data)", prodi: "S1 Teknik Informatika, 2024" }
      ],
      staf: []
    },
    {
      id: "po",
      posterUrl: "assets/img/feed-hipmi/po_poster.webp",
      kode: "PO",
      nama: "Departemen Pengembangan Organisasi",
      instagramUrl: "https://www.instagram.com/p/DXgYyLNE8cR/",
      fokus: "Penguatan Fondasi Kelembagaan, Standarisasi Sistem & Budaya Kerja",
      prokerUtama: "Upgrading Internal Pengurus, Analisis Beban Kerja, Penyusunan SOP Operasional, Evaluasi Kinerja Berkala",
      deskripsi: "Memperkuat fondasi internal organisasi melalui pengembangan sistem, peningkatan kapasitas, serta pembentukan budaya kerja yang profesional. Memastikan struktur yang solid, adaptif, dan berkelanjutan.",
      pimpinan: [
        { nama: "Luluk Aulia Putri Salma", jabatan: "Kepala Departemen", prodi: "S1 Teknik Logistik, 2024" }
      ],
      staf: [
        { nama: "Muhammad Daffa Tegar Ollivery", prodi: "S1 Bisnis Digital, 2025" },
        { nama: "Muhammad Firdaus Ardiansyah", prodi: "S1 Teknik Informatika, 2025" },
        { nama: "Putri Rahma Wati", prodi: "S1 Teknik Informatika, 2024" },
        { nama: "Hesti Purwati", prodi: "S1 Bisnis Digital, 2025" }
      ]
    },
    {
      id: "kaderisasi",
      posterUrl: "assets/img/feed-hipmi/kaderisasi_poster.webp",
      kode: "KDR",
      nama: "Departemen Kaderisasi & Keanggotaan",
      instagramUrl: "https://www.instagram.com/p/DXgRYwQAMW2/",
      fokus: "Regenerasi Terstruktur, Sense of Belonging & Pembinaan Kader",
      prokerUtama: "Perekrutan Anggota Baru, Diklat Kepemimpinan Wirausaha, Database Keanggotaan Terpadu, Mentoring Pengurus",
      deskripsi: "Membangun regenerasi organisasi yang terstruktur dan berkelanjutan melalui proses kaderisasi sistematis. Fokus pada kualitas, loyalitas, serta kesiapan melanjutkan estafet kepemimpinan.",
      pimpinan: [
        { nama: "Siska Yulianti", jabatan: "Kepala Departemen", prodi: "S1 Sistem Informasi, 2024" }
      ],
      staf: [
        { nama: "Cindy Dwi Cahyaningsih", prodi: "S1 Bisnis Digital, 2025" },
        { nama: "Hanif Fathur Rohman", prodi: "S1 Bisnis Digital, 2024" },
        { nama: "Aulia Nurussyifa", prodi: "S1 Bisnis Digital, 2025" },
        { nama: "Yossika Putra Erlangga", prodi: "S1 Teknik Informatika, 2024" }
      ]
    },
    {
      id: "inkubasi",
      posterUrl: "assets/img/feed-hipmi/inkubasi_poster.webp",
      kode: "INK",
      nama: "Departemen Inkubasi Bisnis",
      instagramUrl: "https://www.instagram.com/p/DXe_-tokw0E/",
      fokus: "Akselerasi Rintisan Bisnis Mahasiswa & Pendampingan Mentor",
      prokerUtama: "Business Pitching Bootcamp, Mentorship Praktisi Usaha, Validasi Ide Produk, Akses Legalitas Usaha Mikro",
      deskripsi: "Berfokus pada pengembangan ide bisnis menjadi realisasi nyata melalui proses inkubasi yang terarah: pembinaan, pendampingan uji pasar, hingga evaluasi kesiapan kompetitif.",
      pimpinan: [
        { nama: "Finsa Annisa", jabatan: "Kepala Departemen", prodi: "S1 Teknik Biomedis, 2024" }
      ],
      staf: [
        { nama: "Agesna Johdan", prodi: "S1 Teknik Telekomunikasi, 2024" },
        { nama: "Angelia Thirstinove", prodi: "S1 Bisnis Digital, 2024" },
        { nama: "Nayaka Shafwan Bagas Adi Prasetyo", prodi: "S1 Sistem Informasi, 2024" },
        { nama: "Muhammad Dafin Susilo Putra", prodi: "S1 Bisnis Digital, 2025" },
        { nama: "Naufal Aziz", prodi: "S1 Bisnis Digital, 2025" }
      ]
    },
    {
      id: "enterprise",
      posterUrl: "assets/img/feed-hipmi/enterprise_poster.webp",
      kode: "ENT",
      nama: "Departemen Enterprise",
      instagramUrl: "https://www.instagram.com/p/DXe-ohxEza_/",
      fokus: "Komersialisasi Unit Usaha Mandiri & Pendapatan Organisasi",
      prokerUtama: "Pengelolaan Merchandise Kampus, Unit Bisnis Kantin/Event, Market Day Partnership, Revenue Sharing",
      deskripsi: "Menjalankan dan mengembangkan unit usaha organisasi sebagai wujud implementasi nyata kewirausahaan mahasiswa, menciptakan perputaran nilai ekonomi mandiri yang berkelanjutan.",
      pimpinan: [
        { nama: "Almas Mustika Putri Ramadhani", jabatan: "Kepala Departemen", prodi: "S1 Bisnis Digital, 2024" }
      ],
      staf: [
        { nama: "Aulia Zulfina Azahra", prodi: "S1 Bisnis Digital, 2025" },
        { nama: "Hilman Kanzi", prodi: "S1 Teknik Informatika, 2025" },
        { nama: "Syahda Nur Lathifah", prodi: "S1 Bisnis Digital, 2025" },
        { nama: "Nadya Salsabila Fauziyah", prodi: "S1 Bisnis Digital, 2025" }
      ]
    },
    {
      id: "harmonisasi",
      posterUrl: "assets/img/feed-hipmi/harmonisasi_poster.webp",
      kode: "HRM",
      nama: "Departemen Harmonisasi Eksternal",
      instagramUrl: "https://www.instagram.com/p/DXe9okZk7og/",
      fokus: "Kemitraan Strategis, Ekosistem HIPMI Banyumas & Relasi Industri",
      prokerUtama: "Kunjungan Industri & BPC HIPMI Banyumas, Forum Kolaborasi Antar Ormawa, Sinergi CSR Perusahaan",
      deskripsi: "Membangun dan menjaga hubungan eksternal dengan pemangku kepentingan kampus, jejaring HIPMI regional Banyumas Raya, instansi swasta/pemerintah, dan mitra strategis.",
      pimpinan: [
        { nama: "Aisyah Akhmad", jabatan: "Kepala Departemen", prodi: "S1 Teknik Informatika, 2024" }
      ],
      staf: [
        { nama: "Rifky Dzaky Eka Saputra", prodi: "S1 Teknik Informatika, 2025" },
        { nama: "Muhammad Hanif Baihaqi", prodi: "S1 Rekayasa Perangkat Lunak, 2024" },
        { nama: "Nefiesta Fatmaidy Udiya", prodi: "S1 Bisnis Digital, 2025" },
        { nama: "Nasywa Aulia Putri", prodi: "S1 Bisnis Digital, 2025" },
        { nama: "Artika Ayu Permana", prodi: "S1 Bisnis Digital, 2025" }
      ]
    },
    {
      id: "medkraf",
      posterUrl: "assets/img/feed-hipmi/medkraf_poster.webp",
      kode: "MDK",
      nama: "Departemen Media Kreatif",
      instagramUrl: "https://www.instagram.com/p/DXezjEtE0Ll/",
      fokus: "Identitas Visual, Visual Branding Digital & Media Publikasi",
      prokerUtama: "Desain Konten Feed & Reels Instagram, Liputan Multimedia Kegiatan, Brand Guidelines Kabinet Artha Jayana",
      deskripsi: "Membangun identitas visual dan branding organisasi melalui karya multimedia yang kreatif, profesional, serta memperkuat reputasi UKM HIPMI PT Telkom University Purwokerto.",
      pimpinan: [
        { nama: "Azevedo Ardhani", jabatan: "Kepala Departemen", prodi: "S1 Bisnis Digital, 2024" }
      ],
      staf: [
        { nama: "Najla Azizah Daniel", prodi: "S1 Bisnis Digital, 2025" },
        { nama: "Naqa Halim Arya Putra", prodi: "S1 Bisnis Digital, 2024" },
        { nama: "M. Devfan Adefrid Sutopo", prodi: "S1 Bisnis Digital, 2025" },
        { nama: "Meisya Ajeng Deswari", prodi: "S1 Bisnis Digital, 2024" },
        { nama: "Salsabilla Nurul Hassanah", prodi: "S1 Teknik Informatika, 2024" },
        { nama: "Apriani Putri", prodi: "S1 Rekayasa Perangkat Lunak, 2025" },
        { nama: "Zahra Primanda Shafira", prodi: "S1 Bisnis Digital, 2025" }
      ]
    },
    {
      id: "ti",
      posterUrl: "assets/img/feed-hipmi/ti_poster.webp",
      kode: "TI",
      nama: "Departemen Teknologi Informasi",
      instagramUrl: "https://www.instagram.com/p/DXeZqELkwbF/",
      fokus: "Rekayasa Perangkat Lunak, Portal Digital & Modernisasi Sistem",
      prokerUtama: "Pengembangan Website Resmi & Microsite MUBES, Integrasi Form Registrasi Digital, Pemeliharaan Cloud Server",
      deskripsi: "Bertanggung jawab atas pengelolaan arsitektur teknologi digital, portal web, basis data terintegrasi, dan penyediaan infrastruktur digital demi keunggulan operasional organisasi.",
      pimpinan: [
        { nama: "Azaila Dwi Putri Fajarwati", jabatan: "Kepala Departemen", prodi: "S1 Sistem Informasi, 2024" }
      ],
      staf: [
        { nama: "Wafiq Azizah", prodi: "S1 Bisnis Digital, 2025" },
        { nama: "Nabilah Syahirah Restuti", prodi: "S1 Bisnis Digital, 2025" },
        { nama: "Muhammad Omar Nadiv", prodi: "S1 Teknik Informatika, 2024" },
        { nama: "Hilkia Farrel Azaria", prodi: "S1 Teknik Informatika, 2025" }
      ]
    }
  ],

  // Alias untuk kompatibilitas renderer mubes-hipmi.html
  get departemenLpj() {
    return this.departemenKabinet;
  },

  // Rundown Sidang Interaktif
  rundown: [
    { id: 1, waktu: "08.00–08.45", durasi: "45 Menit", sesi: "Registrasi & Verifikasi Internal", badge: "Pleno Terbuka", uraian: "Registrasi kehadiran seluruh panitia dan pengurus internal Kabinet Artha Jayana serta coffee break pagi.", pic: "Sekretaris, Acara & Humas" },
    { id: 2, waktu: "08.45–09.05", durasi: "20 Menit", sesi: "Upacara Pembukaan", badge: "Seremonial", uraian: "Menyanyikan Lagu Kebangsaan Indonesia Raya, Mars Telkom University, Hymne HIPMI & Mars HIPMI.", pic: "Sie Acara & Dirigen" },
    { id: 3, waktu: "09.05–09.15", durasi: "10 Menit", sesi: "Laporan Ketua Pelaksana", badge: "Laporan", uraian: "Laporan kesiapan sidang dan pertanggungjawaban kepanitiaan oleh Yossika Putra Erlangga.", pic: "Ketua Pelaksana" },
    { id: 4, waktu: "09.15–09.30", durasi: "15 Menit", sesi: "Sambutan Ketua Umum HIPMI", badge: "Pidato", uraian: "Pidato refleksi kepengurusan satu periode oleh Raden Aurel Aditya Kusumawaningyun.", pic: "Ketua Umum" },
    { id: 5, waktu: "09.30–09.55", durasi: "25 Menit", sesi: "Arahan Steering Committee & Pembukaan Sidang", badge: "Pengesahan", uraian: "Penyampaian arahan internal Steering Committee serta pembukaan resmi forum MUBES internal Kabinet Artha Jayana.", pic: "Steering Committee" },
    { id: 6, waktu: "09.55–10.10", durasi: "15 Menit", sesi: "Doa & Dokumentasi Resmi", badge: "Dokumentasi", uraian: "Pembacaan doa kelancaran sidang bersama seluruh pengurus & panitia dilanjutkan foto bersama.", pic: "Sie Acara & PDD" },
    { id: 7, waktu: "10.10–11.00", durasi: "50 Menit", sesi: "Sidang Pleno I (Agenda & Tatib)", badge: "Sidang Pleno", uraian: "Pembahasan klausul tata tertib persidangan, hak suara, mekanisme interupsi, dan kuorum.", pic: "Presidium Sementara" },
    { id: 8, waktu: "11.00–11.20", durasi: "20 Menit", sesi: "Penetapan Presidium Sidang Tetap", badge: "Tata Kelola", uraian: "Musyawarah penetapan tiga Presidium Sidang Tetap dan serah terima palu sidang resmi.", pic: "Presidium Tetap" },
    { id: 9, waktu: "11.20–12.00", durasi: "40 Menit", sesi: "Sidang Pleno II (Pembacaan LPJ Bag. 1)", badge: "Akuntabilitas", uraian: "Pemamparan Laporan Pertanggungjawaban BPH dan Departemen Kabinet Artha Jayana.", pic: "BPH & Seluruh Kadep" },
    { id: 10, waktu: "12.00–13.00", durasi: "60 Menit", sesi: "ISHOMA (Istirahat, Sholat, Makan)", badge: "Istirahat", uraian: "Sholat Dzuhur berjamaah dan makan siang bersama di area Ruang Kelas Connecting.", pic: "Sie Konsumsi" },
    { id: 11, waktu: "13.00–14.00", durasi: "60 Menit", sesi: "Sidang Pleno II (Pandangan & Pengesahan LPJ)", badge: "Pengesahan", uraian: "Penyampaian pandangan umum fraksi, tanggapan BPH, dan pengesahan LPJ secara aklamasi.", pic: "Presidium Tetap" },
    { id: 12, waktu: "14.00–14.25", durasi: "25 Menit", sesi: "Demisioner & Piagam Apresiasi", badge: "Seremonial", uraian: "Pernyataan demisioner pengurus Kabinet Artha Jayana dan penyerahan piagam apresiasi.", pic: "SC & Pembina HIPMI" },
    { id: 13, waktu: "14.25–15.15", durasi: "50 Menit", sesi: "Sidang Pleno III (Sidang Komisi)", badge: "Komisi", uraian: "Pemaparan hasil Komisi A (AD/ART), Komisi B (Pedoman Organisasi), dan Komisi C (Rekomendasi Proker).", pic: "Presidium & Komisi" },
    { id: 14, waktu: "15.15–15.35", durasi: "20 Menit", sesi: "Coffee Break & Sholat Ashar", badge: "Istirahat", uraian: "Sholat Ashar dan snack sore di area hospitality.", pic: "Sie Konsumsi" },
    { id: 15, waktu: "15.35–16.35", durasi: "60 Menit", sesi: "Sidang Pleno IV (Pembahasan Rekomendasi & Arah Strategis)", badge: "Ketetapan", uraian: "Finalisasi pokok-pokok pikiran strategis, rekomendasi program kerja lintas departemen, dan arah kebijakan periode berikutnya.", pic: "Presidium & Komisi" },
    { id: 16, waktu: "16.35–17.00", durasi: "25 Menit", sesi: "Pengesahan Ketetapan MUBES 2026", badge: "Ketetapan", uraian: "Pembacaan dan penandatanganan Berita Acara serta Konsideran Ketetapan Musyawarah Besar 2026.", pic: "Presidium & Sekretaris" },
    { id: 17, waktu: "17.00–17.30", durasi: "30 Menit", sesi: "Apresiasi, Penyerahan Dokumen & Penutupan", badge: "Penutupan", uraian: "Penyerahan simbolis arsip ketetapan MUBES, sambutan penutup, doa bersama, dan ketukan palu penutup.", pic: "Presidium Sidang & MC" }
  ],

  // Susunan Panitia Lengkap
  susunanPanitia: {
    pelindung: { jabatan: "Direktur Telkom University Purwokerto", nama: "Dr. Tenia Wahyuningrum, S.Kom., M.T.", nip: "07820045-1" },
    pengarah: { jabatan: "Wakil Direktur Bidang Akademik & Riset", nama: "Dr. Catur Nugroho, S.Sos., M.I.Kom.", nip: "14780035-1" },
    penanggungJawab: { jabatan: "Kepala Urusan Kemahasiswaan, Karier, dan Alumni", nama: "Kadarisman, S.Si.", nip: "22960016" },
    pembina: { jabatan: "Pembina UKM HIPMI PT Tel-U Purwokerto", nama: "Kurnia Indah Sumunar, S.E., M.S.Ak", nip: "25910001" },
    ketuaPanitiaPengarah: { jabatan: "Ketua Panitia Pengarah", nama: "Faizah, S.TP., M.Si.", nip: "0608129203" },
    steeringCommittee: [
      { nama: "Raden Aurel Aditya Kusumawaningyun", nim: "103112430267", prodi: "S1 Teknik Informatika, 2024" },
      { nama: "Raihan Marzo Yudhistira", nim: "104062430159", prodi: "S1 Bisnis Digital, 2024" },
      { nama: "Bintang Putra Angkasa", nim: "103112330012", prodi: "S1 Teknik Informatika, 2023" }
    ],
    ketuaPelaksana: { nama: "Yossika Putra Erlangga", nim: "103112430026", prodi: "S1 Teknik Informatika, 2024" },
    sekretaris: [
      { nama: "Salumita Ardiana", nim: "109092530004", prodi: "S1 Rekayasa Perangkat Lunak, 2025" }
    ],
    bendahara: [
      { nama: "Nuriyatul Wafiroh (Afi)", nim: "104062400057", prodi: "S1 Teknik Logistik, 2024" }
    ],
    divisi: [
      {
        namaDivisi: "Acara & Persidangan",
        koordinator: "Aulia Nurussyifa / Syifa (KK - 104062500045)",
        anggota: ["Finsa Annisa (IB)", "Almas Mustika Putri Ramadhani (Enterprise)"],
        tugas: [
          "Memandu alur persidangan pleno MUBES, pembahasan LPJ, dan draf tata tertib persidangan",
          "Mengelola registrasi presensi internal, verifikasi kuorum sah, dan mendampingi Presidium Sidang",
          "Menyiapkan konsideran ketetapan sidang serta berita acara pengesahan hasil MUBES bersama Sekretaris"
        ]
      },
      {
        namaDivisi: "Perlengkapan & Logistik",
        koordinator: "Hanif Fathur Rohman (KK - 104062400132)",
        anggota: ["Nayaka Shafwan Bagas Adi Prasetyo (IB)", "Muhammad Firdaus Ardiansyah (PO)"],
        tugas: [
          "Menyiapkan tata ruang Kelas Connecting, meja presidium, palu sidang resmi, dan sound system",
          "Pemasangan banner/backdrop MUBES dan tata letak proyektor atau layar kelas",
          "Memastikan kelengkapan sarana persidangan dan kebersihan Ruang Kelas Connecting pasca-sidang"
        ]
      },
      {
        namaDivisi: "Konsumsi & Hospitality",
        koordinator: "Putri Rahma Wati (PO - 103112400138)",
        anggota: ["Syahda Nur Lathifah (Enterprise)"],
        tugas: [
          "Pengadaan dan distribusi kotak makan siang untuk keseluruhan panitia & pengurus internal",
          "Penyediaan coffee break, snack box, dan konsumsi presidium sidang",
          "Pengelolaan air mineral galon refill dan air botol meja sidang di Kelas Connecting"
        ]
      },
      {
        namaDivisi: "Humas, Protokoler & Keamanan",
        koordinator: "Cindy Dwi Cahyaningsih (KK - 104062500012)",
        anggota: ["Nefiesta Fatmaidy Udiya / Nafiesta (Harex)"],
        tugas: [
          "Pengurusan surat peminjaman Ruang Kelas Connecting & sarana prasarana ke Kemahasiswaan/Sarpras",
          "Koordinasi undangan internal pengurus & panitia (tanpa mengundang atasan eksternal luar)",
          "Menjaga ketertiban ruang sidang, akses masuk kelas, dan kesiapan kotak P3K"
        ]
      },
      {
        namaDivisi: "Teknologi Informasi (TI & Audio Visual)",
        koordinator: "Divisi TI HIPMI PT",
        anggota: [],
        tugas: [
          "Pengembangan portal digital MUBES dan sistem presensi peserta internal",
          "Pengelolaan sistem display agenda sidang, progres LPJ, dan proyeksi berita acara",
          "Dukungan teknis audio visual, proyektor/display kelas, kelistrikan, dan kestabilan jaringan"
        ]
      },
      {
        namaDivisi: "Media Kreatif & Dokumentasi (PDD / Medkraf)",
        koordinator: "M. Devfan Adefrid Sutopo / Defvan (Medcraf - 104062500115)",
        anggota: ["Najla Azizah Daniel (Medcraf)", "Zahra Primanda Shafira / Fira (Medcraf)"],
        tugas: [
          "Desain grafis backdrop/banner MUBES, penunjuk ruang Kelas Connecting, dan materi presentasi",
          "Dokumentasi foto dan video sinematik seluruh rangkaian sidang pleno MUBES",
          "Pengelolaan publikasi visual Instagram resmi HIPMI PT Telkom University Purwokerto"
        ]
      }
    ]  },

  // Rencana Anggaran Biaya (RAB) Lengkap - Budget Rp 800.000 (Makan Siang 51 Orang)
  rab: {
    total: 800000,
    alokasiKemahasiswaan: 800000,
    kategori: [
      {
        nama: "1. Konsumsi & Hospitality (Makan Siang 51 Orang)",
        subtotal: 550000,
        persentase: 68.75,
        items: [
          { no: "1.1", uraian: "Makan Siang Nasi Kotak Panitia & Pengurus Internal", volume: "51 Kotak", satuan: 10000, jumlah: 510000, catatan: "Estimasi awal 51 orang (sesuaikan dengan jumlah final isi panitia)" },
          { no: "1.2", uraian: "Air Mineral Galon Refill (2 Galon) & Air Botol Presidium", volume: "1 Paket", satuan: 40000, jumlah: 40000, catatan: "Kebutuhan Hidrasi di Ruang Kelas Connecting" }
        ]
      },
      {
        nama: "2. Kesekretariatan & Persidangan",
        subtotal: 110000,
        persentase: 13.75,
        items: [
          { no: "2.1", uraian: "Kertas HVS A4 80gr & Penggandaan Draf Tatib / LPJ", volume: "1 Paket", satuan: 80000, jumlah: 80000, catatan: "Draf Persidangan & Lembar Konsideran" },
          { no: "2.2", uraian: "Map Folio Berkas Presidium & ATK Sidang", volume: "1 Paket", satuan: 30000, jumlah: 30000, catatan: "Berkas Berita Acara & Pulpen Presensi" }
        ]
      },
      {
        nama: "3. Perlengkapan & Sarana Ruang Kelas Connecting",
        subtotal: 90000,
        persentase: 11.25,
        items: [
          { no: "3.1", uraian: "Banner Backdrop / Spanduk Ruang Kelas Connecting 3x2 Meter Fleksi", volume: "1 Buah", satuan: 90000, jumlah: 90000, catatan: "Visual Backdrop Resmi MUBES 2026" }
        ]
      },
      {
        nama: "4. Keamanan, Medis & Operasional",
        subtotal: 50000,
        persentase: 6.25,
        items: [
          { no: "4.1", uraian: "Baterai Mic Wireless, Trash Bag Pilah & Kotak P3K", volume: "1 Paket", satuan: 50000, jumlah: 50000, catatan: "Operasional Kelancaran Sidang" }
        ]
      }
    ],
    pemasukan: [
      { no: 1, sumber: "Dana Kemahasiswaan Telkom University Purwokerto (Acc)", volume: 1, satuan: "Paket", harga: 800000, jumlah: 800000, keterangan: "Kemahasiswaan (Acc Penuh)" }
    ],
    totalPemasukan: 800000,
    totalPengeluaran: 800000,
    selisih: 0
  },
  // Mitigasi Risiko
  mitigasiRisiko: [
    {
      id: "R-01",
      kategori: "Alur & Tata Tertib Persidangan",
      level: "Sedang",
      risiko: "Perdebatan Interupsi Alot & Potensi Deadlock Sidang",
      dampak: "Jadwal sidang mundur dan pembahasan agenda komisi maupun LPJ menjadi terhambat.",
      mitigasi: [
        "Penerapan SOP Tata Tertib persidangan baku dengan batasan waktu interupsi 2 menit",
        "Penunjukan 3 Presidium Sidang berkompeten dan berwibawa tinggi",
        "Mediasi informal oleh Steering Committee (SC) jika terjadi kebuntuan musyawarah"
      ]
    },
    {
      id: "R-02",
      kategori: "Kelistrikan & Sarana Audio Visual",
      level: "Kritis",
      risiko: "Padam Listrik Kampus & Lonjakan Beban Audio/Visual",
      dampak: "Audio mati, tampilan layar proyektor padam, proses rekapitulasi terhenti.",
      mitigasi: [
        "Koordinasi resmi dengan Bagian Logistik Sarpras kampus Telkom University",
        "Penyediaan genset otomatis siap pakai dan UPS pada server/laptop operator",
        "Penempatan alat pemadam api ringan (APAR) di dekat panel listrik utama"
      ]
    },
    {
      id: "R-03",
      kategori: "Konsumsi & Kebugaran Fisik",
      level: "Sedang",
      risiko: "Keterlambatan Distribusi Katering & Peserta Kelelahan",
      dampak: "Konsentrasi peserta buyar, gangguan maag/asam lambung di tengah sidang.",
      mitigasi: [
        "Sampling vendor katering terpercaya dengan garansi pengiriman 1 jam sebelum ISHOMA",
        "Penyediaan posko P3K dengan obat maag, oksigen portable, dan air galon berkala",
        "Pengaturan suhu pendingin AC Ruang Kelas Connecting secara optimal di suhu 22–24°C"
      ]
    },
    {
      id: "R-04",
      kategori: "Keamanan & Sterilisasi Ruang",
      level: "Rendah",
      risiko: "Akses Pihak Luar & Kehilangan Barang Bawaan Peserta",
      dampak: "Gangguan jalannya sidang internal atau kehilangan barang pribadi panitia/pengurus.",
      mitigasi: [
        "Verifikasi daftar hadir peserta internal HIPMI PT di meja registrasi pintu kelas",
        "Pengawasan pintu masuk Ruang Kelas Connecting oleh tim keamanan internal panitia",
        "Koordinasi izin penggunaan Ruang Kelas Connecting dengan keamanan kampus"
      ]
    },
    {
      id: "R-05",
      kategori: "Pengesahan LPJ & Konsideran Ketetapan",
      level: "Tinggi",
      risiko: "Ketidaksesuaian Draf Ketetapan & Revisi Mendadak Saat Pleno",
      dampak: "Keabsahan dokumen ketetapan MUBES tertunda dan memerlukan sidang lanjutan.",
      mitigasi: [
        "Draf tata tertib, AD/ART, dan format konsideran disiapkan H-3 oleh Sekretaris dan SC",
        "Setiap perubahan klausul dicatat langsung oleh notulis dan ditampilkan di layar proyektor",
        "Pengesahan dilakukan secara terbuka di hadapan peserta sidang dengan tanda tangan Presidium"
      ]
    },
    {
      id: "R-06",
      kategori: "Dokumentasi & Konsideran Hukum",
      level: "Tinggi",
      risiko: "Draf Berkas Konsideran Ketetapan Tertinggal / Hilang",
      dampak: "Hambatan dalam penerbitan Surat Keputusan (SK) pelantikan oleh Rektorat.",
      mitigasi: [
        "Penyimpanan ganda hardcopy bertanda tangan basah dalam map arsip arsiparis",
        "Digitalisasi PDF real-time yang langsung diunggah ke repositori cloud resmi HIPMI",
        "Penyerahan salinan resmi langsung kepada Ka.Ur Kemahasiswaan pasca acara"
      ]
    }
  ],

  // Data Portal Divisi & Spreadsheet Mode (Berbasis 9 Departemen Resmi — Status SIMULASI untuk demo/rapat)
  portalSeedData: {
    seedVersion: "2026-12-09-panitia-v3",
    isSimulation: true,
    simulationBanner: "DATA SIMULASI / CONTOH RAPAT — Progres tugas, tenggat, dan status review pada portal ini adalah data awal untuk presentasi. Gunakan Spreadsheet Mode atau workspace divisi untuk memperbarui data aktual.",
    roles: [
      { id: "admin", label: "Admin / Super Admin", canEditAll: true, canViewBudget: true, canEditBudget: true, canValidate: true },
      { id: "ketua_pelaksana", label: "Ketua Pelaksana", canEditAll: true, canViewBudget: true, canEditBudget: false, canValidate: true },
      { id: "sc", label: "Steering Committee", canEditAll: false, canViewBudget: true, canEditBudget: false, canValidate: true },
      { id: "sekretaris", label: "Sekretaris", canEditAll: true, canViewBudget: false, canEditBudget: false, canValidate: true },
      { id: "bendahara", label: "Bendahara", canEditAll: false, canViewBudget: true, canEditBudget: true, canValidate: false },
      { id: "koor_divisi", label: "Koordinator Divisi", canEditAll: false, canViewBudget: false, canEditBudget: false, canValidate: false },
      { id: "anggota", label: "Anggota Divisi", canEditAll: false, canViewBudget: false, canEditBudget: false, canValidate: false },
      { id: "viewer", label: "Viewer (Baca Saja)", canEditAll: false, canViewBudget: false, canEditBudget: false, canValidate: false }
    ],
    statuses: ["Belum dimulai", "Berjalan", "Menunggu review", "Perlu revisi", "Selesai", "Tertunda / terhambat"],
    priorities: ["Tinggi", "Sedang", "Rendah"],
    categories: [
      "Persiapan MUBES",
      "Administrasi dan dokumen",
      "Koordinasi internal",
      "Kebutuhan teknis/logistik",
      "Pelaksanaan hari H",
      "Evaluasi dan pasca MUBES",
      "Rekomendasi periode berikutnya"
    ],
    tasks: [
      { task_id: "TSK-01", division_id: "bendum", title: "Rekonsiliasi & Audit Arus Kas Kabinet", description: "Menyusun laporan arus kas masuk-keluar Kabinet Artha Jayana untuk lampiran LPJ Bendahara.", category: "Administrasi dan dokumen", owner: "Muhammad Naufal Hanif", contributors: "Nabilah, Nuriyatul Wafiroh", priority: "Tinggi", status: "Berjalan", start_date: "2026-12-01", due_date: "2026-12-14", progress: 65, budget_estimate: 0, dependency: "Bukti transaksi seluruh departemen", risk: "Nota fisik belum lengkap", attachment_url: "", notes: "Menunggu rekapitulasi akhir dari 3 departemen.", updated_at: "2026-12-08", isSimulation: true },
      { task_id: "TSK-02", division_id: "bendum", title: "Finalisasi RAB MUBES & Pengajuan Kemahasiswaan", description: "Memastikan rincian RAB Rp 800.000 (atau penyesuaian terbaru) tervalidasi sebelum pengesahan proposal.", category: "Persiapan MUBES", owner: "Nuriyatul Wafiroh (Afi)", contributors: "Yossika Putra Erlangga", priority: "Tinggi", status: "Menunggu review", start_date: "2026-12-03", due_date: "2026-12-12", progress: 80, budget_estimate: 800000, dependency: "Konfirmasi jumlah peserta (51)", risk: "Selisih kuota konsumsi", attachment_url: "proposal-mubes-hipmi.html", notes: "Perlu konfirmasi final jumlah peserta rapat.", updated_at: "2026-12-08", isSimulation: true },
      { task_id: "TSK-03", division_id: "kabid", title: "Sinkronisasi Format LPJ Lintas Bidang (OKK, PPB, PRD)", description: "Menyeragamkan template KPI dan capaian program kerja 3 bidang agar mudah dievaluasi saat Pleno II.", category: "Koordinasi internal", owner: "Raihan Marzo Yudhistira", contributors: "Bintang Putra Angkasa, Ma'ruf Sarifudin", priority: "Tinggi", status: "Selesai", start_date: "2026-11-28", due_date: "2026-12-08", progress: 100, budget_estimate: 0, dependency: "-", risk: "-", attachment_url: "", notes: "Template LPJ sudah dibagikan ke seluruh Kadep.", updated_at: "2026-12-08", isSimulation: true },
      { task_id: "TSK-04", division_id: "po", title: "Penyusunan Draf Revisi AD/ART & PPO", description: "Menyiapkan bahan pembahasan Komisi A dan Komisi B terkait pedoman operasional organisasi.", category: "Administrasi dan dokumen", owner: "Luluk Aulia Putri Salma", contributors: "Muhammad Firdaus Ardiansyah, Putri Rahma Wati", priority: "Tinggi", status: "Berjalan", start_date: "2026-12-02", due_date: "2026-12-15", progress: 55, budget_estimate: 80000, dependency: "Masukan dari BPH & SC", risk: "Pasal belum final sebelum hari-H", attachment_url: "", notes: "Masih dalam tahap penyelarasan klausul tata tertib.", updated_at: "2026-12-08", isSimulation: true },
      { task_id: "TSK-05", division_id: "kaderisasi", title: "Verifikasi Daftar Peserta & Hak Suara MUBES", description: "Memvalidasi daftar hadir aktif pengurus, anggota, dan delegasi untuk kuorum sidang.", category: "Persiapan MUBES", owner: "Siska Yulianti", contributors: "Cindy Dwi Cahyaningsih, Aulia Nurussyifa, Hanif Fathur Rohman", priority: "Tinggi", status: "Berjalan", start_date: "2026-12-04", due_date: "2026-12-14", progress: 50, budget_estimate: 30000, dependency: "Konfirmasi target peserta", risk: "Perubahan daftar delegasi mendadak", attachment_url: "", notes: "Menunggu konfirmasi target 51 peserta.", updated_at: "2026-12-08", isSimulation: true },
      { task_id: "TSK-06", division_id: "inkubasi", title: "Kompilasi Portofolio & LPJ Inkubasi Bisnis", description: "Merangkum capaian bootcamp, jumlah tenant binaan, dan rekomendasi inkubasi periode berikutnya.", category: "Rekomendasi periode berikutnya", owner: "Finsa Annisa", contributors: "Nayaka Shafwan Bagas Adi Prasetyo", priority: "Sedang", status: "Berjalan", start_date: "2026-12-02", due_date: "2026-12-16", progress: 60, budget_estimate: 0, dependency: "TSK-03", risk: "Dokumentasi metrik tenant tersebar", attachment_url: "", notes: "Data 4 program utama sedang direkap.", updated_at: "2026-12-08", isSimulation: true },
      { task_id: "TSK-07", division_id: "enterprise", title: "Laporan Unit Usaha & Koordinasi Konsumsi Sidang", description: "Menyusun LPJ Enterprise sekaligus menyiapkan vendor katering konsumsi 51 kotak makan siang.", category: "Kebutuhan teknis/logistik", owner: "Almas Mustika Putri Ramadhani", contributors: "Syahda Nur Lathifah", priority: "Tinggi", status: "Berjalan", start_date: "2026-12-05", due_date: "2026-12-17", progress: 45, budget_estimate: 550000, dependency: "TSK-02", risk: "Kenaikan harga paket konsumsi", attachment_url: "", notes: "Sampling 2 vendor katering di sekitar kampus.", updated_at: "2026-12-08", isSimulation: true },
      { task_id: "TSK-08", division_id: "harmonisasi", title: "Surat Peminjaman Kelas Connecting & Info Internal", description: "Mengurus surat peminjaman Ruang Kelas Connecting & alat ke kampus serta distribusi info internal ke seluruh pengurus & panitia (tanpa mengundang atasan eksternal luar).", category: "Pelaksanaan hari-H", owner: "Aisyah Akhmad", contributors: "Nefiesta Fatmaidy Udiya", priority: "Tinggi", status: "Berjalan", start_date: "2026-12-09", due_date: "2026-12-16", progress: 25, budget_estimate: 0, dependency: "List alat dari Perkap", risk: "Antrean izin pemakaian kelas connecting", attachment_url: "", notes: "Tanggal fix 19 Des 2026; acara bersifat internal.", updated_at: "2026-12-08", isSimulation: true },
      { task_id: "TSK-09", division_id: "medkraf", title: "Desain Backdrop 19 Des 2026, Signage & Slide LPJ", description: "Menyiapkan backdrop Kelas Connecting (Sabtu, 19 Desember 2026), penunjuk ruang, dan template slide LPJ.", category: "Kebutuhan teknis/logistik", owner: "Azevedo Ardhani", contributors: "M. Devfan Adefrid Sutopo, Najla Azizah Daniel, Zahra Primanda Shafira", priority: "Sedang", status: "Berjalan", start_date: "2026-12-04", due_date: "2026-12-16", progress: 70, budget_estimate: 90000, dependency: "Penetapan tema resmi", risk: "Waktu cetak mendekati hari-H", attachment_url: "", notes: "Tanggal 19 Desember 2026 & lokasi Kelas Connecting sudah fix.", updated_at: "2026-12-08", isSimulation: true },
      { task_id: "TSK-10", division_id: "ti", title: "Pengembangan Portal MUBES, Spreadsheet & Mode Presentasi", description: "Membangun portal terpadu publik + workspace divisi + spreadsheet mode untuk koordinasi panitia.", category: "Persiapan MUBES", owner: "Azaila Dwi Putri Fajarwati", contributors: "Yossika Putra Erlangga, Muhammad Omar Nadiv, Hilkia Farrel Azaria", priority: "Tinggi", status: "Menunggu review", start_date: "2026-12-07", due_date: "2026-12-09", progress: 90, budget_estimate: 0, dependency: "Validasi data panitia", risk: "Perlu backend untuk penyimpanan multi-user", attachment_url: "portal.html", notes: "Siap dipresentasikan 9 Desember 2026 sebagai MVP.", updated_at: "2026-12-08", isSimulation: true }
    ],
    workPrograms: [
      { division_id: "bendum", program: "Audit & Transparansi LPJ Keuangan", tujuan: "Menjamin akuntabilitas kas Kabinet Artha Jayana", output: "Buku Kas & Rekap RAB MUBES", kpi: "100% transaksi terdokumentasi", pic: "Muhammad Naufal Hanif", timeline: "Minggu 1–2 Des", kebutuhan: "Bukti transfer & nota", anggaran: 0, status: "Berjalan" },
      { division_id: "kabid", program: "Penyelarasan LPJ 3 Bidang", tujuan: "Standardisasi pelaporan kinerja departemen", output: "Dokumen Konsolidasi LPJ", kpi: "9/9 departemen submit tepat waktu", pic: "Raihan Marzo Yudhistira", timeline: "Minggu 1 Des", kebutuhan: "Template slide & dokumen", anggaran: 0, status: "Selesai" },
      { division_id: "po", program: "Penyempurnaan AD/ART & Tatib", tujuan: "Memperbarui pedoman tata kelola organisasi", output: "Draf Komisi A & B", kpi: "Disahkan di Sidang Pleno III", pic: "Luluk Aulia Putri Salma", timeline: "Minggu 1–2 Des", kebutuhan: "Cetak draf tatib & map", anggaran: 110000, status: "Berjalan" },
      { division_id: "kaderisasi", program: "Registrasi & Verifikasi Kuorum", tujuan: "Memastikan keabsahan peserta sidang", output: "Daftar Hadir & Rekap Kuorum", kpi: "Akurasi presensi 100%", pic: "Siska Yulianti", timeline: "H-7 s.d. Hari-H", kebutuhan: "Form presensi & ID card", anggaran: 30000, status: "Berjalan" },
      { division_id: "inkubasi", program: "Evaluasi Program Inkubasi Bisnis", tujuan: "Mengukur dampak pendampingan rintisan usaha", output: "Laporan Capaian Tenant", kpi: "Rekomendasi kurikulum 2027", pic: "Finsa Annisa", timeline: "Minggu 2 Des", kebutuhan: "Data peserta bootcamp", anggaran: 0, status: "Berjalan" },
      { division_id: "enterprise", program: "LPJ Unit Usaha & Hospitality MUBES", tujuan: "Pelaporan omzet usaha & logistik konsumsi", output: "Laporan Laba/Rugi & Konsumsi 51 Pax", kpi: "Konsumsi tiba 60 menit sebelum ISHOMA", pic: "Almas Mustika Putri Ramadhani", timeline: "Minggu 2 Des s.d. Hari-H", kebutuhan: "Anggaran konsumsi Rp 550.000", anggaran: 550000, status: "Berjalan" },
      { division_id: "harmonisasi", program: "Protokoler & Undangan Stakeholder", tujuan: "Menjaga relasi kampus, pembina, dan ormawa", output: "Surat Undangan & Rundown Tamu", kpi: "Konfirmasi kehadiran VIP H-3", pic: "Aisyah Akhmad", timeline: "H-7 s.d. Hari-H", kebutuhan: "Surat resmi & kontak tamu", anggaran: 0, status: "Belum dimulai" },
      { division_id: "medkraf", program: "Branding Visual & Dokumentasi MUBES", tujuan: "Menjaga citra profesional & arsip multimedia", output: "Backdrop 3x2M, Dokumentasi Foto/Video", kpi: "Aset siap cetak H-2", pic: "Azevedo Ardhani", timeline: "Minggu 2 Des s.d. Hari-H", kebutuhan: "Cetak fleksi 3x2M", anggaran: 90000, status: "Berjalan" },
      { division_id: "ti", program: "Portal Digital & Spreadsheet MUBES", tujuan: "Menyatukan informasi, koordinasi divisi, dan presentasi", output: "Public Site + Portal + Presentation Mode", kpi: "Digunakan seluruh divisi saat rapat", pic: "Azaila Dwi Putri Fajarwati", timeline: "8–9 Des 2026", kebutuhan: "Hosting & repo Git", anggaran: 0, status: "Menunggu review" }
    ],
    milestones: [
      { id: "MS-01", fase: "Persiapan MUBES", judul: "Presentasi Portal & Validasi Data Panitia", targetDate: "2026-12-09", pic: "Yossika Putra Erlangga", status: "Menunggu review", catatan: "Konfirmasi periode dan target peserta final." },
      { id: "MS-02", fase: "Administrasi MUBES", judul: "Pengesahan Proposal & RAB Resmi", targetDate: "2026-12-12", pic: "Salumita Ardiana & Nuriyatul Wafiroh", status: "Berjalan", catatan: "Finalisasi proposal formal ke Kemahasiswaan." },
      { id: "MS-03", fase: "Substansi LPJ", judul: "Batas Akhir Pengumpulan Draf LPJ 9 Departemen", targetDate: "2026-12-15", pic: "Seluruh Kepala Departemen", status: "Berjalan", catatan: "Menggunakan template seragam dari Kabid." },
      { id: "MS-04", fase: "Persiapan Teknis", judul: "Gladi Bersih Kelas Connecting, Audio Visual & Konsumsi", targetDate: "2026-12-18", pic: "Perkap, PDD & TI", status: "Belum dimulai", catatan: "Cek proyektor, mic cadangan, dan layout meja Kelas Connecting." },
      { id: "MS-05", fase: "Hari H MUBES", judul: "Pelaksanaan Sidang Pleno I s.d. IV & Pengesahan Ketetapan", targetDate: "2026-12-19", pic: "Presidium Sidang & Panitia", status: "Belum dimulai", catatan: "Acara internal seluruh pengurus & panitia di Ruang Kelas Connecting." },
      { id: "MS-06", fase: "Pasca MUBES", judul: "Arsip Final Ketetapan, Notulensi & Evaluasi", targetDate: "2026-12-22", pic: "Sekretaris & SC", status: "Belum dimulai", catatan: "Arsip internal & serah terima dokumen organisasi." }
    ],
    raciAssignments: [
      { id: "RACI-01", aktivitas: "Validasi jadwal, tema resmi & target peserta", responsible: "Ketua Pelaksana", accountable: "Steering Committee", consulted: "Pembina UKM", informed: "Seluruh Divisi", deadline: "2026-12-09", status: "Menunggu review" },
      { id: "RACI-02", aktivitas: "Finalisasi Proposal & Surat Izin Kelas Connecting", responsible: "Sekretaris & Humas", accountable: "Ketua Pelaksana", consulted: "Sarpras Kampus", informed: "Perkap & Seluruh Panitia", deadline: "2026-12-12", status: "Berjalan" },
      { id: "RACI-03", aktivitas: "Penyusunan & Pengumpulan LPJ per Departemen", responsible: "9 Departemen / Unit", accountable: "Kepala Bidang", consulted: "Bendahara Umum", informed: "Presidium & SC", deadline: "2026-12-15", status: "Berjalan" },
      { id: "RACI-04", aktivitas: "Verifikasi RAB & Pencairan Dana", responsible: "Bendahara Panitia", accountable: "Ketua Pelaksana", consulted: "Pembina & Kemahasiswaan", informed: "Konsumsi & Perlengkapan", deadline: "2026-12-13", status: "Menunggu review" },
      { id: "RACI-05", aktivitas: "Kesiapan Kelas Connecting, Backdrop & Audio Visual", responsible: "Perkap & PDD", accountable: "Ketua Pelaksana", consulted: "Divisi TI", informed: "Sie Acara", deadline: "2026-12-18", status: "Belum dimulai" },
      { id: "RACI-06", aktivitas: "Notulensi & Pengarsipan Ketetapan Sidang", responsible: "Sekretaris & Acara", accountable: "Presidium Tetap", consulted: "Steering Committee", informed: "Seluruh Anggota", deadline: "H+3 Acara", status: "Belum dimulai" }
    ],
    documents: [
      { id: "DOC-01", nama: "Proposal Formal MUBES 2026 (Print-Ready)", kategori: "Proposal", divisiPemilik: "Sekretaris & Ketua Pelaksana", versi: "v1.2", pic: "Salumita Ardiana", statusReview: "Menunggu Review", tanggalUpdate: "2026-12-08", linkFile: "proposal-mubes-hipmi.html", akses: "Publik", catatan: "Sudah disesuaikan tanpa agenda pemilihan umum." },
      { id: "DOC-02", nama: "Template Dokumen Kemahasiswaan (PROPOSAL TW 3)", kategori: "Template Resmi", divisiPemilik: "Sekretaris", versi: "v1.0", pic: "Salumita Ardiana", statusReview: "Disetujui", tanggalUpdate: "2026-05-20", linkFile: "assets/proposal/PROPOSAL TW 3.docx", akses: "Internal", catatan: "Acuan format baku Telkom University Purwokerto." },
      { id: "DOC-03", nama: "Draf Tata Tertib Persidangan MUBES 2026", kategori: "Tata Tertib", divisiPemilik: "Departemen Pengembangan Organisasi", versi: "v0.9", pic: "Luluk Aulia Putri Salma", statusReview: "Draft", tanggalUpdate: "2026-12-08", linkFile: "", akses: "Internal", catatan: "Belum tersedia untuk publik; sedang direview SC." },
      { id: "DOC-04", nama: "Draf AD/ART & Pedoman Pokok Organisasi", kategori: "Konstitusi & AD/ART", divisiPemilik: "Steering Committee & PO", versi: "v0.8", pic: "Raihan Marzo Yudhistira", statusReview: "Revisi", tanggalUpdate: "2026-12-07", linkFile: "", akses: "Internal", catatan: "Menunggu finalisasi bahan Komisi A dan B." },
      { id: "DOC-05", nama: "Kompilasi LPJ 9 Departemen Kabinet Artha Jayana", kategori: "LPJ", divisiPemilik: "Kepala Bidang (OKK, PPB, PRD)", versi: "v0.5", pic: "Bintang Putra Angkasa", statusReview: "Draft", tanggalUpdate: "2026-12-08", linkFile: "", akses: "Terbatas", catatan: "Pengumpulan draf dari tiap departemen berjalan." },
      { id: "DOC-06", nama: "Rancangan Anggaran Biaya (RAB) MUBES 2026", kategori: "RAB", divisiPemilik: "Bendahara Umum", versi: "v1.0", pic: "Nuriyatul Wafiroh (Afi)", statusReview: "Menunggu Review", tanggalUpdate: "2026-12-08", linkFile: "proposal-mubes-hipmi.html#rab", akses: "Publik (Ringkasan)", catatan: "Total rancangan awal Rp 800.000 (51 orang)." },
      { id: "DOC-07", nama: "Matriks Mitigasi Risiko Operasional", kategori: "Mitigasi Risiko", divisiPemilik: "Ketua Pelaksana & Perlengkapan", versi: "v1.1", pic: "Yossika Putra Erlangga", statusReview: "Disetujui", tanggalUpdate: "2026-12-08", linkFile: "mubes-hipmi.html#mitigasi", akses: "Publik", catatan: "6 skenario risiko operasional utama." }
    ],
    inventory: [
      { id: "INV-01", item: "Backdrop Panggung Fleksi 3x2 Meter", divisi: "medkraf", jumlah: "1 Buah", pic: "M. Devfan Adefrid Sutopo", status: "Desain siap", catatan: "Menunggu konfirmasi tanggal acara sebelum cetak." },
      { id: "INV-02", item: "Palu Sidang & Meja Presidium", divisi: "po", jumlah: "1 Set", pic: "Hanif Fathur Rohman", status: "Perlu pinjam sarpras", catatan: "Koordinasi peminjaman aset kampus/sekretariat." },
      { id: "INV-03", item: "Nasi Kotak Makan Siang Peserta & Tamu", divisi: "enterprise", jumlah: "51 Kotak", pic: "Putri Rahma Wati", status: "Survey vendor", catatan: "Estimasi Rp 10.000/kotak (Perlu konfirmasi kuota)." },
      { id: "INV-04", item: "Air Mineral Galon Refill & Botol Presidium", divisi: "enterprise", jumlah: "1 Paket", pic: "Syahda Nur Lathifah", status: "Terencana", catatan: "2 galon refill + 1 dus botol." },
      { id: "INV-05", item: "Mic Wireless & Baterai Cadangan", divisi: "ti", jumlah: "4 Unit", pic: "Azaila Dwi Putri F.", status: "Cek kelas", catatan: "Verifikasi sound system Ruang Kelas Connecting saat gladi bersih." },
      { id: "INV-06", item: "Kertas HVS, Map Berkas Konsideran & ATK", divisi: "kaderisasi", jumlah: "1 Paket", pic: "Salumita Ardiana", status: "Terencana", catatan: "Untuk presensi, draf tatib, dan berita acara." }
    ],
    lpjStatus: [
      { division_id: "bendum", kadep: "Muhammad Naufal Hanif", statusDokumen: "Menunggu review", progresPersen: 70, catatan: "Rekonsiliasi kas periode berjalan hampir selesai." },
      { division_id: "kabid", kadep: "Raihan Marzo, Bintang Putra, Ma'ruf S.", statusDokumen: "Selesai", progresPersen: 100, catatan: "Laporan koordinasi 3 bidang siap dipaparkan." },
      { division_id: "po", kadep: "Luluk Aulia Putri Salma", statusDokumen: "Berjalan", progresPersen: 60, catatan: "Evaluasi SOP internal & upgrading pengurus." },
      { division_id: "kaderisasi", kadep: "Siska Yulianti", statusDokumen: "Berjalan", progresPersen: 65, catatan: "Rekap database kaderisasi & mentoring." },
      { division_id: "inkubasi", kadep: "Finsa Annisa", statusDokumen: "Berjalan", progresPersen: 60, catatan: "Portofolio pendampingan bisnis mahasiswa." },
      { division_id: "enterprise", kadep: "Almas Mustika Putri Ramadhani", statusDokumen: "Berjalan", progresPersen: 55, catatan: "Rekap merchandise & unit bisnis mandiri." },
      { division_id: "harmonisasi", kadep: "Aisyah Akhmad", statusDokumen: "Berjalan", progresPersen: 50, catatan: "Laporan kunjungan industri & relasi BPC." },
      { division_id: "medkraf", kadep: "Azevedo Ardhani", statusDokumen: "Menunggu review", progresPersen: 75, catatan: "Rekap publikasi media & brand guidelines." },
      { division_id: "ti", kadep: "Azaila Dwi Putri Fajarwati", statusDokumen: "Menunggu review", progresPersen: 85, catatan: "Sistem portal MUBES & aset digital organisasi." }
    ],
    evaluations: [
      { id: "EV-01", divisi: "Semua Divisi", aspek: "Sentralisasi Informasi & Progres", kondisiSaatIni: "Informasi sebelumnya tersebar di chat dan file terpisah.", rekomendasi: "Gunakan satu Portal MUBES & Spreadsheet Mode untuk update mingguan.", pic: "Ketua Pelaksana & TI", prioritas: "Tinggi" },
      { id: "EV-02", divisi: "Sekretaris & SC", aspek: "Validasi Data Master", kondisiSaatIni: "Terdapat perbedaan periode (2025/2026 vs 2026/2027) & jumlah peserta (51 vs 120).", rekomendasi: "Kunci data master dalam rapat 9 Desember 2026 sebelum publikasi final.", pic: "Salumita Ardiana & SC", prioritas: "Tinggi" },
      { id: "EV-03", divisi: "Bendahara", aspek: "Transparansi Anggaran", kondisiSaatIni: "RAB baru berbentuk rancangan awal Rp 800.000.", rekomendasi: "Pisahkan tampilan rancangan, disetujui, dan realisasi beserta bukti.", pic: "Nuriyatul Wafiroh (Afi)", prioritas: "Sedang" }
    ],
    // Phase 3: Data Eksekusi Hari-H MUBES (Simulasi / Template Operasional)
    readinessChecklist: [
      { id: "CHK-01", kategori: "Ruangan & Kelas", item: "Konfirmasi izin pemakaian Ruang Kelas Connecting & layout kursi seluruh panitia/pengurus", pic: "Hanif Fathur Rohman & Cindy Dwi Cahyaningsih", status: "Proses", catatan: "Tanggal fix: Sabtu, 19 Desember 2026." },
      { id: "CHK-02", kategori: "Ruangan & Kelas", item: "Pemasangan backdrop 3x2M & penunjuk arah Ruang Kelas Connecting", pic: "M. Devfan Adefrid Sutopo", status: "Belum Siap", catatan: "Desain mencantumkan tanggal 19 Des 2026." },
      { id: "CHK-03", kategori: "Audio Visual & TI", item: "Uji coba proyektor/layar kelas, kabel HDMI cadangan, dan mic wireless", pic: "Azaila Dwi Putri Fajarwati", status: "Belum Siap", catatan: "Dilaksanakan saat gladi bersih 18 Des 2026." },
      { id: "CHK-04", kategori: "Audio Visual & TI", item: "Kesiapan terminal listrik & UPS operator layar sidang di Kelas Connecting", pic: "Perkap & TI", status: "Proses", catatan: "Cek stop kontak ruang kelas." },
      { id: "CHK-05", kategori: "Persidangan & Dokumen", item: "Palu sidang, map presidium, draf Tatib, dan berkas konsideran", pic: "Salumita Ardiana", status: "Siap", catatan: "Template konsideran sudah disiapkan." },
      { id: "CHK-06", kategori: "Registrasi & Keamanan", item: "Meja registrasi, daftar hadir keseluruhan panitia & pengurus internal, kotak P3K", pic: "Cindy Dwi Cahyaningsih & Aulia Nurussyifa", status: "Proses", catatan: "Hitung total pasti peserta internal." },
      { id: "CHK-07", kategori: "Konsumsi & Hospitality", item: "Konfirmasi vendor kotak makan siang (tiba 1 jam sebelum ISHOMA) & 2 galon air", pic: "Putri Rahma Wati & Syahda Nur Lathifah", status: "Proses", catatan: "Sesuaikan jumlah kotak dengan total isi panitia/pengurus." },
      { id: "CHK-08", kategori: "Undangan Internal", item: "Distribusi jadwal fix 19 Des 2026 & lokasi Kelas Connecting ke seluruh panitia/pengurus (tanpa atasan eksternal)", pic: "Cindy Dwi Cahyaningsih & Nefiesta", status: "Proses", catatan: "Acara internal; fokus pengurusan surat izin ruang." }
    ],
    issuesDecisions: [
      { id: "ISS-01", waktu: "2026-12-08", kategori: "Data Master", isu: "Penetapan periode Kabinet Artha Jayana (2025/2026) dan format acara internal", urgensi: "Tinggi", pic: "Ketua Pelaksana & Sekretaris", keputusan: "Periode resmi dikunci 2025/2026 dengan peserta internal panitia & pengurus (est. 51 orang)", status: "Diputuskan" },
      { id: "ISS-02", waktu: "2026-12-08", kategori: "Agenda Sidang", isu: "Penghapusan agenda pemilihan umum dan fokus penuh pada MUBES (LPJ & Komisi)", urgensi: "Tinggi", pic: "Steering Committee & Acara", keputusan: "Website, Proposal Formal, dan Rundown Pleno IV telah diperbarui tanpa pemilihan umum", status: "Diputuskan" },
      { id: "ISS-03", waktu: "2026-12-08", kategori: "Operasional Aula", isu: "Antisipasi pemadaman listrik & audio feedback saat Sidang Pleno", urgensi: "Sedang", pic: "Perlengkapan & TI", keputusan: "Wajib gladi bersih H-1 dan koordinasi genset/UPS Sarpras", status: "Diputuskan" }
    ],
    meetingMinutes: [
      {
        id: "NOT-01",
        judul: "Rapat Persiapan & Paparan Portal MUBES (Simulasi Agenda 9 Des 2026)",
        tanggal: "2026-12-09",
        waktu: "Tentatif",
        pimpinan: "Yossika Putra Erlangga (Ketua Pelaksana)",
        notulis: "Salumita Ardiana (Sekretaris)",
        agenda: "Paparan Portal MUBES, Spreadsheet Mode, validasi 9 departemen, dan konfirmasi jadwal acara.",
        pembahasan: "Seluruh divisi meninjau struktur workspace, pemisahan data publik vs internal, serta daftar data yang perlu dikonfirmasi (tanggal acara, periode, kuota 51/120, dan status RAB).",
        keputusan: "Menetapkan portal sebagai pusat koordinasi panitia; tiap koordinator divisi memperbarui progres dan daftar kebutuhan melalui Spreadsheet Mode."
      },
      {
        id: "NOT-02",
        judul: "Template Notulensi Sidang Pleno I–IV MUBES 2026",
        tanggal: "Menunggu konfirmasi",
        waktu: "08.00–17.30 WIB",
        pimpinan: "Presidium Sidang Tetap",
        notulis: "Sekretaris & Sie Acara",
        agenda: "Pengesahan Tatib (Pleno I), Pembacaan & Pengesahan LPJ 9 Departemen (Pleno II), Sidang Komisi AD/ART (Pleno III), Rekomendasi & Ketetapan MUBES (Pleno IV).",
        pembahasan: "(Isi ringkasan pandangan umum, interupsi, dan hasil pembahasan komisi selama persidangan berlangsung).",
        keputusan: "(Catat nomor ketetapan MUBES dan pengesahan LPJ di sini saat hari-H)."
      }
    ],
    // Addendum Seksi 4: Template Onboarding Koordinator Divisi
    coordinatorOnboarding: [
      "1. Verifikasi nama dan mandat divisi sesuai struktur resmi.",
      "2. Masukkan/konfirmasi koordinator dan anggota divisi.",
      "3. Isi 3–5 program kerja atau prioritas persiapan MUBES.",
      "4. Tentukan output dan deliverables divisi.",
      "5. Tetapkan PIC dan deadline tiap tugas.",
      "6. Isi kebutuhan sumber daya dan estimasi anggaran.",
      "7. Catat risiko serta ketergantungan lintas divisi.",
      "8. Perbarui progres secara berkala melalui Divisi Saya atau Spreadsheet Mode."
    ],
    // Phase 4: Pasca-MUBES, Ketetapan & Knowledge Base (Simulasi / Template)
    decrees: [
      { id: "TAP-01", nomor: "01/MUBES/HIPMI-TUP/2026", judul: "Pengesahan Agenda & Tata Tertib Persidangan MUBES 2026", sidang: "Sidang Pleno I", status: "Draft Template", pic: "Presidium Sidang & Sekretaris", linkArsip: "" },
      { id: "TAP-02", nomor: "02/MUBES/HIPMI-TUP/2026", judul: "Pengesahan LPJ Kabinet Artha Jayana (9 Unit / Departemen)", sidang: "Sidang Pleno II", status: "Draft Template", pic: "Presidium Sidang & BPH", linkArsip: "" },
      { id: "TAP-03", nomor: "03/MUBES/HIPMI-TUP/2026", judul: "Penetapan Perubahan AD/ART, PPO & Rekomendasi Strategis", sidang: "Sidang Pleno III–IV", status: "Draft Template", pic: "Presidium & Ketua Komisi", linkArsip: "" }
    ],
    handoverNotes: [
      { id: "HND-01", bidang: "Tata Kelola Portal & Arsip Digital", ringkasan: "Seluruh data master 9 departemen, RAB, LPJ, dan ketetapan dapat diekspor dalam 1 paket JSON/CSV sebagai arsip serah terima.", pic: "Divisi TI & Sekretaris", status: "Siap Digunakan" },
      { id: "HND-02", bidang: "Keuangan & Pertanggungjawaban Kemahasiswaan", ringkasan: "Rekap selisih Rencana vs Realisasi RAB disiapkan untuk pelaporan LPJ dana Kemahasiswaan Telkom University Purwokerto.", pic: "Bendahara Panitia", status: "Menunggu Realisasi Hari-H" },
      { id: "HND-03", bidang: "Rekomendasi Operasional Kepanitiaan Berikutnya", ringkasan: "Gunakan template workspace divisi dan Spreadsheet Mode sejak H-30 agar seluruh kebutuhan dan tenggat tercatat sejak awal.", pic: "Ketua Pelaksana", status: "Siap Digunakan" }
    ],
    defaultSettings: {
      tanggalResmi: "Sabtu, 19 Desember 2026",
      waktuResmi: "08.00–17.30 WIB",
      lokasiResmi: "Ruang Kelas Connecting, Telkom University Purwokerto",
      periodeResmi: "2025/2026",
      targetPesertaResmi: "Seluruh Panitia & Pengurus Internal (Est. 51 Orang)",
      isConfirmed: true
    },
    sidangLive: {
      activeRundownId: 1,
      quorumCount: 42,
      timerSeconds: 600,
      timerDuration: 600,
      timerRunning: false,
      timerLabel: "Pembacaan LPJ Departemen (10 Menit)",
      timerStartedAt: null,
      bellMuted: false,
      runningNotice: "Sidang berlangsung di Ruang Kelas Connecting. Harap menjaga ketertiban forum dan menggunakan fitur interupsi sesuai Tata Tertib."
    },
    // Panduan & Arahan Persiapan Panitia Pelaksana (Fokus Pra-MUBES agar setiap divisi langsung tahu tugasnya)
    panitiaActionGuide: [
      {
        id: "pdd",
        kode: "PDD",
        nama: "PDD (Media Kreatif & Dokumentasi)",
        grupWa: "PDD MUBES HIPMI 2026",
        icon: "camera",
        koordinator: "M. Devfan Adefrid Sutopo / Defvan (104062500115)",
        anggota: ["Najla Azizah Daniel", "Zahra Primanda Shafira / Fira"],
        fokusUtama: "Menyiapkan seluruh kebutuhan desain visual, media publikasi, backdrop panggung, dan perlengkapan dokumentasi foto/video.",
        koordinasiLintas: "Minta tanggal & tema final dari Ketua Pelaksana atau Acara sebelum naik cetak; serahkan template slide ke Divisi TI saat gladi bersih 18 Des.",
        checklistPersiapan: [
          { id: "PDD 1", tugas: "Desain Backdrop Ruang Kelas Connecting ukuran 3x2 Meter (Cantumkan Sabtu, 19 Desember 2026)", target: "Desain 13 Des, Cetak 16 Des", estBiaya: "Rp 90.000 (RAB)", selesai: false },
          { id: "PDD 2", tugas: "Desain Poster Publikasi Internal, Feeds & Story Instagram MUBES", target: "12 Des 2026", estBiaya: "Rp 0", selesai: false },
          { id: "PDD 3", tugas: "Siapkan Template Slide LPJ seragam untuk 9 Departemen & slide transisi sidang", target: "13 Des 2026", estBiaya: "Rp 0", selesai: false },
          { id: "PDD 4", tugas: "Desain Signage Penunjuk Ruang Kelas Connecting, ID Card Panitia & Sertifikat Apresiasi", target: "15 Des 2026", estBiaya: "Rp 0", selesai: false },
          { id: "PDD 5", tugas: "Siapkan alat dokumentasi (kamera, lensa, tripod, SD card kosong, baterai cadangan) & daftar foto hari H", target: "18 Des 2026", estBiaya: "Rp 0", selesai: false }
        ]
      },
      {
        id: "konsumsi",
        kode: "KONSUMSI",
        nama: "Konsumsi & Hospitality",
        grupWa: "Konsumsi",
        icon: "utensils",
        koordinator: "Putri Rahma Wati (103112400138)",
        anggota: ["Syahda Nur Lathifah"],
        fokusUtama: "Mengurus survei vendor makanan, pencocokan jumlah pasti keseluruhan panitia dan pengurus internal, pengadaan makan siang, serta air minum di Kelas Connecting.",
        koordinasiLintas: "Konfirmasi angka pasti kepala internal (panitia dan pengurus) dengan Acara, Humas & Ketua Pelaksana; ajukan pencairan dana ke Bendahara; koordinasi area taruh makanan dengan Perkap.",
        checklistPersiapan: [
          { id: "KNS 1", tugas: "Kunci jumlah pasti porsi makan (keseluruhan isi panitia & pengurus internal; est. awal 51 kotak)", target: "13 Des 2026", estBiaya: "Konfirmasi RAB", selesai: false },
          { id: "KNS 2", tugas: "Survei & sampling minimal 2 sampai 3 vendor katering sekitar kampus (menu halal, harga est. Rp 10.000 per kotak)", target: "15 Des 2026", estBiaya: "Est. Rp 510.000", selesai: false },
          { id: "KNS 3", tugas: "Siapkan Air Mineral 2 Galon Refill & Air Botol Meja Presidium di Kelas Connecting", target: "18 Des 2026", estBiaya: "Rp 40.000 (RAB)", selesai: false },
          { id: "KNS 4", tugas: "Data pantangan atau alergi makanan panitia & konfirmasi jam pengantaran vendor (wajib tiba 1 jam sebelum ISHOMA)", target: "17 Des 2026", estBiaya: "Rp 0", selesai: false },
          { id: "KNS 5", tugas: "Siapkan area distribusi konsumsi di selasar Kelas Connecting, tisu, gelas, dan koordinasi trash bag dengan Perkap", target: "19 Des 2026", estBiaya: "Rp 0", selesai: false }
        ]
      },
      {
        id: "perkap",
        kode: "PERKAP",
        nama: "Perlengkapan & Logistik (Perkap)",
        grupWa: "PERKAP MUBES 2026",
        icon: "wrench",
        koordinator: "Hanif Fathur Rohman (104062400132)",
        anggota: ["Nayaka Shafwan Bagas Adi Prasetyo", "Muhammad Firdaus Ardiansyah"],
        fokusUtama: "Menyiapkan seluruh perlengkapan fisik Ruang Kelas Connecting, tata letak meja dan kursi sidang, palu sidang, kabel listrik, dan kebersihan setelah acara.",
        koordinasiLintas: "Serahkan daftar barang pinjaman kampus ke Humas untuk dimasukkan ke surat peminjaman Ruang Kelas Connecting; koordinasi backdrop dengan PDD dan tes proyektor mic dengan TI.",
        checklistPersiapan: [
          { id: "PRK 1", tugas: "List kebutuhan sarana Ruang Kelas Connecting & barang pinjaman (meja presidium, proyektor kelas, sound, tiang bendera)", target: "11 Des (kirim ke Humas)", estBiaya: "Rp 0", selesai: false },
          { id: "PRK 2", tugas: "Buat denah layout Ruang Kelas Connecting (posisi presidium, peserta internal, meja registrasi, area konsumsi)", target: "15 Des 2026", estBiaya: "Rp 0", selesai: false },
          { id: "PRK 3", tugas: "Siapkan Palu Sidang & alasnya, taplak meja, kabel roll terminal listrik cadangan, dan lakban pengaman kabel", target: "17 Des 2026", estBiaya: "Rp 0", selesai: false },
          { id: "PRK 4", tugas: "Siapkan baterai mic wireless cadangan, trash bag pilah, dan cek stop kontak & AC Ruang Kelas Connecting", target: "18 Des 2026", estBiaya: "Rp 50.000 (RAB)", selesai: false },
          { id: "PRK 5", tugas: "Pimpin loading perlengkapan, gladi bersih tata ruang 18 Des, dan operasi semut kebersihan kelas setelah acara", target: "18 & 19 Des 2026", estBiaya: "Rp 0", selesai: false }
        ]
      },
      {
        id: "acara",
        kode: "ACARA",
        nama: "Acara & Persidangan",
        grupWa: "ACARA MUBES 2026",
        icon: "calendar-check",
        koordinator: "Aulia Nurussyifa / Syifa (104062500045)",
        anggota: ["Finsa Annisa", "Almas Mustika Putri Ramadhani"],
        fokusUtama: "Menyusun rundown teknis detail tiap sesi untuk forum internal (tanpa sambutan atasan eksternal dan tanpa pemilihan umum), mengelola registrasi & kuorum, serta menyiapkan Tatib, Sidang Komisi, dan Ketetapan MUBES.",
        koordinasiLintas: "Berikan rundown final ke Konsumsi (jam ISHOMA), ke Humas (info jadwal internal ke seluruh panitia), dan ke PDD & TI (urutan audio & slide sidang); koordinasi arsip presensi & berita acara dengan Sekretaris.",
        checklistPersiapan: [
          { id: "ACR 1", tugas: "Finalisasi Rundown Teknis 19 Des 2026 (Pembukaan Internal, Pleno I Tatib, Pleno II LPJ, Pleno III Komisi, Pleno IV Ketetapan)", target: "14 Des 2026", estBiaya: "Rp 0", selesai: false },
          { id: "ACR 2", tugas: "Tunjuk & briefing MC, Dirigen (Indonesia Raya, Mars Tel U, Hymne & Mars HIPMI), Pembaca Doa, dan Timekeeper", target: "15 Des 2026", estBiaya: "Rp 0", selesai: false },
          { id: "ACR 3", tugas: "Siapkan Cue Card MC, Draf Tata Tertib Persidangan, dan bahan Sidang Komisi A, B, C bersama SC & PO", target: "16 Des 2026", estBiaya: "Rp 80.000 (Cetak Draf)", selesai: false },
          { id: "ACR 4", tugas: "Siapkan naskah Konsideran Ketetapan MUBES, Berita Acara, form presensi/kuorum internal, dan tunjuk Presidium Sidang Sementara", target: "17 Des 2026", estBiaya: "Rp 30.000 (Map & ATK)", selesai: false },
          { id: "ACR 5", tugas: "Pimpin Gladi Bersih 18 Des bersama seluruh pengisi acara, operator TI, dan Perkap di Kelas Connecting", target: "18 Des 2026", estBiaya: "Rp 0", selesai: false }
        ]
      },
      {
        id: "humas",
        kode: "HUMAS",
        nama: "Humas, Perizinan & Keamanan",
        grupWa: "HUMAS MUBES 2026",
        icon: "megaphone",
        koordinator: "Cindy Dwi Cahyaningsih (104062500012)",
        anggota: ["Nefiesta Fatmaidy Udiya / Nafiesta"],
        fokusUtama: "Mengurus surat peminjaman Ruang Kelas Connecting & sarana ke kampus, menyampaikan info internal ke keseluruhan panitia & pengurus (tidak mengundang atasan eksternal luar), serta menjaga keamanan & P3K.",
        koordinasiLintas: "Minta daftar alat pinjaman dari Perkap untuk surat Sarpras; pastikan pengumuman tanggal 19 Des 2026 & lokasi Kelas Connecting tersampaikan ke seluruh anggota internal.",
        checklistPersiapan: [
          { id: "HMS 1", tugas: "Ajukan Surat Peminjaman Ruang Kelas Connecting & Peralatan ke Kemahasiswaan atau Sarpras bersama Sekretaris", target: "10 s.d. 12 Des 2026", estBiaya: "Rp 0", selesai: false },
          { id: "HMS 2", tugas: "Distribusikan surat pengumuman jadwal resmi (Sabtu, 19 Des 2026 di Kelas Connecting) ke seluruh panitia & pengurus internal (tanpa tamu atasan eksternal)", target: "13 Des 2026", estBiaya: "Rp 0", selesai: false },
          { id: "HMS 3", tugas: "Konfirmasi ulang daftar kehadiran internal agar Konsumsi & Acara mendapat angka pasti kuorum & porsi makan", target: "16 Des 2026", estBiaya: "Rp 0", selesai: false },
          { id: "HMS 4", tugas: "Koordinasi izin penggunaan ruangan pada hari Sabtu (19 Des) dengan pihak gedung & keamanan kampus", target: "16 Des 2026", estBiaya: "Rp 0", selesai: false },
          { id: "HMS 5", tugas: "Siapkan kotak P3K (obat maag, minyak kayu putih, plester, P3K standar) & pengawasan akses pintu Kelas Connecting", target: "18 Des 2026", estBiaya: "Pos Operasional", selesai: false }
        ]
      },
      {
        id: "ti",
        kode: "TI & AV",
        nama: "Teknologi Informasi & Audio Visual",
        grupWa: "TI & Operator Sidang",
        icon: "monitor",
        koordinator: "Divisi TI HIPMI PT",
        anggota: [],
        fokusUtama: "Mengelola Portal MUBES, sistem presensi digital, operator layar proyektor atau display Kelas Connecting (slide LPJ & ketetapan), serta kelancaran audio dan jaringan.",
        koordinasiLintas: "Terima file slide dari PDD & 9 Departemen saat 18 Des; tes proyektor, HDMI, dan mic di Kelas Connecting bersama Perkap.",
        checklistPersiapan: [
          { id: "TI 1", tugas: "Kumpulkan & uji coba seluruh file presentasi LPJ, draf Tatib, dan slide ketetapan di laptop operator", target: "18 Des 2026", estBiaya: "Rp 0", selesai: false },
          { id: "TI 2", tugas: "Cek kestabilan proyektor layar Kelas Connecting, kabel HDMI, audio output, baterai laptop, dan WiFi", target: "18 Des 2026", estBiaya: "Rp 0", selesai: false }
        ]
      }
    ]
  },

  // Data Executive Control Center — Mode Ketua Pelaksana
  executiveSeedData: {
    execVersion: "2026-12-09-exec-v1",
    questionStatuses: ["BELUM DIBAHAS", "SUDAH DIBAHAS", "PERLU TINDAK LANJUT", "SELESAI"],
    decisionCategories: ["Operasional", "Administrasi", "Anggaran", "Persidangan", "Perlengkapan", "Komunikasi", "Teknis"],
    meetingTemplates: [
      {
        id: "sekre_bendum",
        kode: "SEKRE & BENDUM",
        nama: "Sekretaris & Bendahara",
        koordinator: "Salumita Ardiana & Nuriyatul Wafiroh (Afi)",
        questions: [
          "Apakah kelengkapan dokumen administrasi sudah lengkap?",
          "Apakah validasi proposal dan surat-surat resmi sudah selesai?",
          "Bagaimana status pengesahan RAB?",
          "Apakah seluruh bukti transaksi terdokumentasi?",
          "Apakah format notulensi dan berita acara sidang sudah siap?",
          "Bagaimana mekanisme rekap realisasi anggaran?"
        ]
      },
      {
        id: "acara",
        kode: "ACARA",
        nama: "A. Acara & Persidangan",
        koordinator: "Aulia Nurussyifa / Syifa",
        questions: [
          "Apakah rundown final sudah selesai?",
          "Apakah alur empat sidang pleno sudah jelas?",
          "Siapa MC, moderator, presidium, dan notulis?",
          "Apakah tata tertib sidang sudah siap?",
          "Apakah sembilan materi LPJ sudah dijadwalkan?",
          "Apakah draft AD/ART, PPO, dan ketetapan tersedia?",
          "Apakah skenario keterlambatan atau deadlock sudah disiapkan?"
        ]
      },
      {
        id: "humas",
        kode: "HUMAS",
        nama: "B. Humas",
        koordinator: "Cindy Dwi Cahyaningsih",
        questions: [
          "Apakah daftar peserta sudah lengkap?",
          "Berapa orang yang sudah mengonfirmasi kehadiran?",
          "Siapa yang belum memberikan konfirmasi?",
          "Apakah informasi waktu dan lokasi sudah disampaikan?",
          "Apakah komunikasi antarpanitia dan pengurus berjalan?"
        ]
      },
      {
        id: "pdd",
        kode: "PDD",
        nama: "C. PDD",
        koordinator: "M. Devfan Adefrid Sutopo",
        questions: [
          "Apakah desain kebutuhan acara sudah selesai?",
          "Apakah materi presentasi dan visual sidang tersedia?",
          "Siapa PIC dokumentasi?",
          "Apakah perangkat dokumentasi siap?",
          "Apakah penyimpanan dan backup file tersedia?"
        ]
      },
      {
        id: "perkap",
        kode: "PERKAP",
        nama: "D. Perlengkapan",
        koordinator: "Hanif Fathur Rohman",
        questions: [
          "Apakah peminjaman ruangan sudah dikonfirmasi?",
          "Apakah meja, kursi, dan layout ruangan sudah ditentukan?",
          "Apakah mic, speaker, kabel XLR, HDMI, terminal listrik, dan proyektor tersedia?",
          "Apakah perlengkapan cadangan tersedia?",
          "Apakah gladi teknis sudah dijadwalkan?"
        ]
      },
      {
        id: "konsumsi",
        kode: "KONSUMSI",
        nama: "E. Konsumsi",
        koordinator: "Putri Rahma Wati",
        questions: [
          "Berapa jumlah peserta dan panitia final?",
          "Apakah menu dan vendor sudah ditentukan?",
          "Berapa anggaran konsumsi?",
          "Kapan makanan dikirim?",
          "Siapa PIC distribusi?",
          "Apakah air minum dan konsumsi cadangan tersedia?"
        ]
      },
      {
        id: "ti",
        kode: "TI & AV",
        nama: "F. TI & AV",
        koordinator: "Divisi TI HIPMI PT",
        questions: [
          "Apakah website dan portal berfungsi?",
          "Apakah spreadsheet tersinkronisasi?",
          "Apakah layar sidang dan timer berfungsi?",
          "Apakah laptop, proyektor, audio, dan jaringan sudah diuji?",
          "Apakah backup offline tersedia?",
          "Siapa operator teknis saat hari H?"
        ]
      }
    ],
    meetings: [
      {
        id: "MTG-01",
        judul: "Rapat Koordinasi Persiapan MUBES HIPMI PT 2026",
        tanggal: "2026-12-09",
        waktu: "19.30 WIB",
        lokasi: "Online / Ruang Sekretariat",
        status: "Terjadwal",
        peserta: "Ketua Pelaksana, Sekretaris, Bendahara, Steering Committee, Seluruh Koordinator Divisi",
        koordinatorHadir: ["Syifa (Acara)", "Cindy (Humas)", "Devfan (PDD)", "Hanif (Perkap)", "Putri (Konsumsi)", "TI & AV"],
        activeAgendaIndex: 0,
        agendas: [
          {
            id: "AG-01",
            divisiId: "sekre_bendum",
            judul: "Sekretaris & Bendahara — Administrasi, Proposal & RAB",
            pic: "Salumita Ardiana & Nuriyatul Wafiroh (Afi)",
            status: "BELUM DIBAHAS",
            catatan: "",
            kendala: "",
            keputusan: "",
            tindakLanjutPic: "Salum & Afi",
            tindakLanjutDeadline: "2026-12-12",
            checklist: [
              { q: "Apakah kelengkapan dokumen administrasi sudah lengkap?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah validasi proposal dan surat-surat resmi sudah selesai?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Bagaimana status pengesahan RAB?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah seluruh bukti transaksi terdokumentasi?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah format notulensi dan berita acara sidang sudah siap?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Bagaimana mekanisme rekap realisasi anggaran?", status: "BELUM DIBAHAS", catatan: "" }
            ]
          },
          {
            id: "AG-02",
            divisiId: "acara",
            judul: "Divisi Acara & Persidangan — Rundown, Pleno I–IV & Tatib",
            pic: "Aulia Nurussyifa / Syifa",
            status: "BELUM DIBAHAS",
            catatan: "",
            kendala: "",
            keputusan: "",
            tindakLanjutPic: "Syifa",
            tindakLanjutDeadline: "2026-12-14",
            checklist: [
              { q: "Apakah rundown final sudah selesai?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah alur empat sidang pleno sudah jelas?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Siapa MC, moderator, presidium, dan notulis?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah tata tertib sidang sudah siap?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah sembilan materi LPJ sudah dijadwalkan?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah draft AD/ART, PPO, dan ketetapan tersedia?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah skenario keterlambatan atau deadlock sudah disiapkan?", status: "BELUM DIBAHAS", catatan: "" }
            ]
          },
          {
            id: "AG-03",
            divisiId: "humas",
            judul: "Divisi Humas — Konfirmasi Peserta & Info Internal",
            pic: "Cindy Dwi Cahyaningsih",
            status: "BELUM DIBAHAS",
            catatan: "",
            kendala: "",
            keputusan: "",
            tindakLanjutPic: "Cindy",
            tindakLanjutDeadline: "2026-12-13",
            checklist: [
              { q: "Apakah daftar peserta sudah lengkap?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Berapa orang yang sudah mengonfirmasi kehadiran?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Siapa yang belum memberikan konfirmasi?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah informasi waktu dan lokasi sudah disampaikan?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah komunikasi antarpanitia dan pengurus berjalan?", status: "BELUM DIBAHAS", catatan: "" }
            ]
          },
          {
            id: "AG-04",
            divisiId: "pdd",
            judul: "Divisi PDD — Desain, Materi Visual & Dokumentasi",
            pic: "M. Devfan Adefrid Sutopo",
            status: "BELUM DIBAHAS",
            catatan: "",
            kendala: "",
            keputusan: "",
            tindakLanjutPic: "Devfan",
            tindakLanjutDeadline: "2026-12-15",
            checklist: [
              { q: "Apakah desain kebutuhan acara sudah selesai?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah materi presentasi dan visual sidang tersedia?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Siapa PIC dokumentasi?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah perangkat dokumentasi siap?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah penyimpanan dan backup file tersedia?", status: "BELUM DIBAHAS", catatan: "" }
            ]
          },
          {
            id: "AG-05",
            divisiId: "perkap",
            judul: "Divisi Perlengkapan — Izin Ruang, Layout & Audio",
            pic: "Hanif Fathur Rohman",
            status: "BELUM DIBAHAS",
            catatan: "",
            kendala: "",
            keputusan: "",
            tindakLanjutPic: "Hanif",
            tindakLanjutDeadline: "2026-12-15",
            checklist: [
              { q: "Apakah peminjaman ruangan sudah dikonfirmasi?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah meja, kursi, dan layout ruangan sudah ditentukan?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah mic, speaker, kabel XLR, HDMI, terminal listrik, dan proyektor tersedia?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah perlengkapan cadangan tersedia?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah gladi teknis sudah dijadwalkan?", status: "BELUM DIBAHAS", catatan: "" }
            ]
          },
          {
            id: "AG-06",
            divisiId: "konsumsi",
            judul: "Divisi Konsumsi — Kuota Final, Vendor & Distribusi",
            pic: "Putri Rahma Wati",
            status: "BELUM DIBAHAS",
            catatan: "",
            kendala: "",
            keputusan: "",
            tindakLanjutPic: "Putri",
            tindakLanjutDeadline: "2026-12-15",
            checklist: [
              { q: "Berapa jumlah peserta dan panitia final?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah menu dan vendor sudah ditentukan?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Berapa anggaran konsumsi?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Kapan makanan dikirim?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Siapa PIC distribusi?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah air minum dan konsumsi cadangan tersedia?", status: "BELUM DIBAHAS", catatan: "" }
            ]
          },
          {
            id: "AG-07",
            divisiId: "ti",
            judul: "Divisi TI & AV — Portal, Layar Sidang & Backup Offline",
            pic: "Divisi TI HIPMI PT",
            status: "BELUM DIBAHAS",
            catatan: "",
            kendala: "",
            keputusan: "",
            tindakLanjutPic: "Divisi TI",
            tindakLanjutDeadline: "2026-12-18",
            checklist: [
              { q: "Apakah website dan portal berfungsi?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah spreadsheet tersinkronisasi?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah layar sidang dan timer berfungsi?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah laptop, proyektor, audio, dan jaringan sudah diuji?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Apakah backup offline tersedia?", status: "BELUM DIBAHAS", catatan: "" },
              { q: "Siapa operator teknis saat hari H?", status: "BELUM DIBAHAS", catatan: "" }
            ]
          }
        ]
      }
    ],
    decisions: [
      { id: "DEC-01", nomor: "KEP-001/MUBES/XII/2026", tanggal: "2026-12-08", kategori: "Operasional", topik: "Penetapan Jadwal, Lokasi & Sifat Acara", hasil: "MUBES dilaksanakan Sabtu, 19 Desember 2026 (08.00–17.30 WIB) di Ruang Kelas Connecting secara internal tanpa tamu eksternal.", pic: "Yossika Putra Erlangga", deadline: "2026-12-09", status: "Selesai", catatan: "Sudah diterapkan di seluruh halaman web." },
      { id: "DEC-02", nomor: "KEP-002/MUBES/XII/2026", tanggal: "2026-12-09", kategori: "Operasional", topik: "Finalisasi Susunan Kepanitiaan 5+1 Divisi", hasil: "Struktur panitia resmi ditetapkan dengan koordinator Acara (Syifa), Humas (Cindy), PDD (Devfan), Perlengkapan (Hanif), Konsumsi (Putri), dan TI & AV.", pic: "Yossika Putra Erlangga", deadline: "2026-12-09", status: "Selesai", catatan: "Sudah disinkronkan ke portal dan proposal." },
      { id: "DEC-03", nomor: "KEP-003/MUBES/XII/2026", tanggal: "2026-12-09", kategori: "Anggaran", topik: "Validasi Final RAB & Kuota Konsumsi", hasil: "Menunggu konfirmasi jumlah pasti peserta internal (estimasi 51 orang) untuk mengunci RAB konsumsi Rp 800.000.", pic: "Nuriyatul Wafiroh (Afi) & Putri", deadline: "2026-12-13", status: "Belum Dikerjakan", catatan: "Wajib dibahas di rapat koordinasi." }
    ],
    riskRegister: [
      { id: "RSK-01", risiko: "Sidang molor", kategori: "Persidangan", kemungkinan: 4, dampak: 4, pic: "Aulia Nurussyifa / Syifa", rencanaCadangan: "Terapkan timekeeper ketat per sesi LPJ (maks 10 menit) dan potong jeda non-esensial.", status: "Mitigasi Aktif" },
      { id: "RSK-02", risiko: "Deadlock persidangan", kategori: "Persidangan", kemungkinan: 3, dampak: 5, pic: "Steering Committee & Presidium", rencanaCadangan: "Skors sidang 5–10 menit untuk lobi informal antar fraksi yang dipimpin SC.", status: "Terpantau" },
      { id: "RSK-03", risiko: "Materi LPJ belum masuk", kategori: "Substansi", kemungkinan: 4, dampak: 4, pic: "Kepala Bidang & Sekretaris", rencanaCadangan: "Tagih H-4 via WhatsApp; wajib kumpul template ringkas 1 hari sebelum H-3.", status: "Mitigasi Aktif" },
      { id: "RSK-04", risiko: "Dokumen ketetapan belum siap", kategori: "Administrasi", kemungkinan: 3, dampak: 5, pic: "Salumita Ardiana & Acara", rencanaCadangan: "Siapkan draf konsideran dan template ketetapan H-3 agar tinggal isi klausul saat pleno.", status: "Terpantau" },
      { id: "RSK-05", risiko: "Proyektor atau listrik bermasalah", kategori: "Teknis", kemungkinan: 2, dampak: 5, pic: "Hanif Fathur Rohman & TI", rencanaCadangan: "Koordinasi Sarpras kampus untuk genset/teknisi dan siapkan kabel HDMI & terminal cadangan.", status: "Terpantau" },
      { id: "RSK-06", risiko: "Mic atau audio tidak berfungsi", kategori: "Teknis", kemungkinan: 3, dampak: 4, pic: "Hanif Fathur Rohman & TI", rencanaCadangan: "Sediakan baterai AA/AAA cadangan, mic kabel cadangan, dan speaker portabel.", status: "Terpantau" },
      { id: "RSK-07", risiko: "Peserta tidak memenuhi kuorum", kategori: "Persidangan", kemungkinan: 3, dampak: 5, pic: "Cindy Dwi Cahyaningsih & Acara", rencanaCadangan: "Broadcast pengingat H-2 & H-1 pagi; terapkan mekanisme skors kuorum sesuai AD/ART/Tatib.", status: "Mitigasi Aktif" },
      { id: "RSK-08", risiko: "Konsumsi terlambat", kategori: "Logistik", kemungkinan: 3, dampak: 3, pic: "Putri Rahma Wati", rencanaCadangan: "Kunci jam pengantaran vendor 1 jam sebelum ISHOMA (11.00 WIB) dan siapkan kontak cadangan.", status: "Terpantau" },
      { id: "RSK-09", risiko: "Perlengkapan tidak tersedia", kategori: "Logistik", kemungkinan: 2, dampak: 4, pic: "Hanif Fathur Rohman", rencanaCadangan: "Checklist peminjaman sarpras diselesaikan H-5 dan cek ulang fisik saat gladi bersih H-1.", status: "Terpantau" },
      { id: "RSK-10", risiko: "Kehilangan dokumen", kategori: "Administrasi", kemungkinan: 2, dampak: 5, pic: "Salumita Ardiana", rencanaCadangan: "Simpan ganda fisik dalam map arsiparis + backup digital JSON/PDF di cloud & flashdisk.", status: "Terpantau" },
      { id: "RSK-11", risiko: "Kendala jaringan dan website", kategori: "Teknis", kemungkinan: 3, dampak: 3, pic: "Divisi TI HIPMI PT", rencanaCadangan: "Portal mendukung mode lokal/offline browser; siapkan hotspot cadangan dan file slide lokal.", status: "Terpantau" }
    ],
    reminders: [
      { id: "REM-10", label: "H-10", targetDate: "2026-12-09", nama: "Validasi progres seluruh divisi dan data peserta", pic: "Ketua Pelaksana & Humas", status: "Berjalan", tindakanBerikutnya: "Pimpin rapat sinkronisasi & kunci daftar peserta internal.", catatan: "" },
      { id: "REM-07", label: "H-7", targetDate: "2026-12-12", nama: "Finalisasi rundown, perlengkapan, dan anggaran", pic: "Acara, Perkap & Bendahara", status: "Belum dimulai", tindakanBerikutnya: "Pastikan rundown 4 pleno, daftar alat sarpras, dan draf RAB disetujui.", catatan: "" },
      { id: "REM-05", label: "H-5", targetDate: "2026-12-14", nama: "Konfirmasi vendor, konsumsi, dan peminjaman ruang", pic: "Konsumsi, Humas & Perkap", status: "Belum dimulai", tindakanBerikutnya: "Kunci vendor katering & terima surat izin Ruang Kelas Connecting.", catatan: "" },
      { id: "REM-03", label: "H-3", targetDate: "2026-12-16", nama: "Finalisasi LPJ, materi sidang, dan dokumen ketetapan", pic: "Sekretaris, Acara & 9 Kadep", status: "Belum dimulai", tindakanBerikutnya: "Kumpulkan seluruh file LPJ & draf konsideran ke operator TI.", catatan: "" },
      { id: "REM-02", label: "H-2", targetDate: "2026-12-17", nama: "Gladi bersih dan simulasi teknis", pic: "Acara, Perkap, PDD & TI", status: "Belum dimulai", tindakanBerikutnya: "Uji proyektor, mic, layar sidang, dan simulasi alur pleno.", catatan: "" },
      { id: "REM-01", label: "H-1", targetDate: "2026-12-18", nama: "Pengecekan seluruh kebutuhan dan briefing panitia", pic: "Ketua Pelaksana & Seluruh Koor", status: "Belum dimulai", tindakanBerikutnya: "Pastikan backdrop terpasang, logistik masuk ruang, dan briefing final.", catatan: "" },
      { id: "REM-00", label: "H-0", targetDate: "2026-12-19", nama: "Operasional hari pelaksanaan MUBES 2026", pic: "Seluruh Panitia & Presidium", status: "Belum dimulai", tindakanBerikutnya: "Buka registrasi 08.00 WIB di Ruang Kelas Connecting & kontrol via D-Day Center.", catatan: "" }
    ],
    dDayControls: [
      { id: "DD-01", bagian: "1. Registrasi dan presensi", pic: "Cindy & Syifa", status: "Belum Dimulai", catatan: "Siapkan daftar hadir & pantau kuorum pembukaan.", updatedAt: "-" },
      { id: "DD-02", bagian: "2. Kesiapan ruangan", pic: "Hanif Fathur Rohman", status: "Belum Dimulai", catatan: "Ruang Kelas Connecting, layout meja presidium, AC & kebersihan.", updatedAt: "-" },
      { id: "DD-03", bagian: "3. Kesiapan peralatan", pic: "Hanif & Divisi TI", status: "Belum Dimulai", catatan: "Mic, speaker, proyektor, kabel HDMI, terminal listrik & palu sidang.", updatedAt: "-" },
      { id: "DD-04", bagian: "4. Monitoring rundown live", pic: "Aulia Nurussyifa / Syifa", status: "Belum Dimulai", catatan: "Terintegrasi dengan sesi aktif pada Layar Sidang (sidang.html).", updatedAt: "-" },
      { id: "DD-05", bagian: "5. Monitoring empat sidang pleno", pic: "Acara & Presidium", status: "Belum Dimulai", catatan: "Pleno I (Tatib), Pleno II (LPJ), Pleno III (Komisi), Pleno IV (Ketetapan).", updatedAt: "-" },
      { id: "DD-06", bagian: "6. Monitoring LPJ sembilan departemen", pic: "Ketua Pelaksana & Kabid", status: "Belum Dimulai", catatan: "Pantau progres presentasi & pengesahan 9 unit resmi.", updatedAt: "-" },
      { id: "DD-07", bagian: "7. Monitoring konsumsi", pic: "Putri Rahma Wati", status: "Belum Dimulai", catatan: "Kedatangan katering jam 11.00 WIB, distribusi ISHOMA & air minum.", updatedAt: "-" },
      { id: "DD-08", bagian: "8. Monitoring dokumentasi", pic: "M. Devfan Adefrid Sutopo", status: "Belum Dimulai", catatan: "Foto pembukaan, sesi sidang, serah terima dokumen & backup file.", updatedAt: "-" },
      { id: "DD-09", bagian: "9. Isu dan keputusan mendadak", pic: "Yossika Putra Erlangga", status: "Belum Dimulai", catatan: "Catat kendala lapangan dan eskalasi keputusan cepat.", updatedAt: "-" },
      { id: "DD-10", bagian: "10. Penutupan dan pengarsipan", pic: "Salumita Ardiana", status: "Belum Dimulai", catatan: "Penandatanganan berita acara, ketetapan MUBES & serah terima ruang.", updatedAt: "-" }
    ],
    dataValidations: [
      { id: "DV-01", item: "Tema proposal vs Tema halaman utama", detailDokumen: "Proposal mencantumkan 'Navigating Synergy: Melahirkan Pemimpin Pengusaha Muda yang Adaptif, Akuntabel, dan Berkelanjutan', sedangkan halaman utama mencantumkan 'Estafet Wirausaha Muda Berintegritas'.", status: "PERLU KONFIRMASI", pihakBerwenang: "Ketua Pelaksana & Steering Committee", catatan: "Putuskan apakah tema utama tunggal atau sub-tema resmi keduanya." },
      { id: "DV-02", item: "Istilah Medkraf pada proposal vs PDD pada website", detailDokumen: "Proposal & struktur kabinet memakai istilah Medkraf (Media Kreatif), sedangkan portal panitia memakai PDD (Media Kreatif & Dokumentasi).", status: "SESUAI", pihakBerwenang: "Ketua Pelaksana & Koor PDD", catatan: "Keduanya merujuk tim yang sama (Devfan, Najla, Zahra); sudah ditandai sebagai 'PDD / Medkraf'." },
      { id: "DV-03", item: "Fungsi keamanan dan medis dalam mitigasi proposal", detailDokumen: "Mitigasi proposal mencantumkan pengawasan akses pintu, P3K, obat maag, dan APAR; penugasan operasionalnya dibagi antara Humas (P3K/akses) dan Perkap (kelistrikan/ruang).", status: "PERLU KONFIRMASI", pihakBerwenang: "Koor Humas (Cindy) & Koor Perkap (Hanif)", catatan: "Pastikan PIC kotak P3K dan pengawasan pintu masuk ruang kelas." },
      { id: "DV-04", item: "RAB Rp 800.000 berstatus rancangan awal", detailDokumen: "Anggaran Rp 800.000 (makan siang 51 orang + kesekretariatan + banner + operasional) masih berstatus rancangan awal menunggu pengesahan final.", status: "PERLU KONFIRMASI", pihakBerwenang: "Bendahara Panitia (Afi) & Kemahasiswaan", catatan: "Jangan dikunci sebelum konfirmasi akhir Kemahasiswaan & kuota peserta." },
      { id: "DV-05", item: "Status LPJ sembilan departemen", detailDokumen: "Progres LPJ 9 departemen di portal saat ini masih berupa draf/simulasi awal dan belum seluruhnya final.", status: "PERLU KONFIRMASI", pihakBerwenang: "Kepala Bidang & 9 Kepala Departemen", catatan: "Target pengumpulan draf final H-3 (16 Des 2026)." },
      { id: "DV-06", item: "Estimasi peserta 51 orang", detailDokumen: "Target peserta internal tercantum estimasi 51 orang (panitia & pengurus internal tanpa tamu eksternal).", status: "PERLU KONFIRMASI", pihakBerwenang: "Koor Humas (Cindy) & Sekretaris (Salum)", catatan: "Cocokkan jumlah pasti untuk kuorum sidang dan pemesanan kotak makan siang." }
    ],
    postEvent: {
      evaluasiPelaksanaan: "",
      rekapPresensi: "Target: 51 Orang Internal (Belum diisi hari-H)",
      laporanKetua: "",
      rekomendasiBerikutnya: ""
    }
  }
};

// Shared Store Helper agar Public Website, Portal, dan Presentation Mode memakai sumber data tunggal
const MUBES_SHARED = {
  STORAGE_KEY: "mubes_hipmi_portal_state_v2",
  loadStoredState() {
    if (typeof window === "undefined" || !window.localStorage) return null;
    try {
      const raw = window.localStorage.getItem(this.STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  },
  getSettings() {
    const stored = this.loadStoredState();
    return (stored && stored.settings) ? stored.settings : MUBES_DATA.portalSeedData.defaultSettings;
  },
  getMetrics() {
    const stored = this.loadStoredState();
    const tasks = (stored && Array.isArray(stored.tasks)) ? stored.tasks : MUBES_DATA.portalSeedData.tasks;
    const lpjStatus = (stored && Array.isArray(stored.lpjStatus)) ? stored.lpjStatus : MUBES_DATA.portalSeedData.lpjStatus;
    const rabItems = (stored && Array.isArray(stored.rabItems)) ? stored.rabItems : null;
    const totalTasks = tasks.length;
    const avgProgress = totalTasks ? Math.round(tasks.reduce((s, t) => s + Number(t.progress || 0), 0) / totalTasks) : 0;
    let totalRab = MUBES_DATA.rab.total;
    if (rabItems) {
      totalRab = rabItems.reduce((s, r) => s + (Number(r.volume || 0) * Number(r.hargaSatuan || 0)), 0);
    }
    return {
      isLiveLocal: Boolean(stored),
      totalTasks,
      avgProgress,
      totalRab,
      lpjStatus,
      tasks
    };
  }
};

// Pastikan dapat diakses baik di browser maupun di Node.js
if (typeof window !== 'undefined') {
  window.MUBES_DATA = MUBES_DATA;
  window.MUBES_SHARED = MUBES_SHARED;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MUBES_DATA;
}
