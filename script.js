// ==========================================
// 0. KONFIGURASI CLOUD DATABASE (FIREBASE)
// ==========================================
// Opsional: Isi dengan URL Firebase Realtime Database Anda agar data tersimpan di cloud
const FIREBASE_DB_URL = "https://psikotest-bara-sangray-default-rtdb.asia-southeast1.firebasedatabase.app";

// ==========================================
// 1. BANK SOAL PSIKOTES (CFIT, LOGIKA, MAT, KOSTICK, DISC)
// ==========================================
const testSections = [
    {
        id: "cfit",
        badge: "Bagian 1/5: Kognitif Non-Verbal",
        title: "Tes CFIT (Sistematika, Kritis, Fleksibilitas & Analisa Pola)",
        duration: 240,
        questions: [
            {
                q: "[CFIT Subtes 1 - Sistematika Berpikir] Lanjutkan pola urutan angka berikut: 3, 6, 12, 24, 48, ...",
                options: ["72", "84", "96", "108"],
                answer: 2
            },
            {
                q: "[CFIT Subtes 2 - Berpikir Kritis] Pola bentuk geometris berputar 90° searah jarum jam setiap langkah. Jika arah awal ke UTARA (Atas), setelah 3 langkah menghadap ke mana?",
                options: ["Timur (Kanan)", "Selatan (Bawah)", "Barat (Kiri)", "Utara (Atas)"],
                answer: 2
            },
            {
                q: "[CFIT Subtes 3 - Fleksibilitas Berpikir] Manakah pasangan kata yang memiliki pola hubungan paling serupa dengan 'TITIK -> GARIS'?",
                options: ["Huruf -> Kata", "Kertas -> Buku", "Air -> Es", "Roda -> Mobil"],
                answer: 0
            },
            {
                q: "[CFIT Subtes 4 - Analisa Masalah] Jika kode 'B-4-F' = 24, dan 'C-5-G' = 35, maka nilai pola yang sesuai untuk 'D-6-H' adalah...",
                options: ["42", "48", "54", "60"],
                answer: 1
            }
        ]
    },
    {
        id: "logic",
        badge: "Bagian 2/5: Penalaran",
        title: "Tes Logika & Silogisme",
        duration: 180,
        questions: [
            {
                q: "Semua kandidat yang lolos administrasi wajib mengikuti psikotes. Rani mengikuti psikotes. Kesimpulan paling tepat adalah...",
                options: [
                    "Rani pasti lolos administrasi",
                    "Rani mengikuti tahapan psikotes",
                    "Rani sudah diterima bekerja",
                    "Tidak ada kesimpulan yang sah"
                ],
                answer: 1
            },
            {
                q: "Jika target tercapai, maka tim mendapat insentif. Hari ini tim tidak mendapat insentif. Maka...",
                options: [
                    "Target tidak tercapai",
                    "Target tercapai sebagian",
                    "Insentif dibayar minggu depan",
                    "Perusahaan merugi"
                ],
                answer: 0
            },
            {
                q: "Lanjutkan deret huruf berikut: B, E, I, N, T, ...",
                options: ["W", "X", "Y", "Z"],
                answer: 2
            },
            {
                q: "Budi menyelesaikan laporan lebih cepat dari Dedi, tetapi lebih lambat dari Sari. Siapa yang paling cepat?",
                options: ["Budi", "Dedi", "Sari", "Sari dan Budi sama cepat"],
                answer: 2
            }
        ]
    },
    {
        id: "math",
        badge: "Bagian 3/5: Ketelitian & Ketangkasan",
        title: "Tes Matematika & Ketelitian Data",
        duration: 180,
        questions: [
            {
                q: "[KETELITIAN] Bandingkan kedua kode berikut: 'HRS-2026-00491-A9' dengan 'HRS-2026-00491-A9'. Apakah SAMA atau BERBEDA?",
                options: ["SAMA PERSIS", "BERBEDA"],
                answer: 0
            },
            {
                q: "[KETELITIAN] Bandingkan kedua kode berikut: 'NO. DOK/IX/2026/088' dengan 'NO. DOK/IX/2026/08B'. Apakah SAMA atau BERBEDA?",
                options: ["SAMA PERSIS", "BERBEDA"],
                answer: 1
            },
            {
                q: "[KETANGKASAN] Hitung cepat: (18 × 5) + (96 ÷ 4) - 24 = ...",
                options: ["80", "90", "94", "102"],
                answer: 1
            },
            {
                q: "[KETANGKASAN] Harga satuan produk Rp 120.000. Jika membeli 3 unit mendapat potongan Rp 60.000, berapa total yang harus dibayar?",
                options: ["Rp 300.000", "Rp 360.000", "Rp 240.000", "Rp 320.000"],
                answer: 0
            }
        ]
    },
    {
        id: "kostick",
        badge: "Bagian 4/5: Gaya Kerja",
        title: "Tes Kostick (Pilih Pernyataan yang PALING Sesuai dengan Anda)",
        duration: 180,
        questions: [
            {
                q: "Pilih kecenderungan kerja yang paling menggambarkan diri Anda:",
                options: [
                    { text: "Saya senang memimpin, mengarahkan, dan mengambil keputusan kelompok", factor: "L" },
                    { text: "Saya senang bekerja rapi, teratur, dan mengikuti prosedur baku", factor: "O" },
                    { text: "Saya senang bekerja keras mengejar target dan hasil maksimal", factor: "A" },
                    { text: "Saya senang beradaptasi luwes dan membina relasi dengan orang lain", factor: "S" }
                ]
            },
            {
                q: "Saat menghadapi tugas rutin dengan tenggat waktu ketat, saya...",
                options: [
                    { text: "Tetap konsisten dan tuntas menyelesaikan detail hingga akhir", factor: "O" },
                    { text: "Memacu diri agar selesai lebih cepat dari target waktu", factor: "A" },
                    { text: "Mengatur pembagian tugas dan koordinasi tim", factor: "L" },
                    { text: "Menjaga suasana tetap nyaman agar tim tidak tegang", factor: "S" }
                ]
            },
            {
                q: "Dalam mengambil tindakan di lapangan, saya cenderung...",
                options: [
                    { text: "Berani mengambil peran utama saat tim butuh arahan", factor: "L" },
                    { text: "Berorientasi pada pencapaian prestasi dan target tinggi", factor: "A" },
                    { text: "Menyusun rencana sistematis sebelum memulai pekerjaan", factor: "O" },
                    { text: "Menyesuaikan diri secara fleksibel sesuai dinamika situasi", factor: "S" }
                ]
            },
            {
                q: "Kriteria keberhasilan kerja bagi saya adalah...",
                options: [
                    { text: "Target tercapai secara terukur dan berprestasi", factor: "A" },
                    { text: "Pekerjaan tersusun rapi, akurat, dan bebas kesalahan", factor: "O" },
                    { text: "Tim kompak, harmonis, dan saling mendukung", factor: "S" },
                    { text: "Arahan berjalan jelas dan keputusan tepat sasaran", factor: "L" }
                ]
            }
        ]
    },
    {
        id: "disc",
        badge: "Bagian 5/5: Kepribadian",
        title: "Tes DISC (Pilih yang PALING menggambarkan diri Anda)",
        duration: 180,
        questions: [
            {
                q: "[Umum] Dalam sebuah tim kerja, saya cenderung...",
                options: [
                    { text: "Mengambil kendali dan fokus pada hasil akhir yang cepat", trait: "D" },
                    { text: "Mencairkan suasana dan memotivasi anggota tim", trait: "I" },
                    { text: "Menjaga keharmonisan dan mendukung rekan kerja dengan sabar", trait: "S" },
                    { text: "Memastikan aturan, data, dan detail pekerjaan akurat", trait: "C" }
                ]
            },
            {
                q: "[Saat Tertekan] Ketika menghadapi tekanan atau masalah mendadak, saya...",
                options: [
                    { text: "Langsung mengambil keputusan tegas untuk menyelesaikannya", trait: "D" },
                    { text: "Tetap mengajak diskusi agar semangat tim tidak turun", trait: "I" },
                    { text: "Menjaga ketenangan, sabar, dan menghindari konflik tajam", trait: "S" },
                    { text: "Memeriksa ulang data & fakta secara cermat sebelum bertindak", trait: "C" }
                ]
            },
            {
                q: "[Diri Sendiri] Lingkungan kerja yang paling cocok bagi saya adalah...",
                options: [
                    { text: "Penuh tantangan, kompetitif, dan berorientasi target", trait: "D" },
                    { text: "Dinamis, penuh interaksi sosial, dan menyenangkan", trait: "I" },
                    { text: "Stabil, kooperatif, dan minim konflik", trait: "S" },
                    { text: "Terstruktur, jelas standarnya, dan terorganisir", trait: "C" }
                ]
            },
            {
                q: "[Respons Tantangan] Hal yang paling tidak saya sukai dalam bekerja adalah...",
                options: [
                    { text: "Kehilangan kendali atau proses yang terlalu lambat", trait: "D" },
                    { text: "Diabaikan atau bekerja sendirian tanpa interaksi", trait: "I" },
                    { text: "Perubahan mendadak tanpa pemberitahuan jelas", trait: "S" },
                    { text: "Pekerjaan yang ceroboh dan tidak sesuai prosedur", trait: "C" }
                ]
            }
        ]
    }
];

// ==========================================
// 2. PENYIMPANAN HYBRID (CLOUD FIREBASE + LOCAL)
// ==========================================
const DB_KEYS = {
    HRD_USERS: "psikotes_hrd_users",
    LOGIN_LOGS: "psikotes_hrd_login_logs",
    CURRENT_HRD: "psikotes_current_hrd",
    TEST_CODES: "psikotes_test_codes",
    BRANDING: "psikotes_branding"
};

async function cloudGet(path) {
    if (!FIREBASE_DB_URL) return null;
    try {
        const res = await fetch(`${FIREBASE_DB_URL}/${path}.json`);
        if (!res.ok) return null;
        return await res.json();
    } catch (e) {
        return null;
    }
}

async function cloudSet(path, data) {
    if (!FIREBASE_DB_URL) return;
    try {
        await fetch(`${FIREBASE_DB_URL}/${path}.json`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
    } catch (e) {
        console.warn("Gagal sinkron ke cloud:", e);
    }
}

async function getHRDUsers() {
    const cloudData = await cloudGet("hrd_users");
    if (cloudData && Array.isArray(cloudData)) {
        localStorage.setItem(DB_KEYS.HRD_USERS, JSON.stringify(cloudData));
        return cloudData;
    }
    return JSON.parse(localStorage.getItem(DB_KEYS.HRD_USERS)) || [];
}

async function saveHRDUsers(users) {
    localStorage.setItem(DB_KEYS.HRD_USERS, JSON.stringify(users));
    await cloudSet("hrd_users", users);
}

async function getLoginLogs() {
    const cloudData = await cloudGet("login_logs");
    if (cloudData && Array.isArray(cloudData)) {
        localStorage.setItem(DB_KEYS.LOGIN_LOGS, JSON.stringify(cloudData));
        return cloudData;
    }
    return JSON.parse(localStorage.getItem(DB_KEYS.LOGIN_LOGS)) || [];
}

async function recordHRDLogin(user, activityType) {
    const logs = await getLoginLogs();
    const browserInfo = navigator.userAgent.includes("Chrome") ? "Chrome" :
                        navigator.userAgent.includes("Edg") ? "Edge" :
                        navigator.userAgent.includes("Firefox") ? "Firefox" : "Browser";
    logs.unshift({
        time: new Date().toLocaleString("id-ID"),
        name: user.name,
        email: user.email,
        company: user.company,
        activity: `${activityType} (${browserInfo})`
    });
    if (logs.length > 50) logs.pop();
    localStorage.setItem(DB_KEYS.LOGIN_LOGS, JSON.stringify(logs));
    await cloudSet("login_logs", logs);
}

async function getTestCodes() {
    const cloudData = await cloudGet("test_codes");
    if (cloudData && Array.isArray(cloudData)) {
        localStorage.setItem(DB_KEYS.TEST_CODES, JSON.stringify(cloudData));
        return cloudData;
    }
    return JSON.parse(localStorage.getItem(DB_KEYS.TEST_CODES)) || [];
}

async function saveTestCodes(codes) {
    localStorage.setItem(DB_KEYS.TEST_CODES, JSON.stringify(codes));
    await cloudSet("test_codes", codes);
}

async function loadBrandingFromCloud() {
    const cloudBrand = await cloudGet("branding");
    if (cloudBrand) {
        localStorage.setItem(DB_KEYS.BRANDING, JSON.stringify(cloudBrand));
    }
    return getBrandingLocal();
}

function getBrandingLocal() {
    return JSON.parse(localStorage.getItem(DB_KEYS.BRANDING)) || {
        companyName: "HRD ROOM / BARA SANGRAY SEHATI",
        welcomeMsg: "Modul: CFIT • Logika • Matematika • Kostick • DISC",
        primaryColor: "#ea580c",
        logoDataUrl: ""
    };
}

// ==========================================
// 3. INISIALISASI HALAMAN & ROUTING URL
// ==========================================
let activeTestCodeObj = null;
let latestGeneratedLink = "";
let candidateCaptures = [];
let subtestHistory = [];
let testLogs = [];
let sectionStartTime = null;
let candidateBiodata = {};

window.addEventListener("DOMContentLoaded", async () => {
    await loadBrandingFromCloud();
    applyBrandingToUI();

    const urlParams = new URLSearchParams(window.location.search);
    const inviteCode = urlParams.get("code");

    if (inviteCode) {
        showCandidateGate();
        document.getElementById("access-code-input").value = inviteCode.toUpperCase();
        await verifyCandidateCode();
    } else {
        const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
        if (currentHRD) {
            openHRDDashboard(currentHRD);
        } else {
            showCandidateGate();
        }
    }
});

function hideAllScreens() {
    ["hrd-auth-screen", "hrd-dashboard-screen", "start-screen", "test-screen", "disqualified-screen", "result-screen"]
        .forEach(id => document.getElementById(id).classList.add("hidden"));
}

function showHRDPortal() {
    hideAllScreens();
    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    if (currentHRD) {
        openHRDDashboard(currentHRD);
    } else {
        document.getElementById("hrd-auth-screen").classList.remove("hidden");
    }
}

function showCandidateGate() {
    hideAllScreens();
    document.getElementById("start-screen").classList.remove("hidden");
}

// ==========================================
// 4. LOGIN, SIGN UP & HISTORY LOGIN HRD
// ==========================================
function switchAuthTab(mode) {
    const isLogin = mode === "login";
    document.getElementById("form-login").classList.toggle("hidden", !isLogin);
    document.getElementById("form-signup").classList.toggle("hidden", isLogin);
    document.getElementById("tab-login").classList.toggle("active", isLogin);
    document.getElementById("tab-signup").classList.toggle("active", !isLogin);
}

document.getElementById("form-signup").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("btn-signup-submit");
    btn.disabled = true;
    btn.innerText = "Menyimpan Akun...";

    const name = document.getElementById("signup-name").value.trim();
    const company = document.getElementById("signup-company").value.trim();
    const email = document.getElementById("signup-email").value.trim().toLowerCase();
    const password = document.getElementById("signup-password").value;

    const users = await getHRDUsers();
    if (users.some(u => u.email === email)) {
        alert("Email sudah terdaftar! Silakan gunakan tab Login.");
        btn.disabled = false;
        btn.innerText = "Buat & Simpan Akun HRD";
        return;
    }

    const newUser = { id: Date.now(), name, company, email, password };
    users.push(newUser);
    await saveHRDUsers(users);
    await recordHRDLogin(newUser, "Registrasi & Login Pertama");

    localStorage.setItem(DB_KEYS.CURRENT_HRD, JSON.stringify(newUser));

    const branding = getBrandingLocal();
    if (branding.companyName === "HRD ROOM / BARA SANGRAY SEHATI") {
        branding.companyName = company;
        localStorage.setItem(DB_KEYS.BRANDING, JSON.stringify(branding));
        await cloudSet("branding", branding);
        applyBrandingToUI();
    }

    btn.disabled = false;
    btn.innerText = "Buat & Simpan Akun HRD";
    alert("Akun HRD berhasil disimpan! Selamat datang, " + name);
    openHRDDashboard(newUser);
});

document.getElementById("form-login").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("btn-login-submit");
    btn.disabled = true;
    btn.innerText = "Memverifikasi...";

    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;

    const users = await getHRDUsers();
    const foundUser = users.find(u => u.email === email && u.password === password);

    if (!foundUser) {
        alert("Email atau password HRD salah! Pastikan Anda sudah mendaftar.");
        btn.disabled = false;
        btn.innerText = "Masuk ke Dashboard";
        return;
    }

    await recordHRDLogin(foundUser, "Login Berhasil");
    localStorage.setItem(DB_KEYS.CURRENT_HRD, JSON.stringify(foundUser));

    btn.disabled = false;
    btn.innerText = "Masuk ke Dashboard";
    openHRDDashboard(foundUser);
});

function logoutHRD() {
    localStorage.removeItem(DB_KEYS.CURRENT_HRD);
    showHRDPortal();
}

function openHRDDashboard(hrdUser) {
    hideAllScreens();
    document.getElementById("hrd-dashboard-screen").classList.remove("hidden");
    document.getElementById("dash-hrd-greeting").innerText = `HRD: ${hrdUser.name} (${hrdUser.company})`;

    const branding = getBrandingLocal();
    document.getElementById("custom-company-name").value = branding.companyName;
    document.getElementById("custom-welcome-msg").value = branding.welcomeMsg;
    document.getElementById("custom-primary-color").value = branding.primaryColor;
    document.getElementById("color-hex-label").innerText = branding.primaryColor;

    syncAndRenderAll();
}

function switchDashTab(tabName, btnElement) {
    document.querySelectorAll(".dash-tab").forEach(b => b.classList.remove("active"));
    btnElement.classList.add("active");

    ["codes", "loginhistory", "customize"].forEach(t => {
        document.getElementById(`dash-tab-${t}`).classList.add("hidden");
    });
    document.getElementById(`dash-tab-${tabName}`).classList.remove("hidden");

    if (tabName === "loginhistory") renderLoginHistory();
    if (tabName === "codes") renderCodeHistory();
}

async function syncAndRenderAll() {
    await renderCodeHistory();
    await renderLoginHistory();
}

async function renderLoginHistory() {
    const tbody = document.getElementById("login-history-body");
    const logs = await getLoginLogs();

    if (logs.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#64748b;">Belum ada riwayat login HRD.</td></tr>`;
        return;
    }

    tbody.innerHTML = logs.map(log => `
        <tr>
            <td><strong>${log.time}</strong></td>
            <td>${log.name}</td>
            <td>${log.email}</td>
            <td>${log.company}</td>
            <td><span class="status-pill status-completed">${log.activity}</span></td>
        </tr>
    `).join("");
}

// ==========================================
// 5. GENERATOR KODE TES & HISTORY KANDIDAT
// ==========================================
async function generateTestCode() {
    const targetName = document.getElementById("target-candidate-name").value.trim() || "Kandidat Umum";
    const position = document.getElementById("target-position").value.trim() || "Staff / Umum";
    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));

    const randomChars = Math.random().toString(36).substring(2, 6).toUpperCase();
    const newCode = `PSI-${randomChars}`;

    const baseUrl = window.location.origin + window.location.pathname;
    const inviteLink = `${baseUrl}?code=${newCode}`;
    latestGeneratedLink = inviteLink;

    const codes = await getTestCodes();
    codes.unshift({
        code: newCode,
        targetName: targetName,
        position: position,
        createdBy: currentHRD ? currentHRD.name : "HRD",
        createdAt: new Date().toLocaleString("id-ID"),
        status: "unused",
        actualCandidateName: "",
        biodata: {},
        resultSummary: "-",
        discDetail: "-",
        discScores: { D: 0, I: 0, S: 0, C: 0 },
        kostickDetail: "-",
        kostickScores: { L: 0, O: 0, A: 0, S: 0 },
        cfitScore: "-",
        logicScore: "-",
        mathScore: "-",
        iqScore: "-",
        iqClass: "-",
        subtestHistory: [],
        testLogs: [],
        captures: [],
        notes: "Menunggu kandidat"
    });
    await saveTestCodes(codes);

    document.getElementById("generated-result-box").classList.remove("hidden");
    document.getElementById("latest-code-display").innerText = newCode;
    const linkEl = document.getElementById("latest-link-display");
    linkEl.innerText = inviteLink;
    linkEl.href = inviteLink;

    document.getElementById("target-candidate-name").value = "";
    document.getElementById("target-position").value = "";
    await renderCodeHistory();
}

function copyLatestInviteLink() {
    if (!latestGeneratedLink) return;
    navigator.clipboard.writeText(latestGeneratedLink).then(() => {
        alert("✅ Link undangan berhasil disalin!\n\n" + latestGeneratedLink);
    });
}

function copySpecificLink(code) {
    const baseUrl = window.location.origin + window.location.pathname;
    const link = `${baseUrl}?code=${code}`;
    navigator.clipboard.writeText(link).then(() => {
        alert("✅ Link untuk kode " + code + " berhasil disalin!");
    });
}

async function deleteCodeHistory(code) {
    if (!confirm(`Hapus riwayat kode ${code}?`)) return;
    const codes = (await getTestCodes()).filter(c => c.code !== code);
    await saveTestCodes(codes);
    await renderCodeHistory();
}

async function renderCodeHistory() {
    const tbody = document.getElementById("history-table-body");
    const codes = await getTestCodes();

    if (codes.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:#64748b;">Belum ada kode tes yang dibuat. Silakan generate kode di atas.</td></tr>`;
        return;
    }

    const statusLabels = {
        unused: `<span class="status-pill status-unused">Belum Dipakai</span>`,
        ongoing: `<span class="status-pill status-ongoing">Sedang Ujian</span>`,
        completed: `<span class="status-pill status-completed">Selesai</span>`,
        failed: `<span class="status-pill status-failed">Gagal (Cheat)</span>`
    };

    tbody.innerHTML = codes.map(item => {
        const displayName = item.actualCandidateName || item.targetName;
        const caps = item.captures || [];
        const thumbsHtml = caps.length > 0
            ? `<div class="table-thumb-group">${caps.map(c => `<img src="${c.img}" class="table-thumb" title="${c.label} (${c.time})">`).join("")}</div>`
            : `<small class="muted">Belum ada foto</small>`;

        const canExportPdf = item.status === "completed" || item.status === "failed";

        return `
            <tr>
                <td><strong>${item.code}</strong><br><small class="muted">${item.createdAt}</small></td>
                <td><strong>${displayName}</strong><br><small class="muted">Posisi: ${item.position}</small></td>
                <td>${statusLabels[item.status]}</td>
                <td><strong>${item.resultSummary}</strong></td>
                <td>${thumbsHtml}</td>
                <td><small>${item.notes}</small></td>
                <td>
                    <div class="action-btn-group">
                        ${item.status === "unused" ? `<button class="btn secondary small" onclick="copySpecificLink('${item.code}')">📋 Link</button>` : ""}
                        ${canExportPdf ? `<button class="btn pdf-btn small" onclick="exportCodeReportPDF('${item.code}')">📄 Simpan PDF</button>` : ""}
                        <button class="btn danger small" onclick="deleteCodeHistory('${item.code}')">Hapus</button>
                    </div>
                </td>
            </tr>
        `;
    }).join("");
}

// ==========================================
// 6. GENERATE LAPORAN PDF DENGAN GRAFIK (HRD ONLY)
// ==========================================
let discChartInstance = null;
let aspectsChartInstance = null;

function buildChartsForPDF(record, primaryColor) {
    const dScores = record.discScores || { D: 0, I: 0, S: 0, C: 0 };
    const maskData = [dScores.D, dScores.I, dScores.S, dScores.C];
    const pressureData = [
        Math.max(0, (dScores.D || 0) + (record.status === "failed" ? 2 : 0)),
        Math.max(0, (dScores.I || 0) - 1),
        Math.max(0, (dScores.S || 0) + 1),
        Math.max(0, (dScores.C || 0) + 1)
    ];
    const selfData = [
        Math.max(0, (dScores.D || 0)),
        Math.max(0, (dScores.I || 0)),
        Math.max(0, (dScores.S || 0) + 1),
        Math.max(0, (dScores.C || 0))
    ];

    if (discChartInstance) discChartInstance.destroy();
    const ctxDisc = document.getElementById("chart-disc-canvas").getContext("2d");
    discChartInstance = new Chart(ctxDisc, {
        type: "line",
        data: {
            labels: ["D (Dominance)", "I (Influence)", "S (Steadiness)", "C (Compliance)"],
            datasets: [
                { label: "Grafik 1: Mask (Tampilan)", data: maskData, borderColor: "#dc2626", backgroundColor: "#dc2626", tension: 0.25, fill: false },
                { label: "Grafik 2: Pressure (Tekanan)", data: pressureData, borderColor: "#2563eb", backgroundColor: "#2563eb", tension: 0.25, fill: false },
                { label: "Grafik 3: Self (Asli)", data: selfData, borderColor: "#7e22ce", backgroundColor: "#7e22ce", tension: 0.25, fill: false }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            plugins: { title: { display: true, text: "DISC PROFILE (Mask / Pressure / Self)" } },
            scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
        }
    });

    const kScores = record.kostickScores || { L: 0, O: 0, A: 0, S: 0 };
    if (aspectsChartInstance) aspectsChartInstance.destroy();
    const ctxAsp = document.getElementById("chart-aspects-canvas").getContext("2d");
    aspectsChartInstance = new Chart(ctxAsp, {
        type: "bar",
        data: {
            labels: ["Kostick L (Leader)", "Kostick O (Order)", "Kostick A (Achieve)", "Kostick S (Social)"],
            datasets: [{
                label: "Skor Faktor Kostick",
                data: [kScores.L, kScores.O, kScores.A, kScores.S],
                backgroundColor: [primaryColor, "#0284c7", "#16a34a", "#9333ea"]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            plugins: { title: { display: true, text: "PROFIL FAKTOR KOSTICK" } },
            scales: { y: { beginAtZero: true, max: 4, ticks: { stepSize: 1 } } }
        }
    });
}

async function exportCodeReportPDF(code) {
    const codes = await getTestCodes();
    const record = codes.find(c => c.code === code);
    if (!record) {
        alert("Data laporan tidak ditemukan.");
        return;
    }

    const branding = getBrandingLocal();
    const bio = record.biodata || {};
    const candidateDisplay = record.actualCandidateName || record.targetName;
    const isFailed = record.status === "failed";
    const statusBadgeColor = isFailed ? "#dc2626" : "#15803d";
    const statusText = isFailed ? "TIDAK LOLOS (DISKUALIFIKASI)" : "SELESAI";

    buildChartsForPDF(record, branding.primaryColor);
    await new Promise(resolve => setTimeout(resolve, 250));

    const discImgUrl = document.getElementById("chart-disc-canvas").toDataURL("image/png", 1.0);
    const aspectsImgUrl = document.getElementById("chart-aspects-canvas").toDataURL("image/png", 1.0);

    const capturesHtml = (record.captures && record.captures.length > 0)
        ? record.captures.map(c => `
            <div style="border:1px solid #cbd5e1; border-radius:6px; padding:5px; width:145px; text-align:center; background:#f8fafc;">
                <img src="${c.img}" style="width:132px; height:96px; object-fit:cover; border-radius:4px;">
                <div style="font-size:10px; font-weight:bold; margin-top:4px; color:#1e293b;">${c.label}</div>
                <div style="font-size:9px; color:#64748b;">${c.time}</div>
            </div>
        `).join("")
        : `<p style="font-size:12px; color:#64748b;">Tidak ada tangkapan kamera tersimpan.</p>`;

    const subtestRowsHtml = (record.subtestHistory && record.subtestHistory.length > 0)
        ? record.subtestHistory.map((s, idx) => `
            <tr>
                <td style="padding:6px 8px; border:1px solid #e2e8f0;">${idx + 1}</td>
                <td style="padding:6px 8px; border:1px solid #e2e8f0;"><strong>${s.name}</strong></td>
                <td style="padding:6px 8px; border:1px solid #e2e8f0;">${s.start}</td>
                <td style="padding:6px 8px; border:1px solid #e2e8f0;">${s.end}</td>
                <td style="padding:6px 8px; border:1px solid #e2e8f0;">${s.duration}</td>
            </tr>
        `).join("")
        : `<tr><td colspan="5" style="padding:8px; border:1px solid #e2e8f0; text-align:center; color:#64748b;">Belum ada riwayat subtes</td></tr>`;

    const logsHtml = (record.testLogs && record.testLogs.length > 0)
        ? record.testLogs.map(l => `<li style="margin-bottom:4px;"><strong>${l.time}:</strong> ${l.event}</li>`).join("")
        : `<li>Tidak ada catatan log aktivitas.</li>`;

    const reportHtml = `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; padding: 26px; color: #1e293b; width: 760px; background: #ffffff;">
            <!-- Header Laporan -->
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom: 3px solid ${branding.primaryColor}; padding-bottom: 14px; margin-bottom: 18px;">
                <div style="display:flex; align-items:center; gap:12px;">
                    ${branding.logoDataUrl ? `<img src="${branding.logoDataUrl}" style="max-height:52px; max-width:130px;">` : ""}
                    <div>
                        <h2 style="margin:0; color:#0f172a; font-size:19px;">${branding.companyName}</h2>
                        <p style="margin:2px 0 0; font-size:11px; color:#64748b;">Laporan Hasil Psikotes (CFIT • Logika • Matematika • Kostick • DISC)</p>
                    </div>
                </div>
                <div style="text-align:right;">
                    <span style="background:${statusBadgeColor}; color:#fff; padding:5px 12px; border-radius:20px; font-size:10px; font-weight:bold;">${statusText}</span>
                    <p style="margin:5px 0 0; font-size:11px; color:#64748b;">Kode Tes: <strong>${record.code}</strong></p>
                </div>
            </div>

            <!-- Biodata Kandidat -->
            <h3 style="font-size:14px; border-left:4px solid ${branding.primaryColor}; padding-left:10px; margin:0 0 8px;">1. Biodata Kandidat</h3>
            <table style="width:100%; border-collapse:collapse; margin-bottom:16px; font-size:12px;">
                <tr>
                    <td style="padding:6px 8px; background:#f8fafc; border:1px solid #e2e8f0; width:22%;"><strong>Nama Lengkap</strong></td>
                    <td style="padding:6px 8px; border:1px solid #e2e8f0; width:28%;">${candidateDisplay}</td>
                    <td style="padding:6px 8px; background:#f8fafc; border:1px solid #e2e8f0; width:22%;"><strong>Posisi Dilamar</strong></td>
                    <td style="padding:6px 8px; border:1px solid #e2e8f0; width:28%;">${record.position}</td>
                </tr>
                <tr>
                    <td style="padding:6px 8px; background:#f8fafc; border:1px solid #e2e8f0;"><strong>No. HP / WA</strong></td>
                    <td style="padding:6px 8px; border:1px solid #e2e8f0;">${bio.phone || "-"}</td>
                    <td style="padding:6px 8px; background:#f8fafc; border:1px solid #e2e8f0;"><strong>Email</strong></td>
                    <td style="padding:6px 8px; border:1px solid #e2e8f0;">${bio.email || "-"}</td>
                </tr>
                <tr>
                    <td style="padding:6px 8px; background:#f8fafc; border:1px solid #e2e8f0;"><strong>Pendidikan</strong></td>
                    <td style="padding:6px 8px; border:1px solid #e2e8f0;">${bio.education || "-"}</td>
                    <td style="padding:6px 8px; background:#f8fafc; border:1px solid #e2e8f0;"><strong>Keterangan</strong></td>
                    <td style="padding:6px 8px; border:1px solid #e2e8f0;">${record.notes}</td>
                </tr>
            </table>

            <!-- Ringkasan Skor & Alat Tes -->
            <h3 style="font-size:14px; border-left:4px solid ${branding.primaryColor}; padding-left:10px; margin:0 0 8px;">2. Ringkasan Hasil Alat Tes (CFIT, Kostick & DISC)</h3>
            <table style="width:100%; border-collapse:collapse; margin-bottom:16px; font-size:12px;">
                <tr style="background:#f8fafc;">
                    <th style="padding:6px 8px; border:1px solid #e2e8f0; text-align:left;">Alat Tes</th>
                    <th style="padding:6px 8px; border:1px solid #e2e8f0; text-align:left;">Skor / Klasifikasi</th>
                    <th style="padding:6px 8px; border:1px solid #e2e8f0; text-align:left;">Interpretasi Singkat</th>
                </tr>
                <tr>
                    <td style="padding:6px 8px; border:1px solid #e2e8f0;"><strong>CFIT & Estimasi IQ</strong></td>
                    <td style="padding:6px 8px; border:1px solid #e2e8f0;">IQ ${record.iqScore || "-"} (CFIT: ${record.cfitScore || "-"})</td>
                    <td style="padding:6px 8px; border:1px solid #e2e8f0;">Klasifikasi: ${record.iqClass || "-"}</td>
                </tr>
                <tr>
                    <td style="padding:6px 8px; border:1px solid #e2e8f0;"><strong>Logika & Matematika</strong></td>
                    <td style="padding:6px 8px; border:1px solid #e2e8f0;">Logika: ${record.logicScore || "-"} | Mat: ${record.mathScore || "-"}</td>
                    <td style="padding:6px 8px; border:1px solid #e2e8f0;">Penalaran analitis & ketelitian data</td>
                </tr>
                <tr>
                    <td style="padding:6px 8px; border:1px solid #e2e8f0;"><strong>Kostick (Gaya Kerja)</strong></td>
                    <td style="padding:6px 8px; border:1px solid #e2e8f0;">Dominan: ${record.kostickDetail || "-"}</td>
                    <td style="padding:6px 8px; border:1px solid #e2e8f0;">L: ${record.kostickScores?.L ?? 0} | O: ${record.kostickScores?.O ?? 0} | A: ${record.kostickScores?.A ?? 0} | S: ${record.kostickScores?.S ?? 0}</td>
                </tr>
                <tr>
                    <td style="padding:6px 8px; border:1px solid #e2e8f0;"><strong>DISC Profile</strong></td>
                    <td style="padding:6px 8px; border:1px solid #e2e8f0;">Dominan: ${record.discDetail || "-"}</td>
                    <td style="padding:6px 8px; border:1px solid #e2e8f0;">D: ${record.discScores?.D ?? 0} | I: ${record.discScores?.I ?? 0} | S: ${record.discScores?.S ?? 0} | C: ${record.discScores?.C ?? 0}</td>
                </tr>
            </table>

            <!-- Grafik Hasil -->
            <h3 style="font-size:14px; border-left:4px solid ${branding.primaryColor}; padding-left:10px; margin:0 0 8px;">3. Grafik Profil DISC & Faktor Kostick</h3>
            <div style="display:flex; gap:12px; margin-bottom:18px;">
                <div style="flex:1; border:1px solid #e2e8f0; border-radius:8px; padding:6px; text-align:center;">
                    <img src="${discImgUrl}" style="width:100%; height:195px; object-fit:contain;">
                </div>
                <div style="flex:1; border:1px solid #e2e8f0; border-radius:8px; padding:6px; text-align:center;">
                    <img src="${aspectsImgUrl}" style="width:100%; height:195px; object-fit:contain;">
                </div>
            </div>

            <!-- Histori Durasi Subtes -->
            <h3 style="font-size:14px; border-left:4px solid ${branding.primaryColor}; padding-left:10px; margin:0 0 8px;">4. Histori Pengerjaan Subtes</h3>
            <table style="width:100%; border-collapse:collapse; margin-bottom:16px; font-size:11px;">
                <thead>
                    <tr style="background:#f8fafc;">
                        <th style="padding:6px 8px; border:1px solid #e2e8f0; text-align:left;">#</th>
                        <th style="padding:6px 8px; border:1px solid #e2e8f0; text-align:left;">Nama Subtes</th>
                        <th style="padding:6px 8px; border:1px solid #e2e8f0; text-align:left;">Mulai</th>
                        <th style="padding:6px 8px; border:1px solid #e2e8f0; text-align:left;">Selesai</th>
                        <th style="padding:6px 8px; border:1px solid #e2e8f0; text-align:left;">Durasi</th>
                    </tr>
                </thead>
                <tbody>${subtestRowsHtml}</tbody>
            </table>

            <!-- Foto Pelaksanaan -->
            <h3 style="font-size:14px; border-left:4px solid ${branding.primaryColor}; padding-left:10px; margin:0 0 8px;">5. Foto Pelaksanaan (Webcam Proctoring)</h3>
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:16px;">
                ${capturesHtml}
            </div>

            <!-- Test Log -->
            <h3 style="font-size:14px; border-left:4px solid ${branding.primaryColor}; padding-left:10px; margin:0 0 6px;">6. Test Log Aktivitas</h3>
            <ul style="font-size:11px; color:#334155; padding-left:18px; margin:0 0 16px;">
                ${logsHtml}
            </ul>

            <div style="border-top:1px solid #e2e8f0; padding-top:8px; font-size:10px; color:#94a3b8; text-align:center;">
                Dokumen Rahasia HRD — Dihasilkan otomatis oleh ${branding.companyName}.
            </div>
        </div>
    `;

    const tempContainer = document.createElement("div");
    tempContainer.innerHTML = reportHtml;
    const wrapper = document.getElementById("pdf-print-wrapper");
    wrapper.appendChild(tempContainer);

    const opt = {
        margin: 0.25,
        filename: `Laporan_Psikotes_${candidateDisplay.replace(/\s+/g, "_")}_${record.code}.pdf`,
        image: { type: "jpeg", quality: 0.95 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" }
    };

    html2pdf().set(opt).from(tempContainer.firstElementChild).save().then(() => {
        wrapper.removeChild(tempContainer);
    });
}

// ==========================================
// 7. KUSTOMISASI LOGO & LAYOUT WARNA HRD
// ==========================================
let tempLogoBase64 = null;

document.getElementById("custom-primary-color").addEventListener("input", (e) => {
    const color = e.target.value;
    document.getElementById("color-hex-label").innerText = color;
    document.getElementById("preview-custom-btn").style.backgroundColor = color;
    document.getElementById("preview-box-border").style.borderTopColor = color;
});

document.getElementById("custom-company-name").addEventListener("input", (e) => {
    document.getElementById("preview-custom-title").innerText = e.target.value || "Psikotes Online";
});

document.getElementById("custom-welcome-msg").addEventListener("input", (e) => {
    document.getElementById("preview-custom-desc").innerText = e.target.value || "Modul: CFIT • Logika • Matematika • Kostick • DISC";
});

document.getElementById("custom-logo-input").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 512 * 1024) {
        alert("Ukuran file logo maksimal 500KB agar sinkronisasi cepat!");
        return;
    }
    const reader = new FileReader();
    reader.onload = function(evt) {
        tempLogoBase64 = evt.target.result;
        const previewImg = document.getElementById("preview-custom-logo");
        previewImg.src = tempLogoBase64;
        previewImg.classList.remove("hidden");
    };
    reader.readAsDataURL(file);
});

async function saveBrandingSettings() {
    const currentBranding = getBrandingLocal();
    const updatedBranding = {
        companyName: document.getElementById("custom-company-name").value.trim() || "Psikotes Online",
        welcomeMsg: document.getElementById("custom-welcome-msg").value.trim() || "Modul: CFIT • Logika • Matematika • Kostick • DISC",
        primaryColor: document.getElementById("custom-primary-color").value,
        logoDataUrl: tempLogoBase64 !== null ? tempLogoBase64 : currentBranding.logoDataUrl
    };

    localStorage.setItem(DB_KEYS.BRANDING, JSON.stringify(updatedBranding));
    await cloudSet("branding", updatedBranding);
    applyBrandingToUI();
    alert("✅ Kustomisasi tampilan & logo berhasil disimpan!");
}

async function resetBrandingSettings() {
    localStorage.removeItem(DB_KEYS.BRANDING);
    tempLogoBase64 = "";
    await cloudSet("branding", null);
    applyBrandingToUI();
    alert("Tampilan dikembalikan ke pengaturan awal.");
}

function applyBrandingToUI() {
    const b = getBrandingLocal();
    document.documentElement.style.setProperty("--primary-color", b.primaryColor);

    document.getElementById("candidate-portal-title").innerText = b.companyName;
    document.getElementById("candidate-welcome-msg").innerText = b.welcomeMsg;
    document.getElementById("auth-company-name").innerText = b.companyName;
    document.getElementById("dash-company-title").innerText = b.companyName;
    document.getElementById("preview-custom-title").innerText = b.companyName;
    document.getElementById("preview-custom-desc").innerText = b.welcomeMsg;

    ["candidate-logo", "auth-logo", "dash-logo", "preview-custom-logo"].forEach(id => {
        const imgEl = document.getElementById(id);
        if (b.logoDataUrl) {
            imgEl.src = b.logoDataUrl;
            imgEl.classList.remove("hidden");
        } else {
            imgEl.classList.add("hidden");
        }
    });
}

// ==========================================
// 8. VALIDASI KODE AKSES KANDIDAT
// ==========================================
document.getElementById("btn-verify-code").addEventListener("click", verifyCandidateCode);

async function verifyCandidateCode() {
    const inputCode = document.getElementById("access-code-input").value.trim().toUpperCase();
    const feedback = document.getElementById("code-feedback-msg");
    const setupArea = document.getElementById("candidate-setup-area");

    if (!inputCode) {
        feedback.innerText = "❌ Harap masukkan kode akses dari HRD.";
        feedback.style.color = "#dc2626";
        return;
    }

    feedback.innerText = "⏳ Memeriksa kode...";
    feedback.style.color = "#475569";

    const codes = await getTestCodes();
    const found = codes.find(c => c.code === inputCode);

    if (!found) {
        feedback.innerText = "❌ Kode tes tidak valid atau tidak ditemukan!";
        feedback.style.color = "#dc2626";
        setupArea.classList.add("hidden");
        return;
    }

    if (found.status !== "unused") {
        feedback.innerText = `❌ Kode ${inputCode} sudah pernah digunakan (Status: ${found.status.toUpperCase()}).`;
        feedback.style.color = "#dc2626";
        setupArea.classList.add("hidden");
        return;
    }

    activeTestCodeObj = found;
    feedback.innerText = `✅ Kode Valid! Undangan untuk posisi: ${found.position}`;
    feedback.style.color = "#15803d";

    document.getElementById("access-code-input").disabled = true;
    document.getElementById("btn-verify-code").disabled = true;
    setupArea.classList.remove("hidden");

    if (found.targetName && found.targetName !== "Kandidat Umum") {
        document.getElementById("candidate-name").value = found.targetName;
    }
}

// ==========================================
// 9. WEBCAM PROCTORING, CAPTURE & ANTI-CHEAT
// ==========================================
let candidateName = "";
let webcamStream = null;
let isTestActive = false;
let isDisqualified = false;

let currentSectionIdx = 0;
let currentQuestionIdx = 0;
let timerInterval = null;
let timeRemaining = 0;
let darkFrameCount = 0;

let cfitScore = 0;
let logicScore = 0;
let mathScore = 0;
let kostickScores = { L: 0, O: 0, A: 0, S: 0 };
let discScores = { D: 0, I: 0, S: 0, C: 0 };

function addTestLog(eventText) {
    testLogs.push({
        time: new Date().toLocaleString("id-ID"),
        event: eventText
    });
}

function finalizeCurrentSubtestHistory() {
    if (!sectionStartTime) return;
    const endTime = new Date();
    const diffSec = Math.max(1, Math.round((endTime - sectionStartTime) / 1000));
    const mins = Math.floor(diffSec / 60);
    const secs = diffSec % 60;
    const secObj = testSections[currentSectionIdx];

    subtestHistory.push({
        name: secObj ? secObj.title : "Subtes",
        start: sectionStartTime.toLocaleTimeString("id-ID"),
        end: endTime.toLocaleTimeString("id-ID"),
        duration: `${mins} menit ${secs} detik`
    });
}

document.getElementById("btn-enable-cam").addEventListener("click", async () => {
    try {
        webcamStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        document.getElementById("preview-webcam").srcObject = webcamStream;
        document.getElementById("webcam").srcObject = webcamStream;
        document.getElementById("camera-status-msg").innerText = "✅ Kamera Terdeteksi & Siap!";
        document.getElementById("camera-status-msg").style.color = "green";
        document.getElementById("btn-start-test").disabled = false;
    } catch (err) {
        alert("Gagal mengakses kamera! Anda WAJIB mengizinkan akses webcam untuk mengikuti psikotes.");
    }
});

function captureCandidateSnapshot(label) {
    try {
        const video = document.getElementById("webcam");
        if (!video || video.readyState < 2) return;

        const canvas = document.getElementById("motion-canvas");
        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        const imgData = canvas.toDataURL("image/jpeg", 0.55);
        candidateCaptures.push({
            label: label,
            time: new Date().toLocaleTimeString("id-ID"),
            img: imgData
        });

        if (candidateCaptures.length > 5) {
            candidateCaptures.splice(1, 1);
        }
    } catch (e) {
        console.warn("Gagal capture kamera:", e);
    }
}

function startCameraMonitoring() {
    const video = document.getElementById("webcam");
    const canvas = document.getElementById("motion-canvas");
    const ctx = canvas.getContext("2d");

    setInterval(() => {
        if (!isTestActive || isDisqualified) return;

        const videoTrack = webcamStream.getVideoTracks()[0];
        if (!videoTrack || !videoTrack.enabled || videoTrack.readyState === "ended") {
            triggerDisqualification("Kamera dimatikan atau terputus saat ujian berlangsung.");
            return;
        }

        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const frame = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let totalBrightness = 0;

        for (let i = 0; i < frame.length; i += 4) {
            totalBrightness += (frame[i] + frame[i + 1] + frame[i + 2]) / 3;
        }
        const avgBrightness = totalBrightness / (frame.length / 4);

        if (avgBrightness < 15) {
            darkFrameCount++;
            document.getElementById("warning-text").innerText = "⚠️ Wajah tidak terlihat / Kamera gelap!";
            if (darkFrameCount >= 5) {
                triggerDisqualification("Kamera tertutup atau ruangan terlalu gelap.");
            }
        } else {
            darkFrameCount = 0;
            document.getElementById("warning-text").innerText = "";
        }
    }, 1000);
}

function activateAntiCheat() {
    document.addEventListener("visibilitychange", () => {
        if (document.hidden && isTestActive && !isDisqualified) {
            addTestLog("Pelanggaran: Berpindah tab / meminimalkan browser");
            triggerDisqualification("Berpindah tab atau meminimalkan browser!");
        }
    });

    window.addEventListener("blur", () => {
        if (isTestActive && !isDisqualified) {
            addTestLog("Pelanggaran: Keluar dari fokus jendela ujian");
            triggerDisqualification("Keluar dari jendela ujian / membuka aplikasi lain!");
        }
    });

    document.addEventListener("fullscreenchange", () => {
        if (!document.fullscreenElement && isTestActive && !isDisqualified) {
            addTestLog("Pelanggaran: Keluar dari mode Layar Penuh");
            triggerDisqualification("Keluar dari mode Layar Penuh (Fullscreen)!");
        }
    });

    document.addEventListener("contextmenu", e => {
        if (isTestActive) {
            e.preventDefault();
            addTestLog("Percobaan klik kanan diblokir");
        }
    });

    document.addEventListener("keydown", e => {
        if (isTestActive && (e.ctrlKey || e.altKey || e.metaKey || e.key === "F12")) {
            e.preventDefault();
            addTestLog(`Shortcut/tombol diblokir (${e.key})`);
        }
    });
}

async function updateCodeStatusInDB(status, detailsObj) {
    if (!activeTestCodeObj) return;
    const codes = await getTestCodes();
    const idx = codes.findIndex(c => c.code === activeTestCodeObj.code);
    if (idx !== -1) {
        codes[idx] = {
            ...codes[idx],
            status: status,
            actualCandidateName: candidateName,
            biodata: candidateBiodata,
            captures: candidateCaptures,
            subtestHistory: subtestHistory,
            testLogs: testLogs,
            ...detailsObj
        };
        await saveTestCodes(codes);
    }
}

async function triggerDisqualification(reason) {
    if (isDisqualified) return;
    isDisqualified = true;
    isTestActive = false;
    clearInterval(timerInterval);
    finalizeCurrentSubtestHistory();
    captureCandidateSnapshot("Saat Pelanggaran");

    if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
    }

    const timeNow = new Date().toLocaleString("id-ID");
    await updateCodeStatusInDB("failed", {
        resultSummary: "DISKUALIFIKASI",
        discDetail: "GAGAL",
        kostickDetail: "GAGAL",
        cfitScore: "-",
        logicScore: "-",
        mathScore: "-",
        iqScore: "-",
        iqClass: "Tidak Lolos",
        notes: `Gagal (${timeNow}): ${reason}`
    });

    document.getElementById("test-screen").classList.add("hidden");
    document.getElementById("proctor-box").classList.add("hidden");
    document.getElementById("disqualified-screen").classList.remove("hidden");

    document.getElementById("disqualify-reason").innerText = reason;
    document.getElementById("dq-code").innerText = activeTestCodeObj ? activeTestCodeObj.code : "-";
    document.getElementById("dq-name").innerText = candidateName;
    document.getElementById("dq-time").innerText = timeNow;
}

// ==========================================
// 10. ALUR UJIAN & PENILAIAN KANDIDAT
// ==========================================
document.getElementById("btn-start-test").addEventListener("click", () => {
    if (!activeTestCodeObj) {
        alert("Kode akses belum diverifikasi!");
        return;
    }

    candidateName = document.getElementById("candidate-name").value.trim();
    const phone = document.getElementById("candidate-phone").value.trim();
    const email = document.getElementById("candidate-email").value.trim();
    const education = document.getElementById("candidate-education").value.trim();

    if (!candidateName || !phone || !email) {
        alert("Harap lengkapi Nama Lengkap, Nomor HP, dan Email terlebih dahulu.");
        return;
    }

    candidateBiodata = { phone, email, education };
    subtestHistory = [];
    testLogs = [];
    candidateCaptures = [];
    addTestLog("Mulai mengerjakan psikotes");

    document.documentElement.requestFullscreen().then(async () => {
        document.getElementById("start-screen").classList.add("hidden");
        document.getElementById("test-screen").classList.remove("hidden");
        document.getElementById("proctor-box").classList.remove("hidden");

        setTimeout(() => captureCandidateSnapshot("Mulai Tes"), 700);

        await updateCodeStatusInDB("ongoing", {
            resultSummary: "Sedang Mengerjakan...",
            notes: `Dimulai pada ${new Date().toLocaleString("id-ID")}`
        });

        isTestActive = true;
        activateAntiCheat();
        startCameraMonitoring();
        loadSection(0);
    }).catch(() => {
        alert("Browser menolak mode Layar Penuh. Pastikan Anda mengizinkannya.");
    });
});

function loadSection(secIdx) {
    if (secIdx > 0) {
        finalizeCurrentSubtestHistory();
    }

    currentSectionIdx = secIdx;
    currentQuestionIdx = 0;
    sectionStartTime = new Date();
    const section = testSections[secIdx];

    if (secIdx === 1) captureCandidateSnapshot("Tes Logika");
    if (secIdx === 3) captureCandidateSnapshot("Tes Kostick");
    if (secIdx === 4) captureCandidateSnapshot("Tes DISC");

    document.getElementById("section-badge").innerText = section.badge;
    document.getElementById("section-title").innerText = section.title;

    startTimer(section.duration);
    renderQuestion();
}

function startTimer(seconds) {
    clearInterval(timerInterval);
    timeRemaining = seconds;
    updateTimerDisplay();

    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            nextSectionOrFinish();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const mins = Math.floor(timeRemaining / 60).toString().padStart(2, "0");
    const secs = (timeRemaining % 60).toString().padStart(2, "0");
    document.getElementById("timer").innerText = `${mins}:${secs}`;
}

function renderQuestion() {
    const section = testSections[currentSectionIdx];
    const qObj = section.questions[currentQuestionIdx];
    const container = document.getElementById("question-container");

    const progress = (currentQuestionIdx / section.questions.length) * 100;
    document.getElementById("progress-fill").style.width = `${progress}%`;

    let html = `<div class="question-text">${currentQuestionIdx + 1}. ${qObj.q}</div>`;
    qObj.options.forEach((opt, idx) => {
        const label = typeof opt === "string" ? opt : opt.text;
        html += `
            <label class="option-item">
                <input type="radio" name="answer" value="${idx}">
                ${label}
            </label>
        `;
    });

    container.innerHTML = html;

    const btnNext = document.getElementById("btn-next");
    if (currentQuestionIdx === section.questions.length - 1) {
        btnNext.innerText = currentSectionIdx === testSections.length - 1 ? "Selesai & Kirim Jawaban" : "Lanjut ke Bagian Berikutnya →";
    } else {
        btnNext.innerText = "Soal Berikutnya →";
    }
}

document.getElementById("btn-next").addEventListener("click", () => {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) {
        alert("Pilih salah satu jawaban terlebih dahulu!");
        return;
    }

    const ansIdx = parseInt(selected.value);
    const section = testSections[currentSectionIdx];
    const qObj = section.questions[currentQuestionIdx];

    if (section.id === "cfit" && ansIdx === qObj.answer) {
        cfitScore++;
    } else if (section.id === "logic" && ansIdx === qObj.answer) {
        logicScore++;
    } else if (section.id === "math" && ansIdx === qObj.answer) {
        mathScore++;
    } else if (section.id === "kostick") {
        const factor = qObj.options[ansIdx].factor;
        kostickScores[factor]++;
    } else if (section.id === "disc") {
        const trait = qObj.options[ansIdx].trait;
        discScores[trait]++;
    }

    if (currentQuestionIdx < section.questions.length - 1) {
        currentQuestionIdx++;
        renderQuestion();
    } else {
        nextSectionOrFinish();
    }
});

function nextSectionOrFinish() {
    if (currentSectionIdx < testSections.length - 1) {
        loadSection(currentSectionIdx + 1);
    } else {
        finishTest();
    }
}

function getIQClassification(iq) {
    if (iq >= 130) return "Very Superior / Tinggi";
    if (iq >= 115) return "High Average / Di Atas Rata-Rata";
    if (iq >= 90) return "Average / Cukup";
    if (iq >= 80) return "Low Average / Perlu Pengembangan";
    return "Borderline / Perlu Pembinaan";
}

async function finishTest() {
    isTestActive = false;
    clearInterval(timerInterval);
    finalizeCurrentSubtestHistory();
    captureCandidateSnapshot("Selesai Tes");
    addTestLog("Selesai mengerjakan seluruh rangkaian tes");

    if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
    }

    document.getElementById("test-screen").classList.add("hidden");
    document.getElementById("proctor-box").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");

    const dominantDisc = Object.keys(discScores).reduce((a, b) => discScores[a] > discScores[b] ? a : b);
    const discDescriptions = {
        D: "Dominance (Tegas & Berorientasi Hasil)",
        I: "Influence (Komunikatif & Persuasif)",
        S: "Steadiness (Stabil & Kooperatif)",
        C: "Compliance (Teliti & Sistematis)"
    };

    const dominantKostick = Object.keys(kostickScores).reduce((a, b) => kostickScores[a] > kostickScores[b] ? a : b);
    const kostickDescriptions = {
        L: "Leadership (Kepemimpinan & Arahan)",
        O: "Orderliness (Keteraturan & Prosedur)",
        A: "Achievement (Dorongan Berprestasi)",
        S: "Social Care (Relasi & Kerja Tim)"
    };

    const estimatedIQ = 80 + (cfitScore * 8) + (logicScore * 4) + (mathScore * 3);
    const iqClass = getIQClassification(estimatedIQ);
    const cfitText = `${cfitScore}/${testSections[0].questions.length}`;
    const logicText = `${logicScore}/${testSections[1].questions.length}`;
    const mathText = `${mathScore}/${testSections[2].questions.length}`;
    const codeStr = activeTestCodeObj ? activeTestCodeObj.code : "-";

    const summaryForHRD = `IQ: ${estimatedIQ} | Kostick: ${dominantKostick} | DISC: ${dominantDisc}`;
    await updateCodeStatusInDB("completed", {
        resultSummary: summaryForHRD,
        discDetail: dominantDisc,
        discScores: discScores,
        kostickDetail: dominantKostick,
        kostickScores: kostickScores,
        cfitScore: cfitText,
        logicScore: logicText,
        mathScore: mathText,
        iqScore: estimatedIQ,
        iqClass: iqClass,
        notes: `Selesai pada ${new Date().toLocaleString("id-ID")}`
    });

    document.getElementById("res-name").innerText = candidateName;
    document.getElementById("res-code").innerText = codeStr;
    document.getElementById("res-iq").innerText = estimatedIQ;
    document.getElementById("res-iq-class").innerText = iqClass;
    document.getElementById("res-disc").innerText = dominantDisc;
    document.getElementById("res-disc-desc").innerText = discDescriptions[dominantDisc];
    document.getElementById("res-kostick").innerText = dominantKostick;
    document.getElementById("res-kostick-desc").innerText = kostickDescriptions[dominantKostick];
    document.getElementById("res-logic-math").innerText = `Log ${logicText} • Mat ${mathText}`;
}