// =========================================================================
// 1. SERVER & API ENDPOINT CONFIGURATION
// =========================================================================
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyziWbPsg2M8PfYW-TPqBkcScs5DK4VrU4vFhBaUgpsH_jmqfetgt5FBwGXYGbrwQPo/exec"; // Ganti "xx" dengan URL Web App Google Apps Script Anda
const GOOGLE_SHEET_WEB_APP_URL = SCRIPT_URL;

window.COACH_PASSWORD_HASH = window.COACH_PASSWORD_HASH || "90da9876474dc0f3783baa0d3bc79fcfbb660dee7bdbfdfac193a07e813a2d33";

// =========================================================================
// 2. STRUKTUR NAVIGASI SIDEBAR (PELATIH & ATLET)
// =========================================================================
window.menus = window.menus || {
    Pelatih: [
        { id: 'menu-1', name: 'Data Atlet & PIN', icon: 'fa-user-group' },
        { id: 'menu-2', name: 'Absensi & Kehadiran', icon: 'fa-clipboard-user' },
        { id: 'menu-3', name: 'Tes Kondisi Fisik & Teknik', icon: 'fa-heart-pulse' },
        { id: 'menu-4', name: 'Periodisasi Latihan', icon: 'fa-calendar-days' },
        { id: 'menu-5', name: 'Program Latihan', icon: 'fa-dumbbell' },
        { id: 'menu-6', name: 'Analisis Match Live', icon: 'fa-chart-line' },
        { id: 'menu-7', name: 'Jogging & MAS', icon: 'fa-person-running' },
        { id: 'menu-8', name: 'Validasi Laporan', icon: 'fa-file-circle-check', badgeKey: 'validasi' },
        { id: 'menu-9', name: 'ACWR & RPE', icon: 'fa-gauge-high', badgeKey: 'acwr' },
        { id: 'menu-10', name: 'Preskripsi & Log Gym', icon: 'fa-dumbbell' },
        { id: 'menu-11', name: 'Anatomi Otot Manusia', icon: 'fa-child' }
    ],
    Atlet: [
        { id: 'menu-atlet-1', name: 'Dashboard Personal', icon: 'fa-gauge' },
        { id: 'menu-atlet-2', name: 'Hasil Tes Fisik', icon: 'fa-square-poll-vertical' },
        { id: 'menu-atlet-3', name: 'Riwayat Absensi', icon: 'fa-clock-rotate-left' },
        { id: 'menu-atlet-4', name: 'Laporan Jogging', icon: 'fa-route' },
        { id: 'menu-atlet-5', name: 'Input RPE & HR', icon: 'fa-heart-circle-bolt' },
        { id: 'menu-atlet-6', name: 'Program Latihan & Gym', icon: 'fa-dumbbell' }
    ]
};

// =========================================================================
// 3. PARAMETER & NORMA TES FISIK / TEKNIK FLOORBALL
// =========================================================================
window.listFieldTes = window.listFieldTes || [
    { key: 'vsit', label: '1. V-SIT REACH (CM)', shortLabel: 'V-Sit', satuan: 'cm' },
    { key: 'vjump', label: '2. VERTICAL JUMP (CM)', shortLabel: 'V-Jump', satuan: 'cm' },
    { key: 'plyo_push', label: '3. PLIOMETRIK PUSH UP', shortLabel: 'Plyo Push', satuan: 'rep' },
    { key: 'push_up', label: '4. PUSH UP (1 MNT)', shortLabel: 'Push Up', satuan: 'rep' },
    { key: 'squat', label: '5. SQUAT (1 MNT)', shortLabel: 'Squat', satuan: 'rep' },
    { key: 'plank', label: '6. PLANK HOLD', shortLabel: 'Plank', satuan: 'detik' },
    { key: 'sprint20', label: '7. SPRINT 20M', shortLabel: 'Sprint 20m', satuan: 'detik' },
    { key: 'ttest', label: '8. T-TEST AGILITY', shortLabel: 'T-Test', satuan: 'detik' },
    { key: 'rsa6x20', label: '9. RSA (6X20M)', shortLabel: 'RSA 6x20m', satuan: 'detik' },
    { key: 'yoyo', label: '10. VO2MAX (YO-YO IR1)', shortLabel: 'VO2Max', satuan: 'ml/kg/m' },
    { key: 'kneeling', label: '11. KNEELING JUMP', shortLabel: 'Kneeling', satuan: 'cm' },
    { key: 'shuffle', label: '12. LATERAL SHUFFLE 30S', shortLabel: 'Shuffle', satuan: 'rep' },
    { key: 'boxdrill', label: '13. BOX DRILL 3X3M', shortLabel: 'Box Drill', satuan: 'detik' },
    { key: 'creade_rsa', label: '14. CREADE RSA 6X4M', shortLabel: 'Creade RSA', satuan: 'detik' }
];

window.daftarTesFloorball = window.daftarTesFloorball || {
    fisik: [
        {
            key: 'yoyo_ir1',
            nama: 'Yo-Yo IR1 (Estimasi VO2Max)',
            kategori: 'Daya Tahan Aerobik Intermiten',
            satuan: 'ml/kg/mnt',
            referensi: 'Bangsbo et al. (2008) & Swedish Elite Floorball Study',
            norma: { L: { istimewa: 58.0, baik: 52.0, sedang: 45.0 }, P: { istimewa: 50.0, baik: 44.0, sedang: 38.0 } },
            lowerIsBetter: false
        },
        {
            key: 'sprint_20m',
            nama: 'Sprint Akselerasi 20m',
            kategori: 'Kecepatan & Langkah Awal',
            satuan: 'detik',
            referensi: 'Journal of Human Sport & Exercise (2025) & Lum et al.',
            norma: { L: { istimewa: 3.05, baik: 3.20, sedang: 3.35 }, P: { istimewa: 3.30, baik: 3.50, sedang: 3.65 } },
            lowerIsBetter: true
        },
        {
            key: 't_test',
            nama: 'T-Test Agility',
            kategori: 'Kelincahan & COD Lateral',
            satuan: 'detik',
            referensi: 'Pauole et al. (2000) & AIS Team Sports Standards',
            norma: { L: { istimewa: 9.90, baik: 10.60, sedang: 11.50 }, P: { istimewa: 10.80, baik: 11.60, sedang: 12.50 } },
            lowerIsBetter: true
        },
        {
            key: 'standing_broad_jump',
            nama: 'Standing Broad Jump',
            kategori: 'Daya Ledak Tungkai (Horizontal Power)',
            satuan: 'cm',
            referensi: 'Tudor Bompa (Periodization) & Kinanthropology Floorball',
            norma: { L: { istimewa: 240, baik: 215, sedang: 190 }, P: { istimewa: 205, baik: 180, sedang: 160 } },
            lowerIsBetter: false
        },
        {
            key: 'plank_core',
            nama: 'Plank Endurance Test',
            kategori: 'Ketahanan Core Postur Rendah',
            satuan: 'detik',
            referensi: 'McGill Core Protocol & PMC Athletic Performance',
            norma: { L: { istimewa: 180, baik: 120, sedang: 75 }, P: { istimewa: 150, baik: 90, sedang: 60 } },
            lowerIsBetter: false
        }
    ],
    teknik: [
        {
            key: 'slalom_dribble',
            nama: 'Slalom Dribble Agility (15m)',
            kategori: 'Ball Mastery & Stickhandling',
            satuan: 'detik',
            referensi: 'IFF Coaching Skill Standard Protocol',
            norma: { L: { istimewa: 11.80, baik: 13.10, sedang: 14.50 }, P: { istimewa: 13.00, baik: 14.50, sedang: 16.00 } },
            lowerIsBetter: true
        },
        {
            key: 'shooting_accuracy',
            nama: 'Target Shooting Accuracy (4 Corners)',
            kategori: 'Presisi Tembakan Gawang',
            satuan: 'gol/10',
            referensi: 'IFF Official Target Protocol (10 Tembakan Target Sudut)',
            norma: { L: { istimewa: 8, baik: 6, sedang: 3 }, P: { istimewa: 7, baik: 5, sedang: 2 } },
            lowerIsBetter: false
        },
        {
            key: 'wall_pass_30s',
            nama: 'Rapid Wall-Pass Rebound (30 dtk)',
            kategori: 'Passing & First-Touch Soft Hands',
            satuan: 'operan',
            referensi: 'Floorball Technical Battery Assessment',
            norma: { L: { istimewa: 30, baik: 24, sedang: 18 }, P: { istimewa: 26, baik: 20, sedang: 15 } },
            lowerIsBetter: false
        },
        {
            key: 'gk_shuttle_slide',
            nama: 'GK Knee Lateral Slide (30 dtk)',
            kategori: 'Kelincahan & Refleks Kiper (GK Khusus)',
            satuan: 'sentuhan',
            referensi: 'Floorball Goalie Specific Benchmark',
            norma: { L: { istimewa: 25, baik: 20, sedang: 16 }, P: { istimewa: 22, baik: 18, sedang: 14 } },
            lowerIsBetter: false
        }
    ]
};

// =========================================================================
// 4. TEMPLATE PROGRAM LATIHAN HARIAN (PERIODISASI BOMPA)
// =========================================================================
window.menuLatihanHarian = window.menuLatihanHarian || {
    AA: [
        {
            hari: 'Senin',
            sesi: 'Fisik: Adaptasi Anatomi & Kapasitas Otot',
            durasi: '90 mnt',
            rpeTarget: 6,
            warmUp: 'Pemanasan tepi lapangan (10 mnt): Dynamic mobility panggul & ankle flow. Masuk lapangan (5 mnt): Jogging shuttle & akselerasi pendek.',
            inti: `• SQUAT: Goblet Squat — Beban 50% 1RM | 3 Set × 12 Reps | Rest 60 dtk
- PUSH & PULL: Push-Up tempo lambat & Dumbbell Row — Beban Sedang | 3 Set × 12 Reps | Rest 60 dtk
- LUNGES: Dumbbell Walking Lunges — Ringan | 3 Set × 10 Reps/kaki | Rest 60 dtk
- CORE POSTURAL: Plank Hold & Deadbug — Bodyweight | 3 Set × 45 dtk | Rest 30 dtk
- KARDIO AEROBIK: Continuous aerobic running Zona 2 (HR 130–140 BPM) — Kapasitas Paru | 1 Sesi × 25 mnt`,
            coolDown: 'Jalan santai (4 mnt), deep static stretching tungkai & punggung (6 mnt).'
        },
        {
            hari: 'Selasa',
            sesi: 'Teknik: Stance, Passing & Games Terpisah',
            durasi: '60 mnt',
            rpeTarget: 5,
            warmUp: 'Pemanasan sebelum jam lapangan (10 mnt): Rotasi pergelangan tangan, lengan & ladder drill tepi lapangan.',
            inti: `• DRILL TEKNIK: Dribble angka 8 & Passing forehand/backhand 7m — Akurasi Sentuhan | 10 mnt
- GAMES COWOK (PUTRA): Matchplay simulasi formasi 2-1-2 (Putri observasi/stretching aktif) — Game Putra | 25 mnt (2 Babak × 11 mnt, Rest 3 mnt)
- GAMES CEWEK (PUTRI): Matchplay simulasi formasi 2-1-2 (Putra observasi/stretching aktif) — Game Putri | 25 mnt (2 Babak × 11 mnt, Rest 3 mnt)`,
            coolDown: 'Peregangan statis otot lengan bawah, panggul, dan evaluasi tim di tepi lapangan (10 mnt).'
        },
        {
            hari: 'Rabu',
            sesi: 'Fisik: Aerobic Continuous & Penguatan Sendi',
            durasi: '90 mnt',
            rpeTarget: 6,
            warmUp: 'Pemanasan tepi lapangan (10 mnt): Lari santai & mobility squat flow. Masuk lapangan (5 mnt): Skipping tali ritmik.',
            inti: `• KARDIO UTAMA: Continuous running Zona 2 (HR 125–140 BPM) — Volume Aerobik | 1 Sesi × 35 mnt
- STRIDES: Akselerasi lari bertahap 60m (intensitas 70%) — Ketahanan Sprint | 5 Set × 1 Rep | Rest 60 dtk
- POSTERIOR STRENGTH: Romanian Deadlift (RDL) — Beban 50% 1RM | 3 Set × 10 Reps | Rest 60 dtk
- FOREARM STABILITY: Wrist Roller & Forearm Curl — 5–10 kg | 3 Set × 15 Reps | Rest 45 dtk`,
            coolDown: 'Jalan santai (4 mnt), foam rolling paha dan betis (6 mnt).'
        },
        {
            hari: 'Kamis',
            sesi: 'Teknik: Slalom, Wrist Shot & Games Terpisah',
            durasi: '60 mnt',
            rpeTarget: 6,
            warmUp: 'Pemanasan sebelum jam lapangan (10 mnt): Dynamic leg swings, ankle mobility & handling bola santai.',
            inti: `• DRILL TEKNIK: Slalom cone kecepatan sedang & Wrist shot area slot — Ball Mastery & Finishing | 10 mnt
- GAMES COWOK (PUTRA): Scrimmage taktik transisi serangan balik cepat (Putri recovery aktif) — Game Putra | 25 mnt (2 Babak × 11 mnt, Rest 3 mnt)
- GAMES CEWEK (PUTRI): Scrimmage taktik transisi serangan balik cepat (Putra recovery aktif) — Game Putri | 25 mnt (2 Babak × 11 mnt, Rest 3 mnt)`,
            coolDown: 'Peregangan statis punggung bawah, bahu, dan panggul di tepi lapangan (10 mnt).'
        },
        {
            hari: 'Jumat',
            sesi: 'Fisik: Sirkuit Kekuatan & Daya Tahan Inti',
            durasi: '90 mnt',
            rpeTarget: 6,
            warmUp: 'Pemanasan tepi lapangan (10 mnt): Dynamic lunges, butt kicks & aktivasi deadbug. Masuk lapangan (5 mnt): Jogging shuttle bertahap.',
            inti: `• KEKUATAN SIRKUIT: Barbell Box Step-Up — Beban Ringan-Sedang | 3 Set × 10 Reps/kaki | Rest 60 dtk
- UPPER STABILITY: Dumbbell Single-Arm Row & Lat Pulldown — 55% 1RM | 3 Set × 10 Reps | Rest 60 dtk
- CORE ROTATIONAL: Russian Twist beban & Side Plank — 5 kg Plate | 3 Set × 20 Reps | Rest 45 dtk
- KONDISI AKHIR: Interval shuttle run 10m-20m-30m bolak-balik — Daya Tahan Laktat | 5 Set | Rest 90 dtk`,
            coolDown: 'Peregangan statis seluruh tubuh (6 mnt), evaluasi fisik mingguan (4 mnt).'
        },
        {
            hari: 'Sabtu',
            sesi: 'Teknik: Pola Formasi 2-2-1 & Games Evaluasi',
            durasi: '60 mnt',
            rpeTarget: 7,
            warmUp: 'Pemanasan sebelum jam lapangan (10 mnt): Mobilisasi panggul, pergelangan tangan & passing berpasangan.',
            inti: `• DRILL TEKNIK: Sirkulasi formasi 2-2-1 & Sweeper shot umpan silang — Drill Formasi | 10 mnt
- GAMES COWOK (PUTRA): Simulasi pertandingan resmi shift line 45 detik (Putri pencatatan statistik) — Game Putra | 25 mnt (2 Babak × 11 mnt, Rest 3 mnt)
- GAMES CEWEK (PUTRI): Simulasi pertandingan resmi shift line 45 detik (Putra pencatatan statistik) — Game Putri | 25 mnt (2 Babak × 11 mnt, Rest 3 mnt)`,
            coolDown: 'Jogging pelan (4 mnt), peregangan statis berpasangan (6 mnt).'
        },
        {
            hari: 'Minggu',
            sesi: 'Istirahat Total (Rest Day)',
            durasi: '0 mnt',
            rpeTarget: 1,
            warmUp: '-',
            inti: 'Istirahat total / pemulihan cadangan glikogen dan regenerasi jaringan saraf.',
            coolDown: '-'
        }
    ],
    MxS: [
        {
            hari: 'Senin',
            sesi: 'Fisik: Maximum Strength (MxS Lower) & Pliometrik',
            durasi: '90 mnt',
            rpeTarget: 8,
            warmUp: 'Pemanasan tepi lapangan (10 mnt): Mobility squat & glute band walk. Masuk lapangan (5 mnt): Pogo jump reaktif & akselerasi pendek.',
            inti: `• PRIMARY LIFT: Barbell Back Squat — Beban 80–85% 1RM | 4 Set × 5 Reps | Rest 120 dtk
- EXPLOSIVE DRIVE: Trap Bar Deadlift — Beban 80% 1RM | 4 Set × 5 Reps | Rest 120 dtk
- UNILATERAL: Dumbbell Bulgarian Split Squat — Beban Sedang | 3 Set × 6 Reps/kaki | Rest 90 dtk
- PLIOMETRIK TUNGKAI: Box Jump pendaratan stabil — Box 50-60 cm | 3 Set × 5 Reps | Rest 90 dtk
- CORE STABILITY: Cable Pallof Press Hold — Beban Sedang | 3 Set × 8 Reps/sisi (Hold 2 dtk) | Rest 60 dtk`,
            coolDown: 'Foam rolling paha dan gluteus (6 mnt), stretching hamstring statis (4 mnt).'
        },
        {
            hari: 'Selasa',
            sesi: 'Teknik: Slalom Speed, Drag Shot & Games Terpisah',
            durasi: '60 mnt',
            rpeTarget: 8,
            warmUp: 'Pemanasan sebelum jam lapangan (10 mnt): Footwork kelincahan & koordinasi stickhandling.',
            inti: `• DRILL TEKNIK: Dribble slalom 6 cone akselerasi penuh & Drag shot lari — Power Finishing | 10 mnt
- GAMES COWOK (PUTRA): Scrimmage breakout serangan balik 3v2 (Putri analisis taktik) — Matchplay Intensif Putra | 25 mnt (2 Babak × 11 mnt, Rest 3 mnt)
- GAMES CEWEK (PUTRI): Scrimmage breakout serangan balik 3v2 (Putra analisis taktik) — Matchplay Intensif Putri | 25 mnt (2 Babak × 11 mnt, Rest 3 mnt)`,
            coolDown: 'Peregangan sendi bahu, forearm, pinggul, dan selangkangan di tepi lapangan (10 mnt).'
        },
        {
            hari: 'Rabu',
            sesi: 'Fisik: Maximum Strength (Upper) & Interval MAS',
            durasi: '90 mnt',
            rpeTarget: 8,
            warmUp: 'Pemanasan tepi lapangan (10 mnt): Rotator cuff band & shoulder mobility. Masuk lapangan (5 mnt): Jogging akselerasi bertahap.',
            inti: `• PUSH STRENGTH: Barbell Bench Press — Beban 80% 1RM | 4 Set × 6 Reps | Rest 90 dtk
- PULL STRENGTH: Weighted Pull-Up / Lat Pulldown — 75–80% 1RM | 4 Set × 6 Reps | Rest 90 dtk
- ROTASI TEMBAKAN: Landmine Rotational Press Eksplosif — Barbell 15–20 kg | 3 Set × 6 Reps/sisi | Rest 60 dtk
- CONDITIONING MAS: Lari Interval 15 dtk Sprint (100% MAS) / 15 dtk Jalan — Kapasitas Paru | 2 Set × 10 Reps | Rest 3 mnt antar-set`,
            coolDown: 'Jalan santai (4 mnt), peregangan statis dada, bahu, betis (6 mnt).'
        },
        {
            hari: 'Kamis',
            sesi: 'Teknik: One-Timer Slap Shot & Games Taktis',
            durasi: '60 mnt',
            rpeTarget: 8,
            warmUp: 'Pemanasan sebelum jam lapangan (10 mnt): Dynamic groin stretch, wrist & ankle mobility.',
            inti: `• DRILL TEKNIK: One-timer slap shot umpan silang & Rebound slot area — Finishing Cepat | 10 mnt
- GAMES COWOK (PUTRA): Skema forechecking agresif 1-2-2 (Putri peregangan aktif) — Taktik Game Putra | 25 mnt (2 Babak × 11 mnt, Rest 3 mnt)
- GAMES CEWEK (PUTRI): Skema forechecking agresif 1-2-2 (Putra peregangan aktif) — Taktik Game Putri | 25 mnt (2 Babak × 11 mnt, Rest 3 mnt)`,
            coolDown: 'Stretching statis otot panggul, punggung, leher di tepi lapangan (10 mnt).'
        },
        {
            hari: 'Jumat',
            sesi: 'Fisik: Pliometrik Reaktif & Repeated Sprint (RSA)',
            durasi: '90 mnt',
            rpeTarget: 8,
            warmUp: 'Pemanasan tepi lapangan (10 mnt): Pogo jump & ankle mobility flow. Masuk lapangan (5 mnt): Dynamic lunge matrix & akselerasi pendek.',
            inti: `• JUMP POWER: Depth Jump ke Box Jump — Box 50 cm | 3 Set × 5 Reps | Rest 90 dtk
- LATERAL BOUND: Skater Jump ke samping tumpuan stabil — Daya Ledak Samping | 3 Set × 6 Reps/kaki | Rest 60 dtk
- ROTASI POWER: Medicine Ball Rotational Wall Slam — Bola 5 kg | 3 Set × 8 Reps/sisi | Rest 60 dtk
- SPRINT RSA: Repeated Sprint Ability 6 × 20m (Rest 20 dtk antar-sprint) — Laktat Toleransi | 2 Set | Rest 3 mnt antar-set
- CORE BRACING: Hanging Leg Raise & Ab Rollout — Bodyweight | 3 Set × 10 Reps | Rest 45 dtk`,
            coolDown: 'Jalan santai (4 mnt), deep stretch paha belakang, betis, dan relaksasi (6 mnt).'
        },
        {
            hari: 'Sabtu',
            sesi: 'Teknik & Match Simulasi Shift Line Penuh (Cowok / Cewek)',
            durasi: '60 mnt',
            rpeTarget: 9,
            warmUp: 'Pemanasan sebelum jam lapangan (10 mnt): Protokol pemanasan mandiri atlet di luar gelanggang.',
            inti: `• DRILL KHUSUS: Skema Box Play 4v5 & Power Play 5v4 — Eksekusi Khusus | 10 mnt
- GAMES COWOK (PUTRA): Pertandingan kompetitif rotasi shift line 40 detik (Putri pencatatan waktu) — Game Putra | 25 mnt (2 Babak × 11 mnt, Rest 3 mnt)
- GAMES CEWEK (PUTRI): Pertandingan kompetitif rotasi shift line 40 detik (Putra pencatatan waktu) — Game Putri | 25 mnt (2 Babak × 11 mnt, Rest 3 mnt)`,
            coolDown: 'Pendinginan jalan santai, kompres es sendi, dan stretching tim di tepi lapangan (10 mnt).'
        },
        {
            hari: 'Minggu',
            sesi: 'Istirahat Total (Rest Day)',
            durasi: '0 mnt',
            rpeTarget: 1,
            warmUp: '-',
            inti: 'Rest day.',
            coolDown: '-'
        }
    ],
    SAQ: [
        {
            hari: 'Senin',
            sesi: 'Fisik: SAQ, Reaksi Langkah & Akselerasi 0-5m',
            durasi: '90 mnt',
            rpeTarget: 8,
            warmUp: 'Pemanasan tepi lapangan (10 mnt): Ankle mobility & peregangan panggul. Masuk lapangan (5 mnt): Agility ladder in-out cepat.',
            inti: `• FIRST STEP ACCEL: Sprint akselerasi start posisi rendah 0–5 meter — Langkah Awal Tajam | 5 Set × 2 Reps | Rest 60 dtk
- AGILITY DRILL: T-Test Agility memegang tongkat & bola — Kelincahan Reaksi | 3 Set × 1 Rep | Rest 90 dtk
- PLIOMETRIK CEPAT: Hurdle Hops ke Sprint 5m — Reaktivitas Cepat | 3 Set × 4 Reps | Rest 90 dtk
- REACTION DRILL: Shuttle run 5-10-5 meter stimulus peluit acak — Respon Refleks | 4 Set × 1 Rep | Rest 90 dtk
- CONDITIONING TAJAM: 10m Repeat Sprint Shuttle — Ketajaman Akhir | 3 Set × 3 Reps | Rest 90 dtk`,
            coolDown: 'Jalan santai (4 mnt), stretching statis tungkai bawah dan pendinginan napas (6 mnt).'
        },
        {
            hari: 'Selasa',
            sesi: 'Teknik: Power Play 5v4 & Games Terpisah',
            durasi: '60 mnt',
            rpeTarget: 7,
            warmUp: 'Pemanasan sebelum jam lapangan (10 mnt): Dynamic stretch lengan, panggul & passing santai.',
            inti: `• DRILL TEKNIK: Formasi umbrella 5v4, screening kiper & one-timer sudut — Sirkulasi Cepat | 10 mnt
- GAMES COWOK (PUTRA): Laga uji coba internal skema Power Play 5v4 (Putri recovery aktif) — Game Putra | 25 mnt (2 Babak × 11 mnt, Rest 3 mnt)
- GAMES CEWEK (PUTRI): Laga uji coba internal skema Power Play 5v4 (Putra recovery aktif) — Game Putri | 25 mnt (2 Babak × 11 mnt, Rest 3 mnt)`,
            coolDown: 'Pendinginan santai & peregangan punggung, bahu di tepi lapangan (10 mnt).'
        },
        {
            hari: 'Rabu',
            sesi: 'Fisik: Pemeliharaan Power Neuromuscular',
            durasi: '90 mnt',
            rpeTarget: 7,
            warmUp: 'Pemanasan tepi lapangan (10 mnt): Mobilisasi seluruh persendian. Masuk lapangan (5 mnt): Skipping tali & aktivasi glute.',
            inti: `• EXPLOSIVE POWER: Trap Bar Jump Shrug — Beban 30% 1RM | 3 Set × 5 Reps | Rest 90 dtk
- ROTASI POWER: Medball Chest Pass & Twist ke dinding — Bola 4 kg | 3 Set × 8 Reps/sisi | Rest 60 dtk
- SPRINT TAJAM: Sprint akselerasi 10 meter kecepatan penuh — Penajaman Lari | 4 Set × 1 Rep | Rest 90 dtk
- CORE STIFFNESS: Ab Rollout & Pallof Press Hold — Pengunci Postur | 3 Set × 8 Reps | Rest 45 dtk`,
            coolDown: 'Yoga flow relaksasi dan evaluasi kebugaran otot (10 mnt).'
        },
        {
            hari: 'Kamis',
            sesi: 'Teknik: Box Play 4v5 & Games Terpisah',
            durasi: '60 mnt',
            rpeTarget: 7,
            warmUp: 'Pemanasan sebelum jam lapangan (10 mnt): Dynamic groin stretch & ankle flow.',
            inti: `• DRILL TEKNIK: Menutup jalur umpan slot gawang 4v5 & blocking tembakan — Pertahanan Kotak | 10 mnt
- GAMES COWOK (PUTRA): Simulasi bertahan under pressure waktu 2 menit (Putri evaluasi taktis) — Game Defensif Putra | 25 mnt (2 Babak × 11 mnt, Rest 3 mnt)
- GAMES CEWEK (PUTRI): Simulasi bertahan under pressure waktu 2 menit (Putra evaluasi taktis) — Game Defensif Putri | 25 mnt (2 Babak × 11 mnt, Rest 3 mnt)`,
            coolDown: 'Peregangan panggul, paha dalam, dan sendi pergelangan kaki di tepi lapangan (10 mnt).'
        },
        {
            hari: 'Jumat',
            sesi: 'Fisik & Taktik: Ketajaman Set-Piece & Transisi Shift',
            durasi: '90 mnt',
            rpeTarget: 6,
            warmUp: 'Pemanasan tepi lapangan (10 mnt): Dynamic stretching seluruh sendi. Masuk lapangan (5 mnt): Jogging shuttle santai.',
            inti: `• SET-PIECE VARIASI: Trik tendangan bebas dekat gawang lawan — Skema Kejutan | 25 mnt
- PENALTY SHOOTOUT: Latihan penalti 1 lawan 1 menghadapi kiper — Ketenangan Mental | 4 Reps/pemain | Rest santai
- TRANSISI SHIFT LINE: Latihan pergantian pemain di pinggir rink saat tempo laga aktif — Rotasi Bersih | 25 mnt`,
            coolDown: 'Peregangan statis ringan dan briefing kesiapan uji coba (10 mnt).'
        },
        {
            hari: 'Sabtu',
            sesi: 'Teknik & Match Laga Uji Coba Resmi (Putra & Putri)',
            durasi: '60 mnt',
            rpeTarget: 9,
            warmUp: 'Pemanasan sebelum jam lapangan (10 mnt): Pemanasan mandiri atlet di luar gelanggang.',
            inti: `• DRILL PERSIAPAN: Briefing strategi & drill positioning garis pertahanan — Briefing Taktis | 10 mnt
- MATCH TIM COWOK (PUTRA): Laga uji coba tim putra melawan tim mitra — Uji Taktik Putra | 25 mnt (2 Babak × 11 mnt, Rest 3 mnt)
- MATCH TIM CEWEK (PUTRI): Laga uji coba tim putri melawan tim mitra — Uji Taktik Putri | 25 mnt (2 Babak × 11 mnt, Rest 3 mnt)`,
            coolDown: 'Pendinginan jalan santai, evaluasi pasca tanding & deep stretching di tepi lapangan (10 mnt).'
        },
        {
            hari: 'Minggu',
            sesi: 'Istirahat Total (Rest Day)',
            durasi: '0 mnt',
            rpeTarget: 1,
            warmUp: '-',
            inti: 'Rest day.',
            coolDown: '-'
        }
    ]
};

// =========================================================================
// 5. DATABASE HIERARKI ANATOMI OTOT FLOORBALL
// =========================================================================
window.muscleHierarchyData = window.muscleHierarchyData || {
    mikro: [
        {
            namaLatin: "Stapedius",
            namaUmum: "Otot Tulang Pendengaran",
            kategori: "Peringkat 1: Otot Rangka Terkecil Tubuh (~1 mm)",
            fungsiFloorball: "Meredam transmisi getaran suara frekuensi tinggi akibat benturan body check papan rink dan peluit wasit.",
            drills: "Tidak dilatih langsung (fisiologis otonom)",
            risikoCedera: "Hiperakusis"
        },
        {
            namaLatin: "Popliteus",
            namaUmum: "Kunci Posterior Sendi Lutut",
            kategori: "Peringkat 2: Otot Stabilisator Rotasi Lutut",
            fungsiFloorball: "Membuka kunci rotasi lutut saat deselerasi instan, pivoting tajam, dan perpindahan arah lari.",
            drills: "Terminal Knee Extensions (TKE), Single-leg band balance",
            risikoCedera: "Popliteus strain akibat twisting lutut mendadak"
        }
    ],
    kecil: [
        {
            namaLatin: "Flexor & Extensor Carpi",
            namaUmum: "Lengan Bawah / Forearm & Wrist",
            kategori: "Peringkat 3: Otot Distal Ekstremitas Atas",
            fungsiFloorball: "Menghasilkan akselerasi 'snap' mikro di ujung stick untuk drag shot, flick pass, dan ball handling cepat.",
            drills: "Wrist Roller, DB Wrist Flexion/Extension, Grip Squeeze",
            risikoCedera: "Forearm pump, medial epicondylitis"
        },
        {
            namaLatin: "Rotator Cuff (Supraspinatus, Infraspinatus, Teres Minor, Subscapularis)",
            namaUmum: "Stabilisator Sendi Bahu",
            kategori: "Peringkat 4: Otot Pengunci Kaput Humeri",
            fungsiFloorball: "Mengunci kaput humeri pada mangkuk glenoid saat ayunan slap shot berkekuatan penuh.",
            drills: "Cable External/Internal Rotation, Banded Face Pull",
            risikoCedera: "Shoulder impingement syndrome & tendinitis"
        }
    ],
    sedang: [
        {
            namaLatin: "Deltoideus (Anterior, Lateral, Posterior)",
            namaUmum: "Otot Bahu",
            kategori: "Peringkat 5: Otot Penggerak Shoulder Girdle",
            fungsiFloorball: "Menstabilkan benturan bahu (body contact) dan mengontrol sudut stick di udara.",
            drills: "Overhead Dumbbell Press, Lateral Raise, Face Pull",
            risikoCedera: "Shoulder impingement"
        },
        {
            namaLatin: "Obliquus Abdominis & Core",
            namaUmum: "Otot Inti & Rotator Perut",
            kategori: "Peringkat 6: Rantai Kinetik Rotasi",
            fungsiFloorball: "Mentransfer daya dorong panggul ke stick saat melepaskan drag shot dan shooting memutar.",
            drills: "Landmine Rotational Press, Cable Woodchop, Russian Twist",
            risikoCedera: "Sports hernia, abdominal strain"
        },
        {
            namaLatin: "Gastrocnemius & Soleus",
            namaUmum: "Otot Betis / Plantar Flexor",
            kategori: "Peringkat 7: Pegas Ekstremitas Bawah",
            fungsiFloorball: "Akselerasi langkah pertama, push-off lateral, dan meredam benturan tumit saat landing.",
            drills: "Standing & Seated Calf Raise, Pogo Jump",
            risikoCedera: "Achilles tendinitis, calf strain"
        }
    ],
    besar: [
        {
            namaLatin: "Latissimus Dorsi & Pectoralis",
            namaUmum: "Punggung Lebar (Sayap) & Dada",
            kategori: "Peringkat 8: Otot Besar Tubuh Atas",
            fungsiFloorball: "Generator tarikan dan dorongan bodi atas saat melindungi bola dan follow-through pukulan.",
            drills: "Weighted Pull-Up, Dumbbell Row, Barbell Bench Press",
            risikoCedera: "Toraks stiffness, pectoralis strain"
        },
        {
            namaLatin: "Hamstrings (Biceps Femoris)",
            namaUmum: "Paha Belakang",
            kategori: "Peringkat 9: Rantai Posterior Paha",
            fungsiFloorball: "Pengereman kecepatan tinggi (deselerasi sprint) dan pelindung utama ligamen ACL lutut.",
            drills: "Nordic Hamstring Curl, Romanian Deadlift (RDL)",
            risikoCedera: "Hamstring strain grade 1-3 saat full sprint"
        },
        {
            namaLatin: "Quadriceps Femoris",
            namaUmum: "Paha Depan (4 Kepala)",
            kategori: "Peringkat 10: Penggerak Utama Ekstensi Lutut",
            fungsiFloorball: "Kekuatan dorong sprint maju, lompatan penjaga gawang, dan stabilisasi kuda-kuda rendah.",
            drills: "Barbell Back Squat, Front Squat, Bulgarian Split Squat",
            risikoCedera: "Patellar tendinopathy (Jumper's Knee)"
        },
        {
            namaLatin: "Gluteus Maximus",
            namaUmum: "Otot Bokong Utama",
            kategori: "Peringkat 11: Otot Terbesar Tubuh (Massa & Volume)",
            fungsiFloorball: "Pusat tenaga dorong lari eksplosif, akselerasi sprint awal, dan pendaratan kokoh.",
            drills: "Barbell Hip Thrust, Trap Bar Deadlift, Kettlebell Swing",
            risikoCedera: "Glute amnesia, overload pinggang"
        }
    ]
};

// =========================================================================
// 6. REGISTRY GLOBAL UNTUK CHART, GPS, 3D, HEATMAP & POLLING
// =========================================================================
window.chartRegistry = window.chartRegistry || {};
window.chartInstances = window.chartInstances || window.chartRegistry;
window.matchHeatmapInstance = window.matchHeatmapInstance || null;
window.atletRadarChartInstance = window.atletRadarChartInstance || null;

window.scene3D = window.scene3D || null;
window.camera3D = window.camera3D || null;
window.renderer3D = window.renderer3D || null;
window.controls3D = window.controls3D || null;
window.animationFrameId3D = window.animationFrameId3D || null;
window.muscleMeshMap = window.muscleMeshMap || {};

window.map = window.map || null;
window.runPathLine = window.runPathLine || null;
window.pathCoordinates = window.pathCoordinates || [];
window.liveTrackingWatchId = window.liveTrackingWatchId || null;
window.lastRecordedCoord = window.lastRecordedCoord || null;
window.wakeLock = window.wakeLock || null;
window.liveRunMetrics = window.liveRunMetrics || {
    distanceKm: 0,
    maxSpeedKmh: 0,
    vehicleDetected: false,
    startTime: null,
    currentActivity: 'Diam / Siap',
    timerInterval: null
};

window.autoSyncIntervalId = window.autoSyncIntervalId || null;
window.pollInterval = window.pollInterval || null;