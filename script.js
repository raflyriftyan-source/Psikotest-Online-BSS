// ==========================================
// 0. KONFIGURASI CLOUD DATABASE (FIREBASE) & SUPER ADMIN
// ==========================================
const FIREBASE_DB_URL = "https://psikotest-bara-sangray-default-rtdb.asia-southeast1.firebasedatabase.app";

const SUPER_ADMIN_EMAIL = "rafly.riftyan@gmail.com";
const SUPER_ADMIN_PASS = "321321ab";

function normalizeEmail(raw) {
    return (raw || "").trim().toLowerCase();
}

function isSuperAdminEmail(email) {
    const clean = normalizeEmail(email);
    return clean === SUPER_ADMIN_EMAIL || clean === `${SUPER_ADMIN_EMAIL}.com`;
}

function getCandidateBaseUrl() {
    const cleanPath = window.location.pathname.replace(/\/hrd\.html$/i, "/index.html");
    const finalPath = cleanPath.endsWith("/") ? cleanPath + "index.html" : cleanPath;
    return window.location.origin + finalPath;
}

function isCodeOwner(item, currentHRD) {
    if (!item || !currentHRD) return false;
    const ownerEmail = normalizeEmail(item.createdByEmail || "");
    const userEmail = normalizeEmail(currentHRD.email || "");
    if (ownerEmail && userEmail) {
        return ownerEmail === userEmail;
    }
    return (item.createdBy || "").trim().toLowerCase() === (currentHRD.name || "").trim().toLowerCase();
}

// ==========================================
// 1. BANK SOAL PSIKOTES (CFIT, LOGIKA, MAT, KOSTICK, DISC)
// ==========================================
const testSections = [
    {
        id: "cfit",
        badge: "Bagian 1/6: Kognitif Non-Verbal",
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
        badge: "Bagian 2/6: Penalaran",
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
        id: "pauli",
        badge: "Bagian 3/6: Kecepatan & Ketahanan",
        title: "Tes Pauli (Tes Koran - Penjumlahan Angka)",
        duration: 299,
        cols: 13,
        rows: 16,
        questions: []
    },
    {
        id: "math",
        badge: "Bagian 4/6: Ketelitian & Ketangkasan",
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
        badge: "Bagian 5/6: Gaya Kerja",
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
        badge: "Bagian 6/6: Kepribadian",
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
    BRANDING: "psikotes_branding",
    ACTIVE_PRESENCE: "psikotes_active_presence",
    CHAT_MESSAGES: "psikotes_hrd_chat",
    QUOTA_CONFIG: "psikotes_quota_config"
};

async function getQuotaConfig() {
    const cloudQuota = await cloudGet("quota_config");
    if (cloudQuota && typeof cloudQuota.totalQuota === "number") {
        localStorage.setItem(DB_KEYS.QUOTA_CONFIG, JSON.stringify(cloudQuota));
        return cloudQuota;
    }
    const localQuota = JSON.parse(localStorage.getItem(DB_KEYS.QUOTA_CONFIG));
    if (localQuota && typeof localQuota.totalQuota === "number") {
        return localQuota;
    }
    const defaultQuota = { totalQuota: 0, updatedAt: new Date().toLocaleString("id-ID"), updatedBy: "System" };
    localStorage.setItem(DB_KEYS.QUOTA_CONFIG, JSON.stringify(defaultQuota));
    return defaultQuota;
}

async function saveQuotaConfig(quotaObj) {
    localStorage.setItem(DB_KEYS.QUOTA_CONFIG, JSON.stringify(quotaObj));
    await cloudSet("quota_config", quotaObj);
}

function computeQuotaMetrics(quotaConfig, codes) {
    const totalQuota = Math.max(0, Number(quotaConfig?.totalQuota || 0));
    const list = Array.isArray(codes) ? codes : [];
    const persistedCompleted = Math.max(0, Number(quotaConfig?.consumedCompletedCount || 0));
    const currentCompleted = list.filter(c => c.status === "completed").length;
    const completedCount = Math.max(persistedCompleted, currentCompleted);
    const activeNonCompletedCount = list.filter(c => {
        if (c.status === "completed") return false;
        const eff = (c.status === "unused" && isCodeExpired(c)) ? "expired" : c.status;
        return eff === "unused" || eff === "ongoing" || eff === "failed" || eff === "expired";
    }).length;
    const remainingQuota = Math.max(0, totalQuota - completedCount - activeNonCompletedCount);
    return { totalQuota, completedCount, activeNonCompletedCount, remainingQuota };
}

async function refreshQuotaUI(existingCodes = null) {
    const quotaCfg = await getQuotaConfig();
    const codes = Array.isArray(existingCodes) ? existingCodes : await getTestCodes();
    const m = computeQuotaMetrics(quotaCfg, codes);

    const remEl = document.getElementById("quota-remaining-display");
    const brkEl = document.getElementById("quota-breakdown-display");
    if (remEl) remEl.innerText = m.remainingQuota;
    if (brkEl) brkEl.innerText = `Total: ${m.totalQuota} • Terpakai Permanen: ${m.completedCount} • Aktif/Pending: ${m.activeNonCompletedCount}`;

    const badgeEl = document.getElementById("admin-quota-badge");
    if (badgeEl) badgeEl.innerText = `Sisa Kuota: ${m.remainingQuota}`;

    const tEl = document.getElementById("quota-stat-total");
    const cEl = document.getElementById("quota-stat-completed");
    const aEl = document.getElementById("quota-stat-active");
    const rEl = document.getElementById("quota-stat-remaining");
    if (tEl) tEl.innerText = m.totalQuota;
    if (cEl) cEl.innerText = m.completedCount;
    if (aEl) aEl.innerText = m.activeNonCompletedCount;
    if (rEl) rEl.innerText = m.remainingQuota;
}

async function adjustQuotaByAdmin(action) {
    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    if (!currentHRD || !isSuperAdminEmail(currentHRD.email)) {
        alert("Hanya Super Admin yang dapat menambah atau mengurangi kuota psikotes!");
        return;
    }

    const amount = parseInt(document.getElementById("quota-adjust-amount")?.value || "0", 10);
    if (Number.isNaN(amount) || amount <= 0) {
        alert("Masukkan jumlah kuota minimal 1.");
        return;
    }

    
    const codes = await getTestCodes();
    const quotaCfg = await getQuotaConfig();
    const m = computeQuotaMetrics(quotaCfg, codes);

    let nextTotal = m.totalQuota;
    if (action === "add") {
        nextTotal = m.totalQuota + amount;
    } else {
        const minAllowedTotal = m.completedCount + m.activeNonCompletedCount;
        nextTotal = m.totalQuota - amount;
        if (nextTotal < minAllowedTotal) {
            alert(`Tidak bisa mengurangi kuota di bawah jumlah kode yang sudah berjalan/selesai (${minAllowedTotal}).`);
            return;
        }
    }

    const updated = {
        totalQuota: nextTotal,
        updatedAt: new Date().toLocaleString("id-ID"),
        updatedBy: currentHRD.name
    };
    await saveQuotaConfig(updated);
    await recordAccessLog(
        currentHRD.name,
        currentHRD.email,
        `${action === "add" ? "Tambah" : "Kurangi"} kuota psikotes ${amount} (Total: ${nextTotal})`
    );

    await refreshQuotaUI(codes);
    alert(action === "add"
        ? `✅ Berhasil menambah ${amount} kuota. Total kuota kini ${nextTotal}.`
        : `✅ Berhasil mengurangi ${amount} kuota. Total kuota kini ${nextTotal}.`);
}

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

function ensureDefaultSuperAdmin(users) {
    const exists = users.some(u => isSuperAdminEmail(u.email));
    if (!exists) {
        users.unshift({
            id: 1,
            name: "Rafly Riftyandika (Super Admin)",
            company: "PT Bara Sangray Sehati",
            email: SUPER_ADMIN_EMAIL,
            password: SUPER_ADMIN_PASS,
            role: "super_admin",
            verified: true,
            approved: true
        });
    }
    return users;
}

async function getHRDUsers() {
    const cloudData = await cloudGet("hrd_users");
    let users = Array.isArray(cloudData)
        ? cloudData
        : (JSON.parse(localStorage.getItem(DB_KEYS.HRD_USERS)) || []);
    users = ensureDefaultSuperAdmin(users);
    localStorage.setItem(DB_KEYS.HRD_USERS, JSON.stringify(users));
    return users;
}

async function saveHRDUsers(users) {
    const cleanUsers = ensureDefaultSuperAdmin(users);
    localStorage.setItem(DB_KEYS.HRD_USERS, JSON.stringify(cleanUsers));
    await cloudSet("hrd_users", cleanUsers);
}

async function getLoginLogs() {
    const cloudData = await cloudGet("login_logs");
    if (cloudData && Array.isArray(cloudData)) {
        localStorage.setItem(DB_KEYS.LOGIN_LOGS, JSON.stringify(cloudData));
        return cloudData;
    }
    return JSON.parse(localStorage.getItem(DB_KEYS.LOGIN_LOGS)) || [];
}

async function recordAccessLog(userName, userEmail, activityText) {
    const logs = await getLoginLogs();
    const browserInfo = navigator.userAgent.includes("Chrome") ? "Chrome" :
                        navigator.userAgent.includes("Edg") ? "Edge" :
                        navigator.userAgent.includes("Firefox") ? "Firefox" : "Browser";
    logs.unshift({
        time: new Date().toLocaleString("id-ID"),
        name: userName || "Pengunjung / Kandidat",
        email: userEmail || "Portal Publik",
        activity: `${activityText} • ${browserInfo}`
    });
    if (logs.length > 80) logs.pop();
    localStorage.setItem(DB_KEYS.LOGIN_LOGS, JSON.stringify(logs));
    await cloudSet("login_logs", logs);
}

async function getTestCodes() {
    const localRaw = JSON.parse(localStorage.getItem(DB_KEYS.TEST_CODES));
    const localCodes = Array.isArray(localRaw) ? localRaw : [];
    const cloudData = await cloudGet("test_codes");
    if (Array.isArray(cloudData)) {
        if (cloudData.length === 0 && localCodes.length > 0) {
            return localCodes;
        }
        localStorage.setItem(DB_KEYS.TEST_CODES, JSON.stringify(cloudData));
        return cloudData;
    }
    return localCodes;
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
        companyName: "PT Bara Sangray Sehati",
        welcomeMsg: "Modul: CFIT • Logika • Matematika • Kostick • DISC",
        primaryColor: "#ea580c",
        logoDataUrl: ""
    };
}

// ==========================================
// 3. PELACAKAN REAL-TIME AKSES WEB & CHAT HRD
// ==========================================
const sessionId = "sess_" + Math.random().toString(36).substring(2, 10);

async function heartbeatPresence() {
    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    const urlParams = new URLSearchParams(window.location.search);
    const hasInvite = Boolean(urlParams.get("code"));

    let actorName = "Kandidat / Pengunjung";
    let actorRole = hasInvite ? "Kandidat (Via Link)" : "Portal Publik";

    if (currentHRD) {
        actorName = currentHRD.name;
        actorRole = isSuperAdminEmail(currentHRD.email) ? "Super Admin HRD" : "Staf HRD";
    }

    const cloudPresence = await cloudGet("active_presence");
    const mapPresence = (cloudPresence && typeof cloudPresence === "object")
        ? cloudPresence
        : (JSON.parse(localStorage.getItem(DB_KEYS.ACTIVE_PRESENCE)) || {});

    mapPresence[sessionId] = {
        name: actorName,
        role: actorRole,
        lastSeen: Date.now(),
        lastSeenText: new Date().toLocaleTimeString("id-ID")
    };

    const cutoff = Date.now() - (3 * 60 * 1000);
    Object.keys(mapPresence).forEach(k => {
        if (mapPresence[k].lastSeen < cutoff) delete mapPresence[k];
    });

    localStorage.setItem(DB_KEYS.ACTIVE_PRESENCE, JSON.stringify(mapPresence));
    await cloudSet("active_presence", mapPresence);

    const dashVisible = !document.getElementById("hrd-dashboard-screen").classList.contains("hidden");
    const rtTabVisible = !document.getElementById("dash-tab-realtime").classList.contains("hidden");
    if (dashVisible && rtTabVisible) {
        renderRealtimeAccessList(mapPresence);
    }
}

async function renderRealtimeAccessList(existingMap = null) {
    const ul = document.getElementById("realtime-access-list");
    if (!ul) return;

    let mapPresence = existingMap;
    if (!mapPresence) {
        const cloudPresence = await cloudGet("active_presence");
        mapPresence = (cloudPresence && typeof cloudPresence === "object")
            ? cloudPresence
            : (JSON.parse(localStorage.getItem(DB_KEYS.ACTIVE_PRESENCE)) || {});
    }

    const cutoff = Date.now() - (3 * 60 * 1000);
    const activeEntries = Object.values(mapPresence).filter(p => p.lastSeen >= cutoff);

    if (activeEntries.length === 0) {
        ul.innerHTML = `<li class="muted">Tidak ada sesi aktif terdeteksi.</li>`;
        return;
    }

    ul.innerHTML = activeEntries.map(p => `
        <li>
            <div>
                <span class="online-dot"></span>
                <strong>${p.name}</strong> <small class="muted">(${p.role})</small>
            </div>
            <small class="muted">Aktif: ${p.lastSeenText}</small>
        </li>
    `).join("");
}

async function getChatMessages() {
    const cloudChat = await cloudGet("hrd_chat");
    if (cloudChat && Array.isArray(cloudChat)) {
        localStorage.setItem(DB_KEYS.CHAT_MESSAGES, JSON.stringify(cloudChat));
        return cloudChat;
    }
    return JSON.parse(localStorage.getItem(DB_KEYS.CHAT_MESSAGES)) || [];
}

async function renderChatMessages() {
    const box = document.getElementById("chat-messages-box");
    if (!box) return;
    const msgs = await getChatMessages();

    if (msgs.length === 0) {
        box.innerHTML = `<div class="muted" style="text-align:center; margin-top:80px;">Belum ada pesan chat singkat tim HRD.</div>`;
        return;
    }

    box.innerHTML = msgs.map(m => `
        <div class="chat-bubble">
            <div class="chat-meta">
                <strong>${m.sender}</strong>
                <span>${m.time}</span>
            </div>
            <div>${m.text}</div>
        </div>
    `).join("");
    box.scrollTop = box.scrollHeight;
}

document.getElementById("form-hrd-chat").addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = document.getElementById("chat-message-input");
    const text = input.value.trim();
    if (!text) return;

    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    const senderName = currentHRD ? currentHRD.name : "HRD";

    const msgs = await getChatMessages();
    msgs.push({
        sender: senderName,
        text: text,
        time: new Date().toLocaleTimeString("id-ID")
    });
    if (msgs.length > 60) msgs.shift();

    localStorage.setItem(DB_KEYS.CHAT_MESSAGES, JSON.stringify(msgs));
    await cloudSet("hrd_chat", msgs);

    input.value = "";
    await renderChatMessages();
});

// ==========================================
// 4. INISIALISASI HALAMAN & ROUTING URL
// ==========================================
let activeTestCodeObj = null;
let latestGeneratedLink = "";
let candidateCaptures = [];
let subtestHistory = [];
let testLogs = [];
let sectionStartTime = null;
let candidateBiodata = {};

window.addEventListener("DOMContentLoaded", async () => {
    await getHRDUsers();
    await loadBrandingFromCloud();
    applyBrandingToUI();

    const portalMode = window.PORTAL_MODE || "auto";
    const urlParams = new URLSearchParams(window.location.search);
    const inviteCode = urlParams.get("code");

    if (portalMode === "hrd") {
        const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
        if (currentHRD) {
            await recordAccessLog(currentHRD.name, currentHRD.email, "Melanjutkan sesi dashboard");
            openHRDDashboard(currentHRD);
        } else {
            await recordAccessLog("Pengunjung", "Portal HRD", "Mengakses halaman login HRD");
            showHRDPortal();
        }
    } else if (portalMode === "candidate") {
        if (inviteCode) {
            await recordAccessLog("Kandidat", inviteCode.toUpperCase(), "Membuka link undangan tes");
            showCandidateGate();
            document.getElementById("access-code-input").value = inviteCode.toUpperCase();
            await verifyCandidateCode();
        } else {
            await recordAccessLog("Pengunjung", "Portal Kandidat", "Mengakses halaman kandidat");
            showCandidateGate();
        }
    } else if (inviteCode) {
        await recordAccessLog("Kandidat", inviteCode.toUpperCase(), "Membuka link undangan tes");
        showCandidateGate();
        document.getElementById("access-code-input").value = inviteCode.toUpperCase();
        await verifyCandidateCode();
    } else {
        const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
        if (currentHRD) {
            await recordAccessLog(currentHRD.name, currentHRD.email, "Melanjutkan sesi dashboard");
            openHRDDashboard(currentHRD);
        } else {
            await recordAccessLog("Pengunjung", "Portal Publik", "Mengakses halaman portal");
            showCandidateGate();
        }
    }

    await heartbeatPresence();

    const allScreensHidden = ["hrd-auth-screen", "hrd-dashboard-screen", "start-screen", "test-screen", "disqualified-screen", "result-screen"]
        .every(id => document.getElementById(id)?.classList.contains("hidden"));
    if (allScreensHidden) {
        document.getElementById("start-screen")?.classList.remove("hidden");
    }

    let isSyncTickRunning = false;
    setInterval(async () => {
        if (isSyncTickRunning) return;
        isSyncTickRunning = true;
        try {
            await heartbeatPresence();
            const dashScreen = document.getElementById("hrd-dashboard-screen");
            if (!dashScreen || dashScreen.classList.contains("hidden")) return;

            const codesVisible = !document.getElementById("dash-tab-codes")?.classList.contains("hidden");
            const rtVisible = !document.getElementById("dash-tab-realtime")?.classList.contains("hidden");
            const roomModalOpen = !document.getElementById("room-detail-modal")?.classList.contains("hidden");

            if (codesVisible && !roomModalOpen) {
                await renderCodeHistory();
            }
            if (rtVisible) {
                await renderChatMessages();
                await renderPendingApprovals();
                await renderRegisteredAccounts();
                await renderLoginHistory();
            }
        } finally {
            isSyncTickRunning = false;
        }
    }, 8000);
});

function hideAllScreens() {
    ["hrd-auth-screen", "hrd-dashboard-screen", "start-screen", "test-screen", "disqualified-screen", "result-screen"]
        .forEach(id => {
            const el = document.getElementById(id);
            if (el) el.classList.add("hidden");
        });
}

function showCandidateGate() {
    hideAllScreens();
    const startScreen = document.getElementById("start-screen");
    if (startScreen) {
        startScreen.classList.remove("hidden");
    }
}

function showHRDPortal() {
    hideAllScreens();
    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    if (currentHRD) {
        openHRDDashboard(currentHRD);
    } else {
        switchAuthTab("login");
        document.getElementById("hrd-auth-screen")?.classList.remove("hidden");
    }
}

// ==========================================
// 5. LOGIN, SIGN UP & KONFIRMASI SUPER ADMIN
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

    const name = document.getElementById("signup-name").value.trim();
    const company = document.getElementById("signup-company").value.trim();
    const email = normalizeEmail(document.getElementById("signup-email").value);
    const password = document.getElementById("signup-password").value;

    const users = await getHRDUsers();
    if (users.some(u => normalizeEmail(u.email) === email || isSuperAdminEmail(email))) {
        alert("Email tersebut sudah terdaftar atau sedang menunggu konfirmasi Super Admin.");
        return;
    }

    btn.disabled = true;
    btn.innerText = "Mengirim Pengajuan...";

    const newUser = {
        id: Date.now(),
        name,
        company,
        email,
        password,
        role: "staff_hrd",
        verified: true,
        approved: false,
        registeredAt: new Date().toLocaleString("id-ID")
    };

    users.push(newUser);
    await saveHRDUsers(users);
    await recordAccessLog(newUser.name, newUser.email, "Mengajukan pendaftaran akun (Menunggu Konfirmasi)");

    btn.disabled = false;
    btn.innerText = "Ajukan Pendaftaran Akun";
    document.getElementById("form-signup").reset();
    switchAuthTab("login");

    alert("Pendaftaran berhasil dikirim! Akun Anda menunggu konfirmasi dari Super Admin sebelum bisa login ke dashboard.");
});

document.getElementById("form-login").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("btn-login-submit");
    btn.disabled = true;
    btn.innerText = "Memverifikasi...";

    const email = normalizeEmail(document.getElementById("login-email").value);
    const password = document.getElementById("login-password").value;

    const users = await getHRDUsers();
    const foundUser = users.find(u => {
        const uEmail = normalizeEmail(u.email);
        const matchSuper = isSuperAdminEmail(email) && isSuperAdminEmail(uEmail);
        return (uEmail === email || matchSuper) && u.password === password;
    });

    if (!foundUser) {
        alert("Email atau password HRD salah, atau pendaftaran Anda ditolak/dihapus oleh Super Admin!");
        btn.disabled = false;
        btn.innerText = "Masuk ke Dashboard";
        return;
    }

    if (!isSuperAdminEmail(foundUser.email) && foundUser.approved === false) {
        alert("Akun Anda masih MENUNGGU KONFIRMASI dari Super Admin. Silakan hubungi Super Admin agar pendaftaran disetujui.");
        btn.disabled = false;
        btn.innerText = "Masuk ke Dashboard";
        return;
    }

    const roleLabel = isSuperAdminEmail(foundUser.email) ? "Super Admin" : "Staf HRD";
    await recordAccessLog(foundUser.name, foundUser.email, `Login Berhasil (${roleLabel})`);
    localStorage.setItem(DB_KEYS.CURRENT_HRD, JSON.stringify(foundUser));

    btn.disabled = false;
    btn.innerText = "Masuk ke Dashboard";
    openHRDDashboard(foundUser);
});

async function logoutHRD() {
    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    if (currentHRD) {
        await recordAccessLog(currentHRD.name, currentHRD.email, "Logout dari Dashboard");
    }
    localStorage.removeItem(DB_KEYS.CURRENT_HRD);
    await heartbeatPresence();
    showHRDPortal();
}

async function approvePendingAccount(emailToApprove) {
    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    if (!currentHRD || !isSuperAdminEmail(currentHRD.email)) {
        alert("Hanya Super Admin yang berhak mengonfirmasi pendaftaran akun!");
        return;
    }

    const users = await getHRDUsers();
    const idx = users.findIndex(u => normalizeEmail(u.email) === normalizeEmail(emailToApprove));
    if (idx === -1) return;

    users[idx].approved = true;
    users[idx].approvedAt = new Date().toLocaleString("id-ID");
    await saveHRDUsers(users);
    await recordAccessLog(currentHRD.name, currentHRD.email, `Menyetujui pendaftaran akun ${emailToApprove}`);

    await renderPendingApprovals();
    await renderRegisteredAccounts();
    await renderLoginHistory();
    alert(`Akun ${emailToApprove} telah dikonfirmasi dan kini dapat login sebagai Staf HRD.`);
}

async function rejectPendingAccount(emailToReject) {
    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    if (!currentHRD || !isSuperAdminEmail(currentHRD.email)) {
        alert("Hanya Super Admin yang berhak menolak pendaftaran akun!");
        return;
    }
    if (!confirm(`Tolak dan hapus pengajuan pendaftaran akun ${emailToReject}?`)) return;

    const users = (await getHRDUsers()).filter(u => normalizeEmail(u.email) !== normalizeEmail(emailToReject));
    await saveHRDUsers(users);
    await recordAccessLog(currentHRD.name, currentHRD.email, `Menolak pendaftaran akun ${emailToReject}`);

    await renderPendingApprovals();
    await renderRegisteredAccounts();
    await renderLoginHistory();
}

async function deleteStaffAccount(emailToDelete) {
    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    if (!currentHRD || !isSuperAdminEmail(currentHRD.email)) {
        alert("Hanya Super Admin yang berhak menghapus akses akun staf HRD!");
        return;
    }
    if (isSuperAdminEmail(emailToDelete)) {
        alert("Akun Super Admin tidak dapat dihapus.");
        return;
    }
    if (!confirm(`Hapus akses login untuk akun ${emailToDelete}?`)) return;

    const users = (await getHRDUsers()).filter(u => normalizeEmail(u.email) !== normalizeEmail(emailToDelete));
    await saveHRDUsers(users);
    await recordAccessLog(currentHRD.name, currentHRD.email, `Menghapus akses akun ${emailToDelete}`);
    await renderPendingApprovals();
    await renderRegisteredAccounts();
    await renderLoginHistory();
}

function openHRDDashboard(hrdUser) {
    hideAllScreens();
    document.getElementById("hrd-dashboard-screen").classList.remove("hidden");

    const superMode = isSuperAdminEmail(hrdUser.email);
    const roleBadge = document.getElementById("role-badge-display");
    roleBadge.innerText = superMode ? "FULL ACCESS • SUPER ADMIN" : "STAF HRD";
    roleBadge.classList.toggle("super", superMode);

    document.getElementById("dash-hrd-greeting").innerText = `Login sebagai: ${hrdUser.name} (${hrdUser.email})`;

    const customTabBtn = document.getElementById("nav-tab-customize");
    customTabBtn.classList.toggle("hidden", !superMode);
    if (!superMode) {
        const codesTabBtn = document.querySelector(".dash-tab");
        switchDashTab("codes", codesTabBtn);
    }

    const branding = getBrandingLocal();
    document.getElementById("custom-company-name").value = branding.companyName;
    document.getElementById("custom-welcome-msg").value = branding.welcomeMsg;
    document.getElementById("custom-primary-color").value = branding.primaryColor;
    document.getElementById("color-hex-label").innerText = branding.primaryColor;

    heartbeatPresence();
    syncAndRenderAll();
}

function switchDashTab(tabName, btnElement) {
    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    if (tabName === "customize" && (!currentHRD || !isSuperAdminEmail(currentHRD.email))) {
        alert("Akses ditolak! Staf HRD tidak memiliki izin untuk mengedit atau mengkustomisasi tampilan web.");
        return;
    }

    document.querySelectorAll(".dash-tab").forEach(b => b.classList.remove("active"));
    if (btnElement) btnElement.classList.add("active");

    ["codes", "realtime", "customize"].forEach(t => {
        document.getElementById(`dash-tab-${t}`).classList.add("hidden");
    });
    document.getElementById(`dash-tab-${tabName}`).classList.remove("hidden");

    if (tabName === "realtime") {
        renderRealtimeAccessList();
        renderChatMessages();
        renderPendingApprovals();
        renderRegisteredAccounts();
        renderLoginHistory();
    }
    if (tabName === "codes") {
        renderCodeHistory();
    }
}

async function syncAndRenderAll() {
    await renderCodeHistory();
    await renderRealtimeAccessList();
    await renderChatMessages();
    await renderPendingApprovals();
    await renderRegisteredAccounts();
    await renderLoginHistory();
}

async function renderPendingApprovals() {
    const card = document.getElementById("pending-approvals-card");
    const tbody = document.getElementById("pending-approvals-body");
    const badge = document.getElementById("pending-count-badge");
    if (!card || !tbody) return;

    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    const viewerIsSuper = currentHRD && isSuperAdminEmail(currentHRD.email);
    const users = await getHRDUsers();
    const pendingUsers = users.filter(u => !isSuperAdminEmail(u.email) && u.approved === false);

    const rtTabBtn = document.querySelectorAll(".dash-tab")[1];
    if (rtTabBtn) {
        const existingPill = rtTabBtn.querySelector(".tab-notif-pill");
        if (existingPill) existingPill.remove();
        if (viewerIsSuper && pendingUsers.length > 0) {
            const pill = document.createElement("span");
            pill.className = "tab-notif-pill";
            pill.innerText = pendingUsers.length;
            rtTabBtn.appendChild(pill);
        }
    }

    if (!viewerIsSuper) {
        card.classList.add("hidden");
        return;
    }

    card.classList.remove("hidden");
    if (badge) badge.innerText = `${pendingUsers.length} Menunggu`;

    if (pendingUsers.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#64748b;">Tidak ada permintaan pendaftaran akun baru yang menunggu konfirmasi.</td></tr>`;
        return;
    }

    tbody.innerHTML = pendingUsers.map(u => `
        <tr>
            <td><small>${u.registeredAt || "-"}</small></td>
            <td><strong>${u.name}</strong></td>
            <td>${u.email}</td>
            <td>${u.company}</td>
            <td>
                <div class="action-btn-group">
                    <button type="button" class="btn pdf-btn small" onclick="approvePendingAccount('${u.email}')">Setujui</button>
                    <button type="button" class="btn danger small" onclick="rejectPendingAccount('${u.email}')">Tolak</button>
                </div>
            </td>
        </tr>
    `).join("");
}

async function renderRegisteredAccounts() {
    const tbody = document.getElementById("registered-accounts-body");
    if (!tbody) return;

    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    const viewerIsSuper = currentHRD && isSuperAdminEmail(currentHRD.email);
    const users = await getHRDUsers();

    tbody.innerHTML = users.map(u => {
        const isSup = isSuperAdminEmail(u.email);
        let roleLabel = `<span class="status-pill status-unused">Staf HRD (Aktif)</span>`;

        if (isSup) {
            roleLabel = `<span class="status-pill status-ongoing">Full Access (Super Admin)</span>`;
        } else if (u.approved === false) {
            roleLabel = `<span class="status-pill status-pending">Menunggu Konfirmasi</span>`;
        }

        const actionBtn = (!isSup && viewerIsSuper)
            ? `<button class="btn danger small" onclick="deleteStaffAccount('${u.email}')">Hapus Akses</button>`
            : `<small class="muted">${isSup ? "Terkunci" : "Hanya Super Admin"}</small>`;

        return `
            <tr>
                <td><strong>${u.name}</strong></td>
                <td>${u.email}</td>
                <td>${u.company}</td>
                <td>${roleLabel}</td>
                <td>${actionBtn}</td>
            </tr>
        `;
    }).join("");
}

async function renderLoginHistory() {
    const tbody = document.getElementById("login-history-body");
    if (!tbody) return;
    const logs = await getLoginLogs();

    if (logs.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:#64748b;">Belum ada riwayat login / akses.</td></tr>`;
        return;
    }

    tbody.innerHTML = logs.map(log => `
        <tr>
            <td><strong>${log.time}</strong></td>
            <td>${log.name}</td>
            <td>${log.email}</td>
            <td><span class="status-pill status-completed">${log.activity}</span></td>
        </tr>
    `).join("");
}

// ==========================================
// 6. SELEKSI OTOMATIS BERBASIS IQ, EXPIRED KODE & FILTER
// ==========================================
function evaluateSelectionByIQ(iqValue, isDisqualifiedFlag) {
    if (isDisqualifiedFlag) {
        return { label: "Tidak Lolos", cssClass: "sel-fail" };
    }
    const numIQ = Number(iqValue);
    if (Number.isNaN(numIQ)) {
        return { label: "Menunggu Hasil", cssClass: "sel-pending" };
    }
    if (numIQ >= 85) {
        return { label: "Lolos", cssClass: "sel-lolos" };
    }
    if (numIQ >= 80) {
        return { label: "Dapat Dipertimbangkan", cssClass: "sel-pertimbangkan" };
    }
    return { label: "Tidak Lolos", cssClass: "sel-fail" };
}

function isCodeExpired(item) {
    if (!item || !item.expiresAt) return false;
    const expMs = Date.parse(item.expiresAt);
    if (Number.isNaN(expMs)) return false;
    return Date.now() > expMs;
}

function formatExpiredLabel(isoValue) {
    if (!isoValue) return "Tanpa batas waktu";
    const dt = new Date(isoValue);
    if (Number.isNaN(dt.getTime())) return isoValue;
    return dt.toLocaleString("id-ID", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

function toISODateFromIDLocale(dateStr) {
    if (!dateStr) return "";
    const parts = dateStr.split(",")[0].trim().split(/[\/\-]/);
    if (parts.length === 3) {
        const d = parts[0].padStart(2, "0");
        const m = parts[1].padStart(2, "0");
        const y = parts[2];
        return `${y}-${m}-${d}`;
    }
    return "";
}

function populateFilterDropdowns(codes) {
    const roomSelect = document.getElementById("filter-room-select");
    const posSelect = document.getElementById("filter-position-select");
    const recSelect = document.getElementById("filter-recruiter-select");
    const currentRoom = roomSelect ? roomSelect.value : "ALL";
    const currentPos = posSelect.value;
    const currentRec = recSelect.value;

    const rooms = [...new Set(codes.map(c => c.roomId).filter(Boolean))];
    const positions = [...new Set(codes.map(c => c.position).filter(Boolean))];
    const recruiters = [...new Set(codes.map(c => c.createdBy).filter(Boolean))];

    if (roomSelect) {
        const roomMetaMap = {};
        codes.forEach(c => {
            if (c.roomId && !roomMetaMap[c.roomId]) {
                const dateOnly = (c.createdAt || "").split(",")[0].trim();
                const displayName = c.roomName || c.roomId;
                roomMetaMap[c.roomId] = dateOnly ? `${displayName} (${dateOnly})` : displayName;
            }
        });
        roomSelect.innerHTML = `<option value="ALL">Semua Room / Batch</option>` +
            rooms.map(rm => `<option value="${rm}">${roomMetaMap[rm] || rm}</option>`).join("");
        roomSelect.value = rooms.includes(currentRoom) ? currentRoom : "ALL";
    }

    posSelect.innerHTML = `<option value="ALL">Semua Posisi</option>` +
        positions.map(p => `<option value="${p}">${p}</option>`).join("");
    posSelect.value = positions.includes(currentPos) ? currentPos : "ALL";

    recSelect.innerHTML = `<option value="ALL">Semua HRD Pembuat</option>` +
        recruiters.map(r => `<option value="${r}">${r}</option>`).join("");
    recSelect.value = recruiters.includes(currentRec) ? currentRec : "ALL";
}

function resetFilters() {
    document.getElementById("search-results-input").value = "";
    if (document.getElementById("filter-room-select")) {
        document.getElementById("filter-room-select").value = "ALL";
    }
    document.getElementById("filter-position-select").value = "ALL";
    document.getElementById("filter-recruiter-select").value = "ALL";
    document.getElementById("filter-date-input").value = "";
    renderCodeHistory();
}

// ==========================================
// 7. GENERATOR KODE TES & TABEL REAL-TIME
// ==========================================
let latestRoomLinksText = "";
let pendingDeleteResolver = null;

function switchGenerateMode(mode, btnEl) {
    const isSingle = mode === "single";
    const isRoom = mode === "room";
    const singleEl = document.getElementById("single-code-controls");
    const roomEl = document.getElementById("room-batch-controls");

    document.getElementById("mode-single-btn")?.classList.toggle("active", isSingle);
    document.getElementById("mode-room-btn")?.classList.toggle("active", isRoom);

    if (singleEl) singleEl.classList.toggle("hidden", !isSingle);
    if (roomEl) roomEl.classList.toggle("hidden", !isRoom);
}

function askDeleteConfirmation(message = "apakah anda yakin ingin menghapus?") {
    return new Promise((resolve) => {
        pendingDeleteResolver = resolve;
        const msgEl = document.getElementById("confirm-delete-message");
        if (msgEl) msgEl.innerText = message;
        document.getElementById("confirm-delete-modal")?.classList.remove("hidden");
    });
}

function resolveDeleteConfirm(confirmed) {
    document.getElementById("confirm-delete-modal")?.classList.add("hidden");
    if (typeof pendingDeleteResolver === "function") {
        const fn = pendingDeleteResolver;
        pendingDeleteResolver = null;
        fn(Boolean(confirmed));
    }
}

function closeDeleteConfirmModal(confirmed = false) {
    resolveDeleteConfirm(confirmed);
}

async function generateTestCode() {
    const codes = await getTestCodes();
    const quotaCfg = await getQuotaConfig();
    const metrics = computeQuotaMetrics(quotaCfg, codes);
    if (metrics.remainingQuota < 1) {
        alert("❌ Kuota psikotes tidak mencukupi! Minta Super Admin menambah kuota di menu Kustomisasi Tampilan & Logo.");
        return;
    }

    const targetName = document.getElementById("target-candidate-name").value.trim() || "Kandidat Umum";
    const position = document.getElementById("target-position").value.trim() || "Staff / Umum";
    const expiresAtInput = document.getElementById("target-expired-at")?.value || "";
    const expiresAtIso = expiresAtInput ? new Date(expiresAtInput).toISOString() : "";
    const expiresAtLabel = formatExpiredLabel(expiresAtInput);

    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    const creatorName = currentHRD ? currentHRD.name : "HRD";

    const randomChars = Math.random().toString(36).substring(2, 6).toUpperCase();
    const newCode = `PSI-${randomChars}`;
    const nowText = new Date().toLocaleString("id-ID");
    const isoDate = new Date().toISOString().split("T")[0];

    const baseUrl = getCandidateBaseUrl();
    const inviteLink = `${baseUrl}?code=${newCode}`;
    latestGeneratedLink = inviteLink;

    codes.unshift({
        code: newCode,
        roomId: "",
        roomName: "",
        roomSlot: "",
        targetName: targetName,
        position: position,
        createdBy: creatorName,
        createdByEmail: currentHRD ? currentHRD.email : "-",
        createdAt: nowText,
        createdIsoDate: isoDate,
        expiresAt: expiresAtIso,
        expiresAtLabel: expiresAtLabel,
        status: "unused",
        selectionStatus: "Menunggu Hasil",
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
        iqScore: null,
        iqClass: "-",
        subtestHistory: [],
        testLogs: [],
        captures: [],
        notes: expiresAtIso ? `Belum dikerjakan (Batas: ${expiresAtLabel})` : "Belum dikerjakan"
    });
    await saveTestCodes(codes);
    await recordAccessLog(creatorName, currentHRD ? currentHRD.email : "-", `Generate kode tes ${newCode} (${position})`);

    document.getElementById("generated-result-box").classList.remove("hidden");
    document.getElementById("latest-code-display").innerText = newCode;
    const expDisplayEl = document.getElementById("latest-expired-display");
    if (expDisplayEl) {
        expDisplayEl.innerText = expiresAtIso ? `Batas waktu kode: ${expiresAtLabel}` : "Batas waktu kode: Tanpa batas waktu";
    }
    const linkEl = document.getElementById("latest-link-display");
    linkEl.innerText = inviteLink;
    linkEl.href = inviteLink;

    document.getElementById("target-candidate-name").value = "";
    document.getElementById("target-position").value = "";
    if (document.getElementById("target-expired-at")) {
        document.getElementById("target-expired-at").value = "";
    }
    await renderCodeHistory();
}

async function generateRoomBatchCodes() {
    const countRaw = parseInt(document.getElementById("room-slot-count")?.value || "10", 10);
    const slotCount = Math.max(2, Math.min(50, Number.isNaN(countRaw) ? 10 : countRaw));

    const codes = await getTestCodes();
    const quotaCfg = await getQuotaConfig();
    const metrics = computeQuotaMetrics(quotaCfg, codes);
    if (metrics.remainingQuota < slotCount) {
        alert(`❌ Sisa kuota (${metrics.remainingQuota}) tidak cukup untuk membuat room ${slotCount} kode! Minta Super Admin menambah kuota di menu Kustomisasi Tampilan & Logo.`);
        return;
    }

    const roomName = (document.getElementById("room-batch-name")?.value || "").trim() || `Batch ${slotCount} Tes`;
    const position = (document.getElementById("room-batch-position")?.value || "").trim() || "Staff / Umum";
    const expiresAtInput = document.getElementById("room-batch-expired-at")?.value || "";
    const expiresAtIso = expiresAtInput ? new Date(expiresAtInput).toISOString() : "";
    const expiresAtLabel = formatExpiredLabel(expiresAtInput);

    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    const creatorName = currentHRD ? currentHRD.name : "HRD";

    const roomId = "ROOM-" + Math.random().toString(36).substring(2, 6).toUpperCase();
    const nowText = new Date().toLocaleString("id-ID");
    const isoDate = new Date().toISOString().split("T")[0];
    const baseUrl = getCandidateBaseUrl();

    const createdItems = [];
    for (let i = 1; i <= slotCount; i++) {
        const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
        const newCode = `PSI-${rand}`;
        const inviteLink = `${baseUrl}?code=${newCode}`;

        codes.unshift({
            code: newCode,
            roomId: roomId,
            roomName: roomName,
            roomSlot: `${i}/${slotCount}`,
            targetName: `${roomName} #${i}`,
            position: position,
            createdBy: creatorName,
            createdByEmail: currentHRD ? currentHRD.email : "-",
            createdAt: nowText,
            createdIsoDate: isoDate,
            expiresAt: expiresAtIso,
            expiresAtLabel: expiresAtLabel,
            status: "unused",
            selectionStatus: "Menunggu Hasil",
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
            iqScore: null,
            iqClass: "-",
            subtestHistory: [],
            testLogs: [],
            captures: [],
            notes: expiresAtIso ? `${roomId} • Batas: ${expiresAtLabel}` : `${roomId} • Belum dikerjakan`
        });
        createdItems.push({ code: newCode, link: inviteLink, slot: i });
    }

    await saveTestCodes(codes);
    await recordAccessLog(creatorName, currentHRD ? currentHRD.email : "-", `Generate room ${roomId} (${slotCount} kode • ${position})`);

    latestRoomLinksText = createdItems.map(x => `${x.slot}. ${x.code} -> ${x.link}`).join("\n");
    const box = document.getElementById("room-result-box");
    if (box) {
        box.classList.remove("hidden");
        document.getElementById("latest-room-title").innerText = `${roomId} — ${roomName}`;
        document.getElementById("latest-room-meta").innerText =
            `Total: ${slotCount} kode • Posisi: ${position} • ${expiresAtIso ? `Exp: ${expiresAtLabel}` : "Tanpa expired"}`;
        document.getElementById("latest-room-codes-list").innerHTML = createdItems.map(x => `
            <div class="room-code-item">
                <strong>#${x.slot} ${x.code}</strong><br>
                <span style="color:#475569;">${x.link}</span>
            </div>
        `).join("");
    }

    await renderCodeHistory();
}

function copyLatestRoomLinks() {
    if (!latestRoomLinksText) return;
    navigator.clipboard.writeText(latestRoomLinksText).then(() => {
        alert("✅ Semua link room berhasil disalin!");
    });
}

function copyLatestInviteLink() {
    if (!latestGeneratedLink) return;
    navigator.clipboard.writeText(latestGeneratedLink).then(() => {
        alert("✅ Link undangan berhasil disalin!\n\n" + latestGeneratedLink);
    });
}

function copySpecificLink(code) {
    const baseUrl = getCandidateBaseUrl();
    const link = `${baseUrl}?code=${code}`;
    navigator.clipboard.writeText(link).then(() => {
        alert("✅ Link untuk kode " + code + " berhasil disalin!");
    });
}

async function deleteCodeHistory(code) {
    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    const viewerIsSuper = Boolean(currentHRD && isSuperAdminEmail(currentHRD.email));

    const codes = await getTestCodes();
    const target = codes.find(c => c.code === code);
    if (!target) return;

    if (!viewerIsSuper) {
        const eff = (target.status === "unused" && isCodeExpired(target)) ? "expired" : target.status;
        if (eff !== "unused") {
            alert("❌ Akses ditolak! Staff hanya dapat menghapus kode yang belum dikerjakan.");
            return;
        }
        if (!isCodeOwner(target, currentHRD)) {
            alert("❌ Akses ditolak! Staff tidak dapat menghapus kode yang dibuat oleh akun lain.");
            return;
        }
    }

    const confirmMsg = target.status === "completed"
        ? "apakah anda yakin ingin menghapus? (Kuota yang sudah terpakai tetap berkurang permanen)"
        : "apakah anda yakin ingin menghapus?";
    const confirmed = await askDeleteConfirmation(confirmMsg);
    if (!confirmed) return;

    if (target.status === "completed") {
        const quotaCfg = await getQuotaConfig();
        const currentCompleted = codes.filter(c => c.status === "completed").length;
        const prevConsumed = Math.max(0, Number(quotaCfg?.consumedCompletedCount || 0));
        await saveQuotaConfig({
            ...quotaCfg,
            consumedCompletedCount: Math.max(prevConsumed, currentCompleted),
            updatedAt: new Date().toLocaleString("id-ID"),
            updatedBy: currentHRD.name
        });
    }

    const updated = codes.filter(c => c.code !== code);
    await saveTestCodes(updated);
    await renderCodeHistory();
}


// ==========================================
// 7B. GROUPED ROOM DASHBOARD, DETAIL MODAL, HAPUS ROOM & MERGE PDF
// ==========================================
let currentOpenRoomId = "";

function copyCurrentModalRoomLinks() {
    if (!currentOpenRoomId) return;
    getTestCodes().then(codes => {
        const items = codes.filter(c => c.roomId === currentOpenRoomId);
        const baseUrl = getCandidateBaseUrl();
        const txt = items.map((x, idx) => `${idx + 1}. ${x.code} -> ${baseUrl}?code=${x.code}`).join("\n");
        if (!txt) return;
        navigator.clipboard.writeText(txt).then(() => {
            alert("✅ Semua link room berhasil disalin!");
        });
    });
}

async function openRoomDetailModal(roomId) {
    currentOpenRoomId = roomId;
    const modal = document.getElementById("room-detail-modal");
    if (!modal) return;
    modal.classList.remove("hidden");
    await renderRoomModalBody(roomId);
}

function closeRoomDetailModal() {
    currentOpenRoomId = "";
    document.getElementById("room-detail-modal")?.classList.add("hidden");
}

async function renderRoomModalBody(roomId) {
    const tbody = document.getElementById("room-modal-table-body");
    const titleEl = document.getElementById("room-modal-title");
    const metaEl = document.getElementById("room-modal-meta");
    if (!tbody || !roomId) return;

    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    const viewerIsSuper = Boolean(currentHRD && isSuperAdminEmail(currentHRD.email));
    const codes = await getTestCodes();
    const roomCodes = codes.filter(c => c.roomId === roomId);

    if (roomCodes.length === 0) {
        closeRoomDetailModal();
        return;
    }

    const first = roomCodes[0];
    const doneCount = roomCodes.filter(c => c.status === "completed").length;
    const expTxt = first.expiresAt ? `Berakhir pada: ${formatExpiredLabel(first.expiresAt)}` : "Tanpa batas waktu";
    if (titleEl) titleEl.innerText = `${first.roomName || roomId} (${first.position || "-"})`;
    if (metaEl) metaEl.innerText = `Total: ${roomCodes.length} kode • Selesai: ${doneCount} • Belum Selesai: ${roomCodes.length - doneCount} • ${expTxt}`;

    const statusLabels = {
        unused: `<span class="status-pill status-unused">Belum Dikerjakan</span>`,
        ongoing: `<span class="status-pill status-ongoing">Sedang Dikerjakan</span>`,
        completed: `<span class="status-pill status-completed">Sudah Dikerjakan</span>`,
        failed: `<span class="status-pill status-failed">Gagal (Cheat)</span>`,
        expired: `<span class="status-pill status-expired">Expired</span>`
    };

    tbody.innerHTML = roomCodes.map(item => {
        const displayName = item.actualCandidateName || (item.status === "unused" ? "(Belum diisi)" : item.targetName);
        const caps = item.captures || [];
        const thumbsHtml = caps.length > 0
            ? `<div class="table-thumb-group">${caps.map((c, idx) => `<img src="${c.img}" class="table-thumb" title="Klik untuk memperbesar: ${c.label} (${c.time})" onclick="openPhotoModal('${item.code}', ${idx})">`).join("")}</div>`
            : `<small class="muted">Belum ada foto</small>`;

        const effectiveStatus = (item.status === "unused" && isCodeExpired(item)) ? "expired" : item.status;
        const sel = (effectiveStatus === "completed" || effectiveStatus === "failed")
            ? evaluateSelectionByIQ(item.iqScore, effectiveStatus === "failed")
            : { label: effectiveStatus === "expired" ? "Expired" : "Belum Dikerjakan", cssClass: "sel-pending" };

        const canExportPdf = effectiveStatus === "completed" || effectiveStatus === "failed";
        const canDeleteCode = viewerIsSuper || (effectiveStatus === "unused" && isCodeOwner(item, currentHRD));

        return `
            <tr>
                <td>
                    <strong>${item.code}</strong> <small class="muted">(${item.roomSlot || "-"})</small><br>
                    <small style="color:var(--primary-color); font-weight:600;">HRD: ${item.createdBy || "-"}</small><br>
                    <small class="muted">${item.createdAt}</small>
                </td>
                <td><strong>${displayName}</strong><br><small class="muted">Posisi: ${item.position}</small></td>
                <td>${statusLabels[effectiveStatus] || statusLabels.unused}</td>
                <td><span class="status-pill ${sel.cssClass}">${sel.label}</span></td>
                <td><strong>${item.resultSummary}</strong></td>
                <td>${thumbsHtml}</td>
                <td><small>${item.notes}</small></td>
                <td>
                    <div class="action-btn-group">
                        ${effectiveStatus === "unused" ? `<button class="btn secondary small" onclick="copySpecificLink('${item.code}')">📋 Link</button>` : ""}
                        ${canExportPdf ? `<button class="btn pdf-btn small" onclick="exportCodeReportPDF('${item.code}')">📄 PDF</button>` : ""}
                        ${canDeleteCode
                            ? `<button class="btn danger small" onclick="deleteRoomSingleCode('${item.code}', '${roomId}')">Hapus</button>`
                            : `<small class="muted" title="Terkunci karena sudah selesai">Terkunci</small>`}
                    </div>
                </td>
            </tr>
        `;
    }).join("");
}

async function deleteRoomSingleCode(code, roomId) {
    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    const viewerIsSuper = Boolean(currentHRD && isSuperAdminEmail(currentHRD.email));

    const codes = await getTestCodes();
    const target = codes.find(c => c.code === code);
    if (!target) return;

    if (!viewerIsSuper) {
        const eff = (target.status === "unused" && isCodeExpired(target)) ? "expired" : target.status;
        if (eff !== "unused") {
            alert("❌ Akses ditolak! Staff hanya dapat menghapus kode yang belum dikerjakan.");
            return;
        }
        if (!isCodeOwner(target, currentHRD)) {
            alert("❌ Akses ditolak! Staff tidak dapat menghapus kode yang dibuat oleh akun lain.");
            return;
        }
    }

    const confirmMsg = target.status === "completed"
        ? "apakah anda yakin ingin menghapus? (Kuota yang sudah terpakai tetap berkurang permanen)"
        : "apakah anda yakin ingin menghapus kode ini? Kuota akan dikembalikan.";
    const confirmed = await askDeleteConfirmation(confirmMsg);
    if (!confirmed) return;

    if (target.status === "completed") {
        const quotaCfg = await getQuotaConfig();
        const currentCompleted = codes.filter(c => c.status === "completed").length;
        const prevConsumed = Math.max(0, Number(quotaCfg?.consumedCompletedCount || 0));
        await saveQuotaConfig({
            ...quotaCfg,
            consumedCompletedCount: Math.max(prevConsumed, currentCompleted),
            updatedAt: new Date().toLocaleString("id-ID"),
            updatedBy: currentHRD.name
        });
    }

    const updated = codes.filter(c => c.code !== code);
    await saveTestCodes(updated);
    await renderCodeHistory();
    if (currentOpenRoomId === roomId) {
        await renderRoomModalBody(roomId);
    }
}

async function deleteRoomBatch(roomId) {
    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    const viewerIsSuper = Boolean(currentHRD && isSuperAdminEmail(currentHRD.email));

    const codes = await getTestCodes();
    const roomCodes = codes.filter(c => c.roomId === roomId);
    if (roomCodes.length === 0) return;

    const completedInRoom = roomCodes.filter(c => c.status === "completed").length;
    const allUnused = roomCodes.every(c => c.status === "unused" && !isCodeExpired(c));
    const isRoomOwner = isCodeOwner(roomCodes[0], currentHRD);
    if (!viewerIsSuper) {
        if (!allUnused || completedInRoom > 0) {
            alert("❌ Room tidak dapat dihapus oleh staff karena sudah ada kode yang dikerjakan/selesai/expired.");
            return;
        }
        if (!isRoomOwner) {
            alert("❌ Akses ditolak! Staff tidak dapat menghapus room yang dibuat oleh akun lain.");
            return;
        }
    }

    const msg = completedInRoom > 0
        ? `apakah anda yakin ingin menghapus room ini? (${completedInRoom} tes sudah selesai dan kuotanya tetap berkurang permanen)`
        : `apakah anda yakin ingin menghapus seluruh room ini (${roomCodes.length} kode)? Kuota akan dikembalikan.`;
    const confirmed = await askDeleteConfirmation(msg);
    if (!confirmed) return;

    if (completedInRoom > 0) {
        const quotaCfg = await getQuotaConfig();
        const totalCompletedNow = codes.filter(c => c.status === "completed").length;
        const prevConsumed = Math.max(0, Number(quotaCfg?.consumedCompletedCount || 0));
        await saveQuotaConfig({
            ...quotaCfg,
            consumedCompletedCount: Math.max(prevConsumed, totalCompletedNow),
            updatedAt: new Date().toLocaleString("id-ID"),
            updatedBy: currentHRD.name
        });
    }

    const updated = codes.filter(c => c.roomId !== roomId);
    await saveTestCodes(updated);
    await renderCodeHistory();
}

async function downloadMergedRoomPDF(roomId) {
    if (!roomId) return;
    const codes = await getTestCodes();
    const roomCodes = codes.filter(c => c.roomId === roomId && (c.status === "completed" || c.status === "failed"));
    if (roomCodes.length === 0) {
        alert("Belum ada hasil psikotest (selesai/gagal) di room ini untuk diunduh.");
        return;
    }

    const first = roomCodes[0];
    const roomTitle = first.roomName || roomId;
    const branding = getBrandingLocal();

    const rowsHtml = roomCodes.map((rec, idx) => {
        const nama = rec.actualCandidateName || rec.targetName;
        const sel = evaluateSelectionByIQ(rec.iqScore, rec.status === "failed");
        return `
            <tr>
                <td style="border:1px solid #cbd5e1; padding:6px 8px; text-align:center;">${idx + 1}</td>
                <td style="border:1px solid #cbd5e1; padding:6px 8px;"><strong>${rec.code}</strong></td>
                <td style="border:1px solid #cbd5e1; padding:6px 8px;">${nama}</td>
                <td style="border:1px solid #cbd5e1; padding:6px 8px;">${rec.position || "-"}</td>
                <td style="border:1px solid #cbd5e1; padding:6px 8px; text-align:center;">${rec.iqScore ?? "-"}</td>
                <td style="border:1px solid #cbd5e1; padding:6px 8px; text-align:center;">${rec.kostickDetail || "-"}</td>
                <td style="border:1px solid #cbd5e1; padding:6px 8px; text-align:center;">${rec.discDetail || "-"}</td>
                <td style="border:1px solid #cbd5e1; padding:6px 8px; text-align:center;"><strong>${sel.label}</strong></td>
            </tr>
        `;
    }).join("");

    const mergeHtml = `
        <div style="font-family:'Segoe UI', Arial, sans-serif; width:100%; max-width:720px; margin:0 auto; padding:18px; color:#0f172a; background:#ffffff; box-sizing:border-box;">
            <div style="border-bottom:3px solid ${branding.primaryColor}; padding-bottom:10px; margin-bottom:14px;">
                <h2 style="margin:0; font-size:18px;">${branding.companyName} — Rekap Gabungan Room</h2>
                <p style="margin:4px 0 0; font-size:11px; color:#475569;">Room: <strong>${roomTitle}</strong> • Posisi: <strong>${first.position || "-"}</strong> • Total Hasil: <strong>${roomCodes.length} kandidat</strong></p>
            </div>
            <table style="width:100%; border-collapse:collapse; font-size:11px;">
                <thead>
                    <tr style="background:#f8fafc;">
                        <th style="border:1px solid #cbd5e1; padding:6px 8px;">#</th>
                        <th style="border:1px solid #cbd5e1; padding:6px 8px; text-align:left;">Kode</th>
                        <th style="border:1px solid #cbd5e1; padding:6px 8px; text-align:left;">Nama Kandidat</th>
                        <th style="border:1px solid #cbd5e1; padding:6px 8px; text-align:left;">Posisi</th>
                        <th style="border:1px solid #cbd5e1; padding:6px 8px;">IQ</th>
                        <th style="border:1px solid #cbd5e1; padding:6px 8px;">Kostick</th>
                        <th style="border:1px solid #cbd5e1; padding:6px 8px;">DISC</th>
                        <th style="border:1px solid #cbd5e1; padding:6px 8px;">Hasil Seleksi</th>
                    </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
            </table>
        </div>
    `;

    const tempContainer = document.createElement("div");
    tempContainer.innerHTML = mergeHtml;
    const wrapper = document.getElementById("pdf-print-wrapper");
    wrapper.appendChild(tempContainer);

    const opt = {
        margin: [0.4, 0.4, 0.4, 0.4],
        filename: `Merge_Hasil_${roomTitle.replace(/\s+/g, "_")}.pdf`,
        image: { type: "jpeg", quality: 0.95 },
        html2canvas: { scale: 2, useCORS: true, scrollX: 0, scrollY: 0 },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" }
    };

    html2pdf().set(opt).from(tempContainer.firstElementChild).toPdf().get("pdf").then((pdf) => {
        const totalPages = pdf.internal.getNumberOfPages();
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        for (let i = 1; i <= totalPages; i++) {
            pdf.setPage(i);
            pdf.setFontSize(8);
            pdf.setTextColor(100, 116, 139);
            pdf.text("DOKUMEN BERSIFAT RAHASIA", pageWidth / 2, pageHeight - 0.18, { align: "center" });
            pdf.text(`Halaman ${i} / ${totalPages}`, pageWidth - 0.4, pageHeight - 0.18, { align: "right" });
        }
    }).save().then(() => {
        wrapper.removeChild(tempContainer);
    });
}

let isRenderingHistory = false;
async function renderCodeHistory() {
    const tbody = document.getElementById("history-table-body");
    if (!tbody || isRenderingHistory) return;
    isRenderingHistory = true;
    try {

    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    const viewerIsSuper = Boolean(currentHRD && isSuperAdminEmail(currentHRD.email));

    const codes = await getTestCodes();
    populateFilterDropdowns(codes);

    const latestShotRecord = codes.find(c => (c.screenshotAttempts || 0) > 0 && c.status === "ongoing");
    if (latestShotRecord) {
        showHRDScreenshotAlertBanner(
            latestShotRecord,
            latestShotRecord.screenshotAttempts,
            latestShotRecord.lastScreenshotAt || "Terbaru",
            "Terdeteksi saat ujian berlangsung"
        );
    }

    await refreshQuotaUI(codes);

    const searchQuery = (document.getElementById("search-results-input")?.value || "").trim().toLowerCase();
    const roomFilter = document.getElementById("filter-room-select")?.value || "ALL";
    const posFilter = document.getElementById("filter-position-select")?.value || "ALL";
    const recFilter = document.getElementById("filter-recruiter-select")?.value || "ALL";
    const dateFilter = document.getElementById("filter-date-input")?.value || "";

    const filteredCodes = codes.filter(item => {
        const displayName = (item.actualCandidateName || item.targetName || "").toLowerCase();
        const codeText = (item.code || "").toLowerCase();
        const roomText = (item.roomId || "").toLowerCase();
        const posText = (item.position || "").toLowerCase();
        const selObj = evaluateSelectionByIQ(item.iqScore, item.status === "failed");
        const selText = (item.selectionStatus || selObj.label).toLowerCase();

        const matchesSearch = !searchQuery ||
            displayName.includes(searchQuery) ||
            codeText.includes(searchQuery) ||
            roomText.includes(searchQuery) ||
            posText.includes(searchQuery) ||
            selText.includes(searchQuery);

        const matchesRoom = roomFilter === "ALL" || item.roomId === roomFilter;
        const matchesPos = posFilter === "ALL" || item.position === posFilter;
        const matchesRec = recFilter === "ALL" || item.createdBy === recFilter;

        const itemIso = item.createdIsoDate || toISODateFromIDLocale(item.createdAt);
        const matchesDate = !dateFilter || itemIso === dateFilter;

        return matchesSearch && matchesRoom && matchesPos && matchesRec && matchesDate;
    });

    if (filteredCodes.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; color:#64748b;">Tidak ada data yang cocok dengan filter / pencarian.</td></tr>`;
        return;
    }

    const statusLabels = {
        unused: `<span class="status-pill status-unused">Belum Dikerjakan</span>`,
        ongoing: `<span class="status-pill status-ongoing">Sedang Dikerjakan</span>`,
        completed: `<span class="status-pill status-completed">Sudah Dikerjakan</span>`,
        failed: `<span class="status-pill status-failed">Gagal (Cheat)</span>`,
        expired: `<span class="status-pill status-expired">Expired</span>`
    };

    const singleRows = [];
    const roomGroups = {};

    filteredCodes.forEach(item => {
        if (item.roomId) {
            if (!roomGroups[item.roomId]) roomGroups[item.roomId] = [];
            roomGroups[item.roomId].push(item);
        } else {
            singleRows.push(item);
        }
    });

    const roomRowsHtml = Object.keys(roomGroups).map(rmId => {
        const grp = roomGroups[rmId];
        const first = grp[0];
        const total = grp.length;
        const doneCount = grp.filter(x => x.status === "completed").length;
        const notDoneCount = total - doneCount;

        const lolosCount = grp.filter(x => x.status === "completed" && evaluateSelectionByIQ(x.iqScore, false).label === "Lolos").length;
        const gagalCount = grp.filter(x => x.status === "failed" || (x.status === "completed" && evaluateSelectionByIQ(x.iqScore, false).label === "Tidak Lolos")).length;
        const belumCount = grp.filter(x => x.status === "unused" || x.status === "ongoing" || (x.status === "unused" && isCodeExpired(x))).length;

        const expText = first.expiresAt ? `Berakhir pada: ${formatExpiredLabel(first.expiresAt)}` : "Tanpa batas waktu";
        const allUnusedInRoom = grp.every(x => x.status === "unused" && !isCodeExpired(x));
        const canDeleteRoom = viewerIsSuper || (allUnusedInRoom && isCodeOwner(first, currentHRD));

        return `
            <tr class="room-row-clickable" onclick="openRoomDetailModal('${rmId}')">
                <td>
                    <strong>${first.roomName || rmId}</strong><br>
                    <small style="color:var(--primary-color); font-weight:600;">HRD: ${first.createdBy || "-"}</small><br>
                    <small class="muted">${first.createdAt}</small>
                </td>
                <td>
                    <strong>${first.roomName || rmId}</strong><br>
                    <small class="muted">Posisi: ${first.position || "-"}</small>
                </td>
                <td>
                    <span class="status-pill status-completed">Selesai: ${doneCount}</span>
                    <span class="status-pill status-unused" style="margin-top:3px;">Belum Selesai: ${notDoneCount}</span>
                </td>
                <td>
                    <small><strong>${lolosCount} lolos</strong> • ${gagalCount} gagal • ${belumCount} belum mengerjakan</small>
                </td>
                <td style="text-align:center;">-</td>
                <td style="text-align:center;">-</td>
                <td><small>${expText}</small></td>
                <td onclick="event.stopPropagation()">
                    <div class="action-btn-group">
                        <button class="btn pdf-btn small" onclick="downloadMergedRoomPDF('${rmId}')">📄 Merge PDF</button>
                        ${canDeleteRoom
                            ? `<button class="btn danger small" onclick="deleteRoomBatch('${rmId}')">Hapus Room</button>`
                            : `<small class="muted" title="Ada tes yang sudah selesai">Terkunci</small>`}
                    </div>
                </td>
            </tr>
        `;
    }).join("");

    const singleRowsHtml = singleRows.map(item => {
        const displayName = item.actualCandidateName || item.targetName;
        const caps = item.captures || [];
        const thumbsHtml = caps.length > 0
            ? `<div class="table-thumb-group">${caps.map((c, idx) => `<img src="${c.img}" class="table-thumb" title="Klik untuk memperbesar: ${c.label} (${c.time})" onclick="openPhotoModal('${item.code}', ${idx})">`).join("")}</div>`
            : `<small class="muted">Belum ada foto</small>`;

        const effectiveStatus = (item.status === "unused" && isCodeExpired(item)) ? "expired" : item.status;
        const expInfo = item.expiresAt
            ? `<br><small style="color:${effectiveStatus === "expired" ? "#b91c1c" : "#b45309"}; font-weight:600;">Exp: ${formatExpiredLabel(item.expiresAt)}</small>`
            : "";

        const sel = (effectiveStatus === "completed" || effectiveStatus === "failed")
            ? evaluateSelectionByIQ(item.iqScore, effectiveStatus === "failed")
            : { label: effectiveStatus === "expired" ? "Expired" : "Belum Dikerjakan", cssClass: "sel-pending" };

        const canExportPdf = effectiveStatus === "completed" || effectiveStatus === "failed";
        const canDelete = effectiveStatus !== "completed";

        return `
            <tr>
                <td>
                    <strong>${item.code}</strong><br>
                    <small style="color:var(--primary-color); font-weight:600;">HRD: ${item.createdBy || "-"}</small><br>
                    <small class="muted">${item.createdAt}</small>
                    ${expInfo}
                </td>
                <td><strong>${displayName}</strong><br><small class="muted">Posisi: ${item.position}</small></td>
                <td>${statusLabels[effectiveStatus] || statusLabels.unused}</td>
                <td><span class="status-pill ${sel.cssClass}">${sel.label}</span></td>
                <td><strong>${item.resultSummary}</strong></td>
                <td>${thumbsHtml}</td>
                <td><small>${item.notes}</small></td>
                <td>
                    <div class="action-btn-group">
                        ${effectiveStatus === "unused" ? `<button class="btn secondary small" onclick="copySpecificLink('${item.code}')">📋 Link</button>` : ""}
                        ${canExportPdf ? `<button class="btn pdf-btn small" onclick="exportCodeReportPDF('${item.code}')">📄 Simpan PDF</button>` : ""}
                        ${(viewerIsSuper || (effectiveStatus === "unused" && isCodeOwner(item, currentHRD)))
                            ? `<button class="btn danger small" onclick="deleteCodeHistory('${item.code}')">Hapus</button>`
                            : `<small class="muted" title="${!canDelete ? "Kuota terpakai permanen" : "Hanya pembuat kode / Super Admin"}">${!canDelete ? "Terkunci" : "Akses Terbatas"}</small>`}
                    </div>
                </td>
            </tr>
        `;
    }).join("");

    tbody.innerHTML = roomRowsHtml + singleRowsHtml;
    } finally {
        isRenderingHistory = false;
    }
}

// ==========================================
// 8. GENERATE LAPORAN PDF LENGKAP & PSIKOGRAM (HRD ONLY)
// ==========================================
let discChartInstance = null;
let aspectsChartInstance = null;
let pauliChartInstance = null;

function buildPauliCriteriaAnalysis(pRes) {
    const totalTargets = Number(pRes?.totalTargets || 195);
    const totalAnswered = Number(pRes?.totalAnswered || 0);
    const correct = Number(pRes?.correct || 0);
    const wrong = Number(pRes?.wrong || 0);
    const prodPct = totalTargets > 0 ? (totalAnswered / totalTargets) * 100 : 0;
    const accPct = totalAnswered > 0 ? Math.round((correct / totalAnswered) * 100) : 0;

    // 1. Kecepatan (Produktivitas)
    let speedLabel = "Rendah";
    if (prodPct >= 70) speedLabel = "Tinggi";
    else if (prodPct >= 50) speedLabel = "Cukup";
    else if (prodPct >= 30) speedLabel = "Sedang";

    // 2. Ketelitian (Akurasi)
    let accLabel = "Perlu Perhatian";
    if (accPct >= 90) accLabel = "Sangat Teliti";
    else if (accPct >= 80) accLabel = "Teliti";
    else if (accPct >= 65) accLabel = "Cukup Teliti";

    // 3. Konsentrasi & Daya Tahan (perbandingan paruh awal vs paruh akhir kolom)
    const stats = Array.isArray(pRes?.colStats) ? pRes.colStats : [];
    const mid = Math.floor(stats.length / 2) || 1;
    const firstHalf = stats.slice(0, mid).map(s => Number(s.correct || 0));
    const secondHalf = stats.slice(mid).map(s => Number(s.correct || 0));
    const avgFirst = firstHalf.length ? firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length : 0;
    const avgSecond = secondHalf.length ? secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length : 0;
    const diff = avgSecond - avgFirst;

    let enduranceLabel = "Cukup baik";
    let trendText = "Sedikit Meningkat/Stabil";
    let patternLabel = "Sangat Stabil";
    if (totalAnswered === 0) {
        enduranceLabel = "Belum Terukur";
        trendText = "Tidak ada data";
        patternLabel = "Kosong";
    } else if (diff < -2) {
        enduranceLabel = "Kurang optimal";
        trendText = "Menurun Signifikan";
        patternLabel = "Menurun Signifikan";
    } else if (diff < -0.5) {
        enduranceLabel = "Kurang optimal";
        trendText = "Menurun Signifikan/Sedikit Menurun";
        patternLabel = "Sedikit Menurun";
    } else if (diff > 1.0) {
        enduranceLabel = "Sangat Baik";
        trendText = "Meningkat Signifikan";
        patternLabel = "Meningkat";
    }

    // 4. Stabilitas Emosi (berdasarkan standar deviasi / rentang antar kolom)
    const vals = stats.map(s => Number(s.correct || 0));
    const mean = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
    const variance = vals.length ? vals.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / vals.length : 0;
    const stdDev = Math.sqrt(variance);
    let emotionLabel = "Sangat stabil";
    if (stdDev > 3.5) emotionLabel = "Perlu perhatian";
    else if (stdDev > 1.8) emotionLabel = "Cukup stabil";

    // 5. Kemampuan Adaptasi (kombinasi kecepatan & akurasi)
    let adaptLabel = "Perlu Pengembangan";
    if (prodPct >= 70 && accPct >= 85) adaptLabel = "Sangat Tinggi (Cepat dan Akurat)";
    else if (prodPct >= 50 && accPct >= 75) adaptLabel = "Tinggi";
    else if (prodPct >= 35 || accPct >= 70) adaptLabel = "Cukup seimbang";

    const items = [
        {
            title: "Kecepatan (Produktivitas):",
            body: `${speedLabel}. Anda mengisi <strong>${totalAnswered}</strong> dari ${totalTargets} sel yang tersedia (${prodPct.toFixed(1)}%). Ini mencerminkan kemampuan Anda dalam mengejar target waktu.`
        },
        {
            title: "Ketelitian (Akurasi):",
            body: `${accLabel}. Tingkat keakuratan Anda <strong>${accPct}%</strong> (total salah: ${wrong}), menunjukkan perhatian yang baik terhadap detail.`
        },
        {
            title: "Konsentrasi & Daya Tahan:",
            body: `${enduranceLabel} (${trendText}). Pola kerja Anda <strong>${patternLabel}</strong>. Hal ini menunjukkan kemampuan untuk mempertahankan fokus dan energi dalam jangka waktu lama.`
        },
        {
            title: "Stabilitas Emosi:",
            body: `${emotionLabel}. Konsistensi hasil mencerminkan kemampuan Anda mengelola tekanan tanpa mengganggu kinerja.`
        },
        {
            title: "Kemampuan Adaptasi:",
            body: `${adaptLabel}. Penilaian ini didasarkan pada seberapa baik Anda menyeimbangkan tuntutan kecepatan dan ketelitian di bawah tekanan waktu.`
        }
    ];

    return `
        <div style="margin-top:14px; border:1px solid #e2e8f0; border-radius:8px; padding:12px 14px; background:#ffffff;">
            <div style="font-size:13px; font-weight:700; color:#0284c7; margin-bottom:10px;">
                🧠 Analisis Kriteria Psikotes:
            </div>
            ${items.map(it => `
                <div style="border-left:3.5px solid #0284c7; padding:3px 0 3px 10px; margin-bottom:9px; font-size:10.5px; line-height:1.45; color:#1e293b;">
                    <strong>${it.title}</strong> ${it.body}
                </div>
            `).join("")}
        </div>
    `;
}

function buildPauliChartForPDF(record, primaryColor) {
    const canvas = document.getElementById("chart-pauli-canvas");
    if (!canvas) return;
    if (pauliChartInstance) pauliChartInstance.destroy();
    const pRes = record.pauliResult || {};
    const stats = Array.isArray(pRes.colStats) && pRes.colStats.length > 0
        ? pRes.colStats
        : Array.from({ length: 13 }, (_, i) => ({ label: `K${i + 1}`, correct: 0 }));
    const labels = stats.map(s => s.label);
    const vals = stats.map(s => Number(s.correct || 0));
    const avg = vals.length ? (vals.reduce((a, b) => a + b, 0) / vals.length) : 0;

    pauliChartInstance = new Chart(canvas.getContext("2d"), {
        type: "line",
        data: {
            labels: labels,
            datasets: [
                {
                    type: "line",
                    label: "Jawaban Benar per Kolom",
                    data: vals,
                    borderColor: "#0f172a",
                    backgroundColor: "rgba(186, 230, 253, 0.55)",
                    borderWidth: 2.5,
                    tension: 0.35,
                    fill: true,
                    pointRadius: 4,
                    pointBackgroundColor: "#0f172a",
                    pointBorderColor: "#0f172a"
                },
                {
                    type: "line",
                    label: `Rata-Rata Benar (${avg.toFixed(1)})`,
                    data: vals.map(() => Number(avg.toFixed(1))),
                    borderColor: "#334155",
                    borderWidth: 1.6,
                    borderDash: [4, 4],
                    fill: false,
                    pointRadius: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            plugins: {
                title: { display: true, text: "GRAFIK PERFORMA TES PAULI PER KOLOM" },
                legend: {
                    labels: {
                        usePointStyle: true,
                        boxWidth: 14
                    }
                }
            },
            scales: {
                x: {
                    title: { display: true, text: "Kolom" },
                    grid: { color: "#e2e8f0" }
                },
                y: {
                    beginAtZero: true,
                    suggestedMax: 16,
                    ticks: { stepSize: 2 },
                    title: { display: true, text: "Jumlah Benar" },
                    grid: { color: "#e2e8f0" }
                }
            }
        }
    });
}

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

function buildPsychogramAssessment(record) {
    const isFailed = record.status === "failed";
    const iq = Number(record.iqScore);
    const hasIQ = !Number.isNaN(iq) && iq > 0;

    const cfitParts = (record.cfitScore || "0/4").split("/");
    const logicParts = (record.logicScore || "0/4").split("/");
    const mathParts = (record.mathScore || "0/4").split("/");

    const cfitRatio = Number(cfitParts[1]) ? (Number(cfitParts[0]) / Number(cfitParts[1])) : 0;
    const logicRatio = Number(logicParts[1]) ? (Number(logicParts[0]) / Number(logicParts[1])) : 0;
    const mathRatio = Number(mathParts[1]) ? (Number(mathParts[0]) / Number(mathParts[1])) : 0;

    const k = record.kostickScores || { L: 0, O: 0, A: 0, S: 0 };
    const d = record.discScores || { D: 0, I: 0, S: 0, C: 0 };

    const toLevel1to5 = (score01, boost = 0) => {
        if (isFailed) return 1;
        const raw = Math.round(1.5 + score01 * 3 + boost);
        return Math.max(1, Math.min(5, raw));
    };

    const items = [
        {
            group: "Intelegensi",
            no: 1,
            name: "Sistematika Berpikir",
            desc: "Kemampuan untuk menguraikan suatu informasi secara teratur, logis dan mudah dimengerti sehingga dapat membentuk suatu sistem yang menyeluruh dan terpadu.",
            level: toLevel1to5(cfitRatio, (d.C || 0) * 0.15),
            normCol: 6
        },
        {
            group: "Intelegensi",
            no: 2,
            name: "Kreativitas",
            desc: "Kemampuan seseorang untuk menghasilkan gagasan-gagasan yang baru dan berguna yang merupakan kombinasi dari unsur-unsur yang telah ada sebelumnya untuk dapat memecahkan masalah yang dihadapinya.",
            level: toLevel1to5((cfitRatio + logicRatio) / 2, (d.I || 0) * 0.15),
            normCol: 6
        },
        {
            group: "Intelegensi",
            no: 3,
            name: "Daya Tangkap",
            desc: "Kemampuan individu untuk menerima informasi dari lingkungan.",
            level: toLevel1to5(logicRatio, hasIQ && iq >= 90 ? 0.4 : 0),
            normCol: 6
        },
        {
            group: "Intelegensi",
            no: 4,
            name: "Kemampuan Analisa Masalah",
            desc: "Kemampuan dalam melihat masalah secara rinci, analisa data, melihat hubungan yang logis antara yang satu dan yang lain.",
            level: toLevel1to5((cfitRatio + mathRatio) / 2, 0),
            normCol: 6
        },
        {
            group: "Intelegensi",
            no: 5,
            name: "Fleksibilitas Berpikir",
            desc: "Kemampuan individu dalam menyesuaikan diri dari pemikiran yang satu ke pemikiran yang lain.",
            level: toLevel1to5((cfitRatio + logicRatio) / 2, (d.I || 0) * 0.1),
            normCol: 6
        },
        {
            group: "Intelegensi",
            no: 6,
            name: "Kemampuan Berpikir Kritis",
            desc: "Kemampuan menganalisis atau menelaah suatu ide maupun gagasan setelah memahami suatu ide atau gagasan tersebut.",
            level: toLevel1to5((logicRatio + mathRatio) / 2, 0),
            normCol: 7
        },
        {
            group: "Sikap Kerja",
            no: 1,
            name: "Kerjasama",
            desc: "Kemampuan untuk bekerja dalam kelompok dan berpartisipasi dalam pencapaian tujuan kelompok.",
            level: toLevel1to5(((k.S || 0) + (d.S || 0) + (d.I || 0)) / 6, 0),
            normCol: 7
        },
        {
            group: "Sikap Kerja",
            no: 2,
            name: "Sistematika Kerja",
            desc: "Kemampuan untuk bekerja secara terencana, sistematis, teratur dan menunjukkan prestasi secara kontinu.",
            level: toLevel1to5(((k.O || 0) + (d.C || 0)) / 5, mathRatio * 0.4),
            normCol: 6
        },
        {
            group: "Sikap Kerja",
            no: 3,
            name: "Inisiatif",
            desc: "Usaha secara aktif untuk memulai sesuatu kegiatan guna mencari penyelesaian terhadap masalah yang dihadapi.",
            level: toLevel1to5(((k.A || 0) + (d.D || 0)) / 5, 0),
            normCol: 7
        },
        {
            group: "Sikap Kerja",
            no: 4,
            name: "Komitmen Kerja",
            desc: "Kemampuan berkomitmen untuk mencapai hasil terbaik.",
            level: toLevel1to5(((k.A || 0) + (k.O || 0)) / 5, 0.2),
            normCol: 6
        },
        {
            group: "Sikap Kerja",
            no: 5,
            name: "Ketekunan",
            desc: "Kemampuan untuk bertahan di tengah tekanan dan kesulitan yang ada.",
            level: toLevel1to5(((k.O || 0) + (d.S || 0)) / 5, isFailed ? -1.5 : 0.2),
            normCol: 5
        },
        {
            group: "Kepribadian",
            no: 1,
            name: "Kepercayaan Diri",
            desc: "Keyakinan terhadap kemampuan diri sendiri dalam menghadapi tugas, tantangan, maupun interaksi sosial.",
            level: toLevel1to5(((d.D || 0) + (d.I || 0) + (k.L || 0)) / 6, 0),
            normCol: 6
        },
        {
            group: "Kepribadian",
            no: 2,
            name: "Stabilitas Emosi",
            desc: "Kemampuan mengendalikan emosi dan menjaga ketenangan saat menghadapi tekanan atau situasi dinamis.",
            level: toLevel1to5(((d.S || 0) + (d.C || 0)) / 5, isFailed ? -1.5 : 0.2),
            normCol: 6
        },
        {
            group: "Kepribadian",
            no: 3,
            name: "Penyesuaian Diri",
            desc: "Kemampuan beradaptasi dengan lingkungan, aturan, maupun perubahan ritme kerja secara wajar.",
            level: toLevel1to5(((d.S || 0) + (d.I || 0) + (k.S || 0)) / 6, 0),
            normCol: 6
        },
        {
            group: "Kepribadian",
            no: 4,
            name: "Pengambil Keputusan",
            desc: "Kemampuan menentukan pilihan atau tindakan secara tegas dan terukur berdasarkan informasi yang ada.",
            level: toLevel1to5(((k.L || 0) + (d.D || 0)) / 5, logicRatio * 0.3),
            normCol: 6
        },
        {
            group: "Kepribadian",
            no: 5,
            name: "Motivasi Memimpin",
            desc: "Dorongan untuk mengarahkan, membimbing, serta menggerakkan orang lain dalam mencapai sasaran kerja.",
            level: toLevel1to5(((k.L || 0) + (d.D || 0) + (k.A || 0)) / 6, 0),
            normCol: 6
        }
    ];

    const avgScore = items.length
        ? (items.reduce((acc, it) => acc + it.level, 0) / items.length).toFixed(2)
        : "0.00";

    const sel = evaluateSelectionByIQ(record.iqScore, isFailed);
    const avgNum = Number(avgScore);
    const recText = (!isFailed && avgNum >= 3.2 && sel.label !== "Tidak Lolos")
        ? "Disarankan"
        : (sel.label === "Dapat Dipertimbangkan" ? "Dipertimbangkan" : "Tidak disarankan");

    const needsDevelopment = items.filter(it => it.level <= 2).map(it => it.name);
    const sufficientAspects = items.filter(it => it.level >= 3).map(it => it.name);

    const potensiList = [];
    if ((k.A || 0) >= 2 || (d.D || 0) >= 2) potensiList.push("Berorientasi pada pencapaian target & hasil kerja");
    if ((k.O || 0) >= 2 || (d.C || 0) >= 2) potensiList.push("Cenderung teliti, rapi, dan mengikuti prosedur kerja");
    if ((k.L || 0) >= 2) potensiList.push("Memiliki kecenderungan kepemimpinan & koordinasi tim");
    if ((k.S || 0) >= 2 || (d.S || 0) >= 2 || (d.I || 0) >= 2) potensiList.push("Mampu menjaga relasi kerja dan komunikasi dalam tim");
    if (potensiList.length === 0) potensiList.push("Perlu pendampingan dan pengarahan terstruktur untuk mengoptimalkan potensi kerja");

    return {
        items,
        avgScore,
        recText,
        needsDevelopment: needsDevelopment.length > 0 ? needsDevelopment : ["Tidak ada aspek kritis yang perlu dikoreksi mendesak"],
        sufficientAspects: sufficientAspects.length > 0 ? sufficientAspects : ["Perlu peningkatan konsistensi pada seluruh aspek"],
        potensiList
    };
}

function renderPsychogramTableRows(items) {
    const groups = ["Intelegensi", "Sikap Kerja", "Kepribadian"];
    let html = "";

    groups.forEach(groupName => {
        const groupItems = items.filter(x => x.group === groupName);
        html += `
            <tr style="background:#f1f5f9;">
                <td colspan="13" style="padding:4px 8px; border:1px solid #334155; font-weight:700; font-size:10px; color:#0f172a;">
                    ${groupName}
                </td>
            </tr>
        `;

        groupItems.forEach(it => {
            const markColMap = { 1: 2, 2: 3, 3: 5, 4: 8, 5: 10 };
            const markCol = markColMap[it.level] || 5;

            let scaleCells = "";
            for (let col = 1; col <= 10; col++) {
                const isMark = col === markCol;
                const isNorm = col === it.normCol;
                const bg = isNorm ? "#cbd5e1" : "#ffffff";
                const markTxt = isMark ? `<strong style="color:#0f172a; font-size:11px;">V</strong>` : "";
                scaleCells += `<td style="width:22px; text-align:center; border:1px solid #334155; background:${bg}; padding:2px 1px; font-size:9.5px;">${markTxt}</td>`;
            }

            html += `
                <tr>
                    <td style="width:24px; text-align:center; border:1px solid #334155; padding:3px 3px; font-size:9.5px; vertical-align:top;">${it.no}.</td>
                    <td style="border:1px solid #334155; padding:3px 6px; font-size:9.5px; line-height:1.22; vertical-align:top;">
                        <div style="font-weight:700; color:#0f172a; margin-bottom:2px;">${it.name}</div>
                        <div style="color:#334155; font-size:8.5px; line-height:1.2;">${it.desc}</div>
                    </td>
                    ${scaleCells}
                </tr>
            `;
        });
    });

    return html;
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
    const sel = evaluateSelectionByIQ(record.iqScore, isFailed);
    const statusBadgeColor = sel.label === "Lolos" ? "#15803d" : (sel.label === "Dapat Dipertimbangkan" ? "#ca8a04" : "#dc2626");
    const psycho = buildPsychogramAssessment(record);

    buildChartsForPDF(record, branding.primaryColor);
    buildPauliChartForPDF(record, branding.primaryColor);
    await new Promise(resolve => setTimeout(resolve, 250));

    const discImgUrl = document.getElementById("chart-disc-canvas").toDataURL("image/png", 1.0);
    const aspectsImgUrl = document.getElementById("chart-aspects-canvas").toDataURL("image/png", 1.0);
    const pauliCanvasEl = document.getElementById("chart-pauli-canvas");
    const pauliImgUrl = pauliCanvasEl ? pauliCanvasEl.toDataURL("image/png", 1.0) : "";

    const pResPDF = record.pauliResult || null;
    const pauliPdfSectionHtml = pResPDF ? `
        <div style="page-break-before: always; padding-top: 4px;">
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #334155; padding-bottom:6px; margin-bottom:10px;">
                ${branding.logoDataUrl ? `<img src="${branding.logoDataUrl}" style="max-height:36px; max-width:95px; object-fit:contain;">` : `<strong style="font-size:12px;">${branding.companyName}</strong>`}
                <span style="font-size:11px; font-weight:600; color:#475569;">${candidateDisplay} • ${bio.phone || "-"}</span>
            </div>
            <h3 style="font-size:14px; border-left:4px solid ${branding.primaryColor}; padding-left:8px; margin:0 0 10px;">Hasil Tes Pauli (Tes Koran) — Bagian 3/6</h3>
            <table style="width:100%; border-collapse:collapse; margin-bottom:12px; font-size:11px;">
                <tr>
                    <td style="padding:6px 8px; background:#f8fafc; border:1px solid #cbd5e1; width:25%;"><strong>Total Sel Target</strong></td>
                    <td style="padding:6px 8px; border:1px solid #cbd5e1; width:25%;">${pResPDF.totalTargets}</td>
                    <td style="padding:6px 8px; background:#f8fafc; border:1px solid #cbd5e1; width:25%;"><strong>Total Jawaban</strong></td>
                    <td style="padding:6px 8px; border:1px solid #cbd5e1; width:25%;">${pResPDF.totalAnswered}</td>
                </tr>
                <tr>
                    <td style="padding:6px 8px; background:#f8fafc; border:1px solid #cbd5e1;"><strong>Jawaban Benar</strong></td>
                    <td style="padding:6px 8px; border:1px solid #cbd5e1;">${pResPDF.correct}</td>
                    <td style="padding:6px 8px; background:#f8fafc; border:1px solid #cbd5e1;"><strong>Jawaban Salah</strong></td>
                    <td style="padding:6px 8px; border:1px solid #cbd5e1;">${pResPDF.wrong}</td>
                </tr>
                <tr>
                    <td style="padding:6px 8px; background:#f8fafc; border:1px solid #cbd5e1;"><strong>Tidak Dijawab</strong></td>
                    <td style="padding:6px 8px; border:1px solid #cbd5e1;">${pResPDF.unanswered}</td>
                    <td style="padding:6px 8px; background:#f8fafc; border:1px solid #cbd5e1;"><strong>Waktu Digunakan</strong></td>
                    <td style="padding:6px 8px; border:1px solid #cbd5e1;">${pResPDF.elapsedText} / ${pResPDF.timeLimitText || "05:00"}</td>
                </tr>
                <tr>
                    <td style="padding:6px 8px; background:#f8fafc; border:1px solid #cbd5e1;"><strong>Skor Persen</strong></td>
                    <td style="padding:6px 8px; border:1px solid #cbd5e1;"><strong>${pResPDF.scorePct}%</strong> (Akurasi: ${pResPDF.accuracyPct ?? 0}%)</td>
                    <td style="padding:6px 8px; background:#f8fafc; border:1px solid #cbd5e1;"><strong>Predikat Hasil</strong></td>
                    <td style="padding:6px 8px; border:1px solid #cbd5e1;"><strong>${pResPDF.predicate}</strong></td>
                </tr>
            </table>
            ${pauliImgUrl ? `<div style="border:1px solid #cbd5e1; border-radius:6px; padding:8px; text-align:center; background:#fff;"><img src="${pauliImgUrl}" style="width:100%; height:220px; object-fit:contain;"></div>` : ""}
            ${buildPauliCriteriaAnalysis(pResPDF)}
        </div>
    ` : "";

    const capturesHtml = (record.captures && record.captures.length > 0)
        ? record.captures.map(c => `
            <div style="border:1px solid #cbd5e1; border-radius:6px; padding:6px; width:215px; text-align:center; background:#f8fafc;">
                <img src="${c.img}" style="width:200px; height:140px; object-fit:cover; border-radius:4px; transform:scaleX(-1);">
                <div style="font-size:10px; font-weight:bold; margin-top:5px; color:#0f172a;">${c.time} (${c.label})</div>
            </div>
        `).join("")
        : `<p style="font-size:12px; color:#64748b;">Tidak ada tangkapan kamera tersimpan.</p>`;

    const subtestRowsHtml = (record.subtestHistory && record.subtestHistory.length > 0)
        ? record.subtestHistory.map((s, idx) => `
            <tr>
                <td style="padding:6px 8px; border:1px solid #cbd5e1;">${idx + 1}</td>
                <td style="padding:6px 8px; border:1px solid #cbd5e1;"><strong>${s.name}</strong></td>
                <td style="padding:6px 8px; border:1px solid #cbd5e1;">${s.start}</td>
                <td style="padding:6px 8px; border:1px solid #cbd5e1;">${s.end}</td>
                <td style="padding:6px 8px; border:1px solid #cbd5e1;">${s.duration}</td>
            </tr>
        `).join("")
        : `<tr><td colspan="5" style="padding:8px; border:1px solid #cbd5e1; text-align:center; color:#64748b;">Belum ada riwayat subtes</td></tr>`;

    const logsHtml = (record.testLogs && record.testLogs.length > 0)
        ? record.testLogs.map(l => {
            const isWarning = /pelanggaran|diskualifikasi|keluar|pindah|gelap|blokir|screenshot/i.test(l.event);
            const colorStyle = isWarning ? "color:#dc2626; font-weight:600;" : "color:#1e293b;";
            return `<li style="margin-bottom:5px; ${colorStyle}">${l.time} : ${l.event}</li>`;
        }).join("")
        : `<li>Tidak ada catatan log aktivitas.</li>`;

    const devBullets = psycho.needsDevelopment.map(x => `<li style="margin-bottom:3px;">${x}</li>`).join("");
    const sufBullets = psycho.sufficientAspects.map(x => `<li style="margin-bottom:3px;">${x}</li>`).join("");
    const potBullets = psycho.potensiList.map(x => `<li style="margin-bottom:3px;">${x}</li>`).join("");

    const reportHtml = `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; margin: 0; padding: 18px 22px; color: #0f172a; width: 100%; max-width: 720px; margin: 0 auto; background: #ffffff; box-sizing: border-box;">
            <!-- HEADER HALAMAN 1 -->
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom: 3px solid ${branding.primaryColor}; padding-bottom: 10px; margin-bottom: 14px;">
                <div style="display:flex; align-items:center; gap:10px;">
                    ${branding.logoDataUrl ? `<img src="${branding.logoDataUrl}" style="max-height:44px; max-width:110px; object-fit:contain;">` : ""}
                    <div>
                        <h2 style="margin:0; color:#0f172a; font-size:17px;">${branding.companyName}</h2>
                        <p style="margin:2px 0 0; font-size:10px; color:#64748b;">Laporan Hasil Pemeriksaan Psikologi (CFIT • Logika • Pauli • Matematika • Kostick • DISC)</p>
                    </div>
                </div>
                <div style="text-align:right;">
                    <span style="background:${statusBadgeColor}; color:#fff; padding:4px 10px; border-radius:20px; font-size:10px; font-weight:bold;">SELEKSI: ${sel.label.toUpperCase()}</span>
                    <p style="margin:4px 0 0; font-size:10px; color:#475569;">Kode: <strong>${record.code}</strong> • HRD: <strong>${record.createdBy || "-"}</strong></p>
                </div>
            </div>

            <!-- 1. BIODATA -->
            <h3 style="font-size:13px; border-left:4px solid ${branding.primaryColor}; padding-left:8px; margin:0 0 8px;">1. Biodata Kandidat</h3>
            <table style="width:100%; border-collapse:collapse; margin-bottom:14px; font-size:11px;">
                <tr>
                    <td style="padding:5px 8px; background:#f8fafc; border:1px solid #cbd5e1; width:20%;"><strong>Nama Lengkap</strong></td>
                    <td style="padding:5px 8px; border:1px solid #cbd5e1; width:30%;">${candidateDisplay}</td>
                    <td style="padding:5px 8px; background:#f8fafc; border:1px solid #cbd5e1; width:20%;"><strong>Posisi Dilamar</strong></td>
                    <td style="padding:5px 8px; border:1px solid #cbd5e1; width:30%;">${record.position}</td>
                </tr>
                <tr>
                    <td style="padding:5px 8px; background:#f8fafc; border:1px solid #cbd5e1;"><strong>No. HP / WA</strong></td>
                    <td style="padding:5px 8px; border:1px solid #cbd5e1;">${bio.phone || "-"}</td>
                    <td style="padding:5px 8px; background:#f8fafc; border:1px solid #cbd5e1;"><strong>Email</strong></td>
                    <td style="padding:5px 8px; border:1px solid #cbd5e1;">${bio.email || "-"}</td>
                </tr>
                <tr>
                    <td style="padding:5px 8px; background:#f8fafc; border:1px solid #cbd5e1;"><strong>Pendidikan</strong></td>
                    <td style="padding:5px 8px; border:1px solid #cbd5e1;">${bio.education || "-"}</td>
                    <td style="padding:5px 8px; background:#f8fafc; border:1px solid #cbd5e1;"><strong>Keterangan</strong></td>
                    <td style="padding:5px 8px; border:1px solid #cbd5e1;">${record.notes}</td>
                </tr>
            </table>

            <!-- 2. SUMMARY PSIKOTEST -->
            <h3 style="font-size:13px; border-left:4px solid ${branding.primaryColor}; padding-left:8px; margin:0 0 8px;">2. Summary Psikotest</h3>
            <div style="border:1px solid #cbd5e1; border-radius:8px; padding:12px 14px; margin-bottom:14px; background:#ffffff; font-size:11px; line-height:1.45;">
                <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; border-bottom:1px solid #e2e8f0; padding-bottom:8px; margin-bottom:10px;">
                    <div><strong>Skor Rata-Rata :</strong> ${psycho.avgScore} ( ${psycho.recText} )</div>
                    <div><strong>Nilai IQ :</strong> ${record.iqScore ?? "-"} (${record.iqClass || "-"})</div>
                    <div><strong>Ringkasan :</strong> ${record.resultSummary}</div>
                </div>

                <div style="margin-bottom:8px;">
                    <div style="font-weight:700; color:#0f172a; margin-bottom:3px;">Aspek Yang Perlu Dikembangkan</div>
                    <ul style="margin:0; padding-left:18px; color:#334155;">${devBullets}</ul>
                </div>

                <div style="margin-bottom:8px;">
                    <div style="font-weight:700; color:#0f172a; margin-bottom:3px;">Aspek Yang Cukup</div>
                    <ul style="margin:0; padding-left:18px; color:#334155;">${sufBullets}</ul>
                </div>

                <div>
                    <div style="font-weight:700; color:#0f172a; margin-bottom:3px;">Potensi</div>
                    <ul style="margin:0; padding-left:18px; color:#334155;">${potBullets}</ul>
                </div>
            </div>

            <!-- 3. GRAFIK PROFIL DISC & KOSTICK -->
            <h3 style="font-size:13px; border-left:4px solid ${branding.primaryColor}; padding-left:8px; margin:0 0 8px;">3. Grafik Profil DISC & Faktor Kostick</h3>
            <div style="display:flex; gap:10px; margin-bottom:14px;">
                <div style="flex:1; border:1px solid #cbd5e1; border-radius:6px; padding:6px; text-align:center;">
                    <img src="${discImgUrl}" style="width:100%; height:175px; object-fit:contain;">
                </div>
                <div style="flex:1; border:1px solid #cbd5e1; border-radius:6px; padding:6px; text-align:center;">
                    <img src="${aspectsImgUrl}" style="width:100%; height:175px; object-fit:contain;">
                </div>
            </div>

            ${pauliPdfSectionHtml}

            <!-- HALAMAN BARU: PSIKOGRAM HASIL PEMERIKSAAN PSIKOLOGI -->
            <div style="page-break-before: always; padding-top: 4px;">
                <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #334155; padding-bottom:6px; margin-bottom:10px;">
                    ${branding.logoDataUrl ? `<img src="${branding.logoDataUrl}" style="max-height:36px; max-width:95px; object-fit:contain;">` : `<strong style="font-size:12px;">${branding.companyName}</strong>`}
                    <span style="font-size:11px; font-weight:600; color:#475569;">${candidateDisplay} • ${bio.phone || "-"}</span>
                </div>

                <h3 style="text-align:center; font-size:15px; letter-spacing:0.4px; margin:6px 0 12px; color:#0f172a;">PSIKOGRAM HASIL PEMERIKSAAN PSIKOLOGI</h3>

                <table style="width:100%; border-collapse:collapse; margin-bottom:14px;">
                    <thead>
                        <tr>
                            <th rowspan="3" colspan="2" style="border:1px solid #334155; background:#f8fafc; font-size:11px; padding:6px;">ASPEK PSIKOLOGIS</th>
                            <th colspan="10" style="border:1px solid #334155; background:#f8fafc; font-size:11px; padding:5px;">KATEGORI PENILAIAN</th>
                        </tr>
                        <tr style="font-size:10px; background:#f8fafc;">
                            <th style="border:1px solid #334155; padding:3px;">SK</th>
                            <th colspan="2" style="border:1px solid #334155; padding:3px;">K</th>
                            <th colspan="4" style="border:1px solid #334155; padding:3px;">C</th>
                            <th colspan="2" style="border:1px solid #334155; padding:3px;">B</th>
                            <th style="border:1px solid #334155; padding:3px;">SB</th>
                        </tr>
                        <tr style="font-size:10px; background:#f8fafc;">
                            <th style="border:1px solid #334155; padding:3px;">1</th>
                            <th colspan="2" style="border:1px solid #334155; padding:3px;">2</th>
                            <th colspan="4" style="border:1px solid #334155; padding:3px;">3</th>
                            <th colspan="2" style="border:1px solid #334155; padding:3px;">4</th>
                            <th style="border:1px solid #334155; padding:3px;">5</th>
                        </tr>
                        <tr style="font-size:9px; background:#e2e8f0;">
                            <th colspan="2" style="border:1px solid #334155; padding:3px; text-align:left;">Keterangan: V = Skor Kandidat | Area Abu-Abu = Standar Acuan</th>
                            <th style="border:1px solid #334155; padding:3px;">1</th>
                            <th style="border:1px solid #334155; padding:3px;">2</th>
                            <th style="border:1px solid #334155; padding:3px;">3</th>
                            <th style="border:1px solid #334155; padding:3px;">4</th>
                            <th style="border:1px solid #334155; padding:3px;">5</th>
                            <th style="border:1px solid #334155; padding:3px;">6</th>
                            <th style="border:1px solid #334155; padding:3px;">7</th>
                            <th style="border:1px solid #334155; padding:3px;">8</th>
                            <th style="border:1px solid #334155; padding:3px;">9</th>
                            <th style="border:1px solid #334155; padding:3px;">10</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${renderPsychogramTableRows(psycho.items)}
                    </tbody>
                </table>
            </div>

            <!-- HALAMAN BARU: HISTORI SUBTES, FOTO PELAKSANAAN & TEST LOG -->
            <div style="page-break-before: always; padding-top: 4px;">
                <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #334155; padding-bottom:6px; margin-bottom:12px;">
                    ${branding.logoDataUrl ? `<img src="${branding.logoDataUrl}" style="max-height:36px; max-width:95px; object-fit:contain;">` : `<strong style="font-size:12px;">${branding.companyName}</strong>`}
                    <span style="font-size:11px; font-weight:600; color:#475569;">${candidateDisplay} • ${bio.phone || "-"}</span>
                </div>

                <h3 style="font-size:14px; margin:0 0 8px; color:#0f172a;">Histori Pengerjaan Subtes</h3>
                <table style="width:100%; border-collapse:collapse; margin-bottom:16px; font-size:11px;">
                    <thead>
                        <tr style="background:#f8fafc;">
                            <th style="padding:6px 8px; border:1px solid #cbd5e1; text-align:left;">#</th>
                            <th style="padding:6px 8px; border:1px solid #cbd5e1; text-align:left;">Nama Subtes</th>
                            <th style="padding:6px 8px; border:1px solid #cbd5e1; text-align:left;">Mulai</th>
                            <th style="padding:6px 8px; border:1px solid #cbd5e1; text-align:left;">Selesai</th>
                            <th style="padding:6px 8px; border:1px solid #cbd5e1; text-align:left;">Durasi</th>
                        </tr>
                    </thead>
                    <tbody>${subtestRowsHtml}</tbody>
                </table>

                <h3 style="font-size:14px; margin:0 0 8px; color:#0f172a;">Foto Pelaksanaan</h3>
                <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:18px;">
                    ${capturesHtml}
                </div>

                <h3 style="font-size:14px; margin:0 0 8px; color:#0f172a;">Test Log</h3>
                <ul style="font-size:11px; padding-left:18px; margin:0 0 14px; line-height:1.5;">
                    ${logsHtml}
                </ul>
            </div>
        </div>
    `;

    const tempContainer = document.createElement("div");
    tempContainer.innerHTML = reportHtml;
    const wrapper = document.getElementById("pdf-print-wrapper");
    wrapper.appendChild(tempContainer);

    const opt = {
        margin: [0.4, 0.4, 0.4, 0.4],
        filename: `Laporan_Psikotes_${candidateDisplay.replace(/\s+/g, "_")}_${record.code}.pdf`,
        image: { type: "jpeg", quality: 0.95 },
        html2canvas: { scale: 2, useCORS: true, scrollX: 0, scrollY: 0 },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" }
    };

    html2pdf().set(opt).from(tempContainer.firstElementChild).toPdf().get("pdf").then((pdf) => {
        const totalPages = pdf.internal.getNumberOfPages();
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        for (let i = 1; i <= totalPages; i++) {
            pdf.setPage(i);
            pdf.setFontSize(8);
            pdf.setTextColor(100, 116, 139);
            pdf.text("DOKUMEN BERSIFAT RAHASIA", pageWidth / 2, pageHeight - 0.18, { align: "center" });
            pdf.text(`Halaman ${i} / ${totalPages}`, pageWidth - 0.4, pageHeight - 0.18, { align: "right" });
        }
    }).save().then(() => {
        wrapper.removeChild(tempContainer);
    });
}

// ==========================================
// 9. KUSTOMISASI LOGO & LAYOUT WARNA (KHUSUS SUPER ADMIN)
// ==========================================
let tempLogoBase64 = null;

function ensureSuperAdminForCustomize() {
    const currentHRD = JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_HRD));
    if (!currentHRD || !isSuperAdminEmail(currentHRD.email)) {
        alert("Hanya Super Admin yang dapat mengubah kustomisasi web!");
        return false;
    }
    return true;
}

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
    if (!ensureSuperAdminForCustomize()) return;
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
    if (!ensureSuperAdminForCustomize()) return;
    const currentBranding = getBrandingLocal();
    const updatedBranding = {
        companyName: document.getElementById("custom-company-name").value.trim() || "PT Bara Sangray Sehati",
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
    if (!ensureSuperAdminForCustomize()) return;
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
// 10. VALIDASI KODE AKSES KANDIDAT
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
        feedback.innerText = `❌ Kode ${inputCode} sudah pernah digunakan atau tidak aktif (Status: ${found.status.toUpperCase()}).`;
        feedback.style.color = "#dc2626";
        setupArea.classList.add("hidden");
        return;
    }

    if (isCodeExpired(found)) {
        found.status = "expired";
        found.notes = `Expired (${formatExpiredLabel(found.expiresAt)})`;
        await saveTestCodes(codes);

        feedback.innerText = `❌ Kode ${inputCode} sudah EXPIRED (Batas: ${formatExpiredLabel(found.expiresAt)}). Hubungi HRD untuk kode baru.`;
        feedback.style.color = "#dc2626";
        setupArea.classList.add("hidden");
        return;
    }

    activeTestCodeObj = found;
    const expNote = found.expiresAt ? ` • Batas: ${formatExpiredLabel(found.expiresAt)}` : "";
    feedback.innerText = `✅ Kode Valid! Undangan untuk posisi: ${found.position} (HRD: ${found.createdBy || "-"})${expNote}`;
    feedback.style.color = "#15803d";

    document.getElementById("access-code-input").disabled = true;
    document.getElementById("btn-verify-code").disabled = true;
    setupArea.classList.remove("hidden");

    if (!found.roomId && found.targetName && found.targetName !== "Kandidat Umum") {
        document.getElementById("candidate-name").value = found.targetName;
    } else {
        document.getElementById("candidate-name").value = "";
    }
}

// ==========================================
// 11. WEBCAM PROCTORING, CAPTURE & ANTI-CHEAT
// ==========================================
let candidateName = "";
let webcamStream = null;
let isTestActive = false;
let isDisqualified = false;
let wasFullscreenActive = false;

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

// ==========================================
// 11B. MODUL TES PAULI (TES KORAN)
// ==========================================
const PAULI_CONFIG = {
    cols: 13,
    rows: 16,
    duration: 299,
    colDuration: 23
};
let pauliGridData = [];
let pauliColStats = [];
let pauliCurrentCol = 0;
let pauliCurrentRow = 0;
let pauliTotalAnswered = 0;
let pauliCorrect = 0;
let pauliWrong = 0;
let pauliStartTimeMs = 0;
let pauliElapsedSec = 0;
let pauliFinalResult = null;
let pauliKeyListenerBound = false;
let pauliColTimeRemaining = 0;
let pauliColTimerInterval = null;
let pauliHasStarted = false;

function stopPauliColTimer() {
    if (pauliColTimerInterval) {
        clearInterval(pauliColTimerInterval);
        pauliColTimerInterval = null;
    }
}

function updatePauliColTimerDisplay() {
    const el = document.getElementById("pauli-col-timer");
    if (el) {
        el.innerText = formatMMSS(pauliColTimeRemaining);
        el.style.color = pauliColTimeRemaining <= 5 ? "#dc2626" : "#c2410c";
    }
}

function advancePauliColumnOrFinish() {
    if (pauliCurrentCol < PAULI_CONFIG.cols - 1) {
        pauliCurrentCol++;
        pauliCurrentRow = 0;
        startPauliColTimer();
        renderPauliSection();
    } else {
        stopPauliColTimer();
        finalizePauliResult();
        clearInterval(timerInterval);
        nextSectionOrFinish();
    }
}

function startPauliColTimer() {
    stopPauliColTimer();
    pauliColTimeRemaining = PAULI_CONFIG.colDuration;
    updatePauliColTimerDisplay();
    pauliColTimerInterval = setInterval(() => {
        const sec = testSections[currentSectionIdx];
        if (!isTestActive || isDisqualified || !sec || sec.id !== "pauli") {
            stopPauliColTimer();
            return;
        }
        pauliColTimeRemaining--;
        updatePauliColTimerDisplay();
        if (pauliColTimeRemaining <= 0) {
            advancePauliColumnOrFinish();
        }
    }, 1000);
}

function formatMMSS(totalSec) {
    const s = Math.max(0, Math.round(totalSec));
    const mm = Math.floor(s / 60).toString().padStart(2, "0");
    const ss = (s % 60).toString().padStart(2, "0");
    return `${mm}:${ss}`;
}

function getPauliPredicate(scorePct) {
    if (scorePct >= 85) return { label: "Sangat Baik (Skor ≥ 85%)", color: "#15803d" };
    if (scorePct >= 70) return { label: "Baik (Skor 70–84%)", color: "#0369a1" };
    if (scorePct >= 50) return { label: "Cukup (Skor 50–69%)", color: "#b45309" };
    return { label: "Kurang (Skor < 50%)", color: "#64748b" };
}

function initPauliSession() {
    pauliGridData = [];
    pauliColStats = [];
    for (let c = 0; c < PAULI_CONFIG.cols; c++) {
        const col = [];
        for (let r = 0; r < PAULI_CONFIG.rows; r++) {
            col.push(Math.floor(Math.random() * 10));
        }
        pauliGridData.push(col);
        pauliColStats.push({ label: `K${c + 1}`, answered: 0, correct: 0, wrong: 0 });
    }
    pauliCurrentCol = 0;
    pauliCurrentRow = 0;
    pauliTotalAnswered = 0;
    pauliCorrect = 0;
    pauliWrong = 0;
    pauliStartTimeMs = Date.now();
    pauliElapsedSec = 0;
    pauliFinalResult = null;

    if (!pauliKeyListenerBound) {
        pauliKeyListenerBound = true;
        document.addEventListener("keydown", handlePauliKeydown);
    }
    startPauliColTimer();
}

function handlePauliKeydown(e) {
    const sec = testSections[currentSectionIdx];
    if (!isTestActive || isDisqualified || !sec || sec.id !== "pauli" || !pauliHasStarted) return;
    if (e.key >= "0" && e.key <= "9") {
        e.preventDefault();
        submitPauliDigit(parseInt(e.key, 10));
    }
}

function submitPauliDigit(digit) {
    const sec = testSections[currentSectionIdx];
    if (!isTestActive || isDisqualified || !sec || sec.id !== "pauli" || !pauliHasStarted) return;

    const totalTargets = PAULI_CONFIG.cols * (PAULI_CONFIG.rows - 1);
    if (pauliCurrentCol >= PAULI_CONFIG.cols) return;

    const topVal = pauliGridData[pauliCurrentCol][pauliCurrentRow];
    const botVal = pauliGridData[pauliCurrentCol][pauliCurrentRow + 1];
    const expected = (topVal + botVal) % 10;

    pauliTotalAnswered++;
    pauliColStats[pauliCurrentCol].answered++;
    if (digit === expected) {
        pauliCorrect++;
        pauliColStats[pauliCurrentCol].correct++;
    } else {
        pauliWrong++;
        pauliColStats[pauliCurrentCol].wrong++;
    }

    pauliCurrentRow++;
    if (pauliCurrentRow >= PAULI_CONFIG.rows - 1) {
        advancePauliColumnOrFinish();
        return;
    }

    if (pauliTotalAnswered >= totalTargets || pauliCurrentCol >= PAULI_CONFIG.cols) {
        stopPauliColTimer();
        finalizePauliResult();
        clearInterval(timerInterval);
        nextSectionOrFinish();
        return;
    }

    renderPauliSection();
}

function finalizePauliResult() {
    stopPauliColTimer();
    if (pauliFinalResult) return pauliFinalResult;
    const totalTargets = PAULI_CONFIG.cols * (PAULI_CONFIG.rows - 1);
    const unanswered = Math.max(0, totalTargets - pauliTotalAnswered);
    const rawElapsed = pauliStartTimeMs ? Math.round((Date.now() - pauliStartTimeMs) / 1000) : 0;
    pauliElapsedSec = Math.min(PAULI_CONFIG.duration, Math.max(0, rawElapsed));
    const scorePct = totalTargets > 0 ? Math.round((pauliCorrect / totalTargets) * 100) : 0;
    const accuracyPct = pauliTotalAnswered > 0 ? Math.round((pauliCorrect / pauliTotalAnswered) * 100) : 0;
    const pred = getPauliPredicate(scorePct);

    pauliFinalResult = {
        totalTargets,
        totalAnswered: pauliTotalAnswered,
        correct: pauliCorrect,
        wrong: pauliWrong,
        unanswered,
        scorePct,
        accuracyPct,
        elapsedSec: pauliElapsedSec,
        elapsedText: formatMMSS(pauliElapsedSec),
        timeLimitText: formatMMSS(PAULI_CONFIG.duration),
        predicate: pred.label,
        predicateColor: pred.color,
        colStats: pauliColStats
    };
    return pauliFinalResult;
}

function renderPauliInstructionScreen() {
    const container = document.getElementById("question-container");
    if (!container) return;

    const btnNext = document.getElementById("btn-next");
    if (btnNext) btnNext.classList.add("hidden");

    const progressEl = document.getElementById("progress-fill");
    if (progressEl) progressEl.style.width = "0%";

    const timerEl = document.getElementById("timer");
    if (timerEl) timerEl.innerText = formatMMSS(PAULI_CONFIG.duration);

    const targetsPerCol = PAULI_CONFIG.rows - 1;
    container.innerHTML = `
        <div class="pauli-intro-card">
            <p class="pauli-intro-summary">
                Tes akan berjalan selama <strong>${formatMMSS(PAULI_CONFIG.duration)}</strong> dengan <strong>${PAULI_CONFIG.cols} kolom</strong>.<br>
                (Kolom/Jawab: ${targetsPerCol} sel, Waktu/kolom: <strong>${PAULI_CONFIG.colDuration} detik</strong>)
            </p>
            <hr class="pauli-intro-divider">
            <h3 class="pauli-intro-title">Petunjuk Pengerjaan:</h3>
            <ul class="pauli-intro-list">
                <li><span class="pauli-intro-icon">☑️</span><span>Tes akan berjalan di dalam area halaman ini.</span></li>
                <li><span class="pauli-intro-icon">⛶</span><span>Gunakan mode <strong>Fullscreen</strong> (layar penuh) untuk pengalaman terbaik.</span></li>
                <li><span class="pauli-intro-icon">⌨️</span><span>Gunakan <strong>keyboard</strong> (di PC) atau <strong>numpad</strong> (di ponsel) untuk menjawab.</span></li>
                <li><span class="pauli-intro-icon">➕</span><span>Jawablah hasil penjumlahan 2 angka (hanya digit terakhir). Contoh: <strong>2+5=7</strong>, <strong>5+9=4</strong>.</span></li>
                <li><span class="pauli-intro-icon">⇅</span><span>Anda akan bekerja dari <strong>Atas ke Bawah</strong> di setiap kolom.</span></li>
                <li><span class="pauli-intro-icon">⏱️</span><span>Setiap kolom memiliki batas waktu <strong>${PAULI_CONFIG.colDuration} detik</strong> sebelum pindah otomatis ke kolom selanjutnya.</span></li>
            </ul>
            <div class="pauli-intro-timer">${formatMMSS(PAULI_CONFIG.duration)}</div>
            <button type="button" class="pauli-start-btn" onclick="startPauliTestFromInstructions()">▶ Mulai Tes Pauli</button>
        </div>
    `;
}

function startPauliTestFromInstructions() {
    if (!isTestActive || isDisqualified) return;
    pauliHasStarted = true;
    sectionStartTime = new Date();

    const btnNext = document.getElementById("btn-next");
    if (btnNext) btnNext.classList.remove("hidden");

    initPauliSession();
    captureCandidateSnapshot("Tes Pauli");
    startTimer(PAULI_CONFIG.duration);
    renderPauliSection();
}

function renderPauliSection() {
    if (!pauliHasStarted) {
        renderPauliInstructionScreen();
        return;
    }
    const container = document.getElementById("question-container");
    if (!container) return;

    const totalTargets = PAULI_CONFIG.cols * (PAULI_CONFIG.rows - 1);
    const progress = (pauliTotalAnswered / totalTargets) * 100;
    document.getElementById("progress-fill").style.width = `${progress}%`;

    const gridColsHtml = pauliGridData.map((col, cIdx) => {
        const isActiveCol = cIdx === pauliCurrentCol;
        const cellsHtml = col.map((num, rIdx) => {
            let cls = "pauli-cell";
            if (isActiveCol && rIdx === pauliCurrentRow) cls += " pauli-pair-top";
            else if (isActiveCol && rIdx === pauliCurrentRow + 1) cls += " pauli-pair-bottom";
            else if (cIdx < pauliCurrentCol || (isActiveCol && rIdx < pauliCurrentRow)) cls += " pauli-done";
            return `<div class="${cls}">${num}</div>`;
        }).join("");

        return `<div class="pauli-col ${isActiveCol ? "active-col" : ""}"><div class="pauli-col-header">K${cIdx + 1}</div>${cellsHtml}</div>`;
    }).join("");

    const numpadButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => {
        const extraCls = n === 0 ? "pauli-key-zero" : "";
        return `<button type="button" class="pauli-key ${extraCls}" onclick="submitPauliDigit(${n})">${n}</button>`;
    }).join("");

    container.innerHTML = `
        <div class="pauli-wrapper">
            <div class="pauli-instruction">
                Jumlahkan <strong>dua angka yang disorot</strong> dari atas ke bawah, lalu tekan <strong>digit terakhirnya saja</strong> (contoh: <code>8 + 7 = 15</code> → tekan <code>5</code>). Bisa menggunakan keyboard angka atau tombol numpad di bawah.
            </div>
            <div class="pauli-status-bar">
                <span>Kolom: <strong>${Math.min(pauliCurrentCol + 1, PAULI_CONFIG.cols)}/${PAULI_CONFIG.cols}</strong></span>
                <span>Waktu Kolom: <strong id="pauli-col-timer" style="color:${pauliColTimeRemaining <= 5 ? '#dc2626' : '#c2410c'};">${formatMMSS(pauliColTimeRemaining)}</strong></span>
                <span>Terjawab: <strong>${pauliTotalAnswered}/${totalTargets}</strong></span>
                <span>Benar: <strong style="color:#15803d;">${pauliCorrect}</strong> • Salah: <strong style="color:#dc2626;">${pauliWrong}</strong></span>
            </div>
            <div class="pauli-grid-scroll">
                <div class="pauli-grid">${gridColsHtml}</div>
            </div>
            <div class="pauli-numpad-wrap">
                <div class="pauli-numpad">${numpadButtons}</div>
            </div>
        </div>
    `;

    const btnNext = document.getElementById("btn-next");
    if (btnNext) {
        btnNext.innerText = "Selesaikan Tes Pauli & Lanjut →";
    }
}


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

function captureCandidateSnapshot(label, isMultiFace = false) {
    try {
        const video = document.getElementById("webcam");
        if (!video || video.readyState < 2) return;

        const canvas = document.getElementById("motion-canvas");
        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        const imgData = canvas.toDataURL("image/jpeg", 0.55);
        const regularCount = candidateCaptures.filter(c => !c.isMultiFace).length;

        if (isMultiFace) {
            candidateCaptures.push({
                label: label,
                time: new Date().toLocaleTimeString("id-ID"),
                img: imgData,
                isMultiFace: true
            });
        } else {
            candidateCaptures.push({
                label: label,
                time: new Date().toLocaleTimeString("id-ID"),
                img: imgData,
                isMultiFace: false
            });
            if (regularCount >= 6) {
                const dropIdx = candidateCaptures.findIndex((c, idx) => idx > 0 && !c.isMultiFace);
                if (dropIdx !== -1) candidateCaptures.splice(dropIdx, 1);
            }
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

        // Deteksi 2 wajah atau lebih (FaceDetector API jika didukung browser)
        if ("FaceDetector" in window) {
            try {
                if (!window._bssFaceDetector) {
                    window._bssFaceDetector = new window.FaceDetector({ fastMode: true, maxDetectedFaces: 5 });
                }
                const nowMs = Date.now();
                if (!window._lastMultiFaceShotAt || (nowMs - window._lastMultiFaceShotAt > 15000)) {
                    window._bssFaceDetector.detect(canvas).then(faces => {
                        if (faces && faces.length >= 2) {
                            window._lastMultiFaceShotAt = Date.now();
                            document.getElementById("warning-text").innerText = `⚠️ Terdeteksi ${faces.length} wajah!`;
                            addTestLog(`Peringatan kamera: Terdeteksi ${faces.length} wajah dalam 1 frame`);
                            captureCandidateSnapshot(`Multi-Wajah (${faces.length})`, true);
                        }
                    }).catch(() => {});
                }
            } catch (e) {}
        }
    }, 1000);
}

async function recordScreenshotAttempt(detailReason = "Percobaan tangkap layar / screenshot") {
    if (!isTestActive || isDisqualified) return;

    const nowText = new Date().toLocaleTimeString("id-ID");
    const logEvent = `Percobaan screenshot: ${detailReason}`;

    addTestLog(logEvent);

    const codeStr = activeTestCodeObj ? activeTestCodeObj.code : "-";
    await recordAccessLog(candidateName || "Kandidat", codeStr, logEvent);

    if (activeTestCodeObj) {
        const codes = await getTestCodes();
        const idx = codes.findIndex(c => c.code === activeTestCodeObj.code);
        if (idx !== -1) {
            const prevCount = codes[idx].screenshotAttempts || 0;
            const nextCount = prevCount + 1;
            codes[idx] = {
                ...codes[idx],
                screenshotAttempts: nextCount,
                lastScreenshotAt: `${nowText} (${detailReason})`,
                testLogs: testLogs
            };
            await saveTestCodes(codes);
            showHRDScreenshotAlertBanner(codes[idx], nextCount, nowText, detailReason);
        }
    }
}

function showHRDScreenshotAlertBanner(record, count, timeText, reason) {
    const dashScreen = document.getElementById("hrd-dashboard-screen");
    if (!dashScreen || dashScreen.classList.contains("hidden")) return;

    let banner = document.getElementById("hrd-screenshot-alert-banner");
    if (!banner) {
        banner = document.createElement("div");
        banner.id = "hrd-screenshot-alert-banner";
        banner.style.cssText = [
            "position:fixed",
            "top:16px",
            "right:16px",
            "max-width:380px",
            "background:#fef2f2",
            "border:1px solid #ef4444",
            "border-left:5px solid #dc2626",
            "color:#7f1d1d",
            "padding:12px 14px",
            "border-radius:10px",
            "box-shadow:0 10px 25px rgba(0,0,0,0.15)",
            "z-index:10001",
            "font-size:12px"
        ].join(";");
        document.body.appendChild(banner);
    }

    const nama = record.actualCandidateName || record.targetName || "Kandidat";
    banner.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
            <div>
                <div style="font-weight:700; font-size:13px; color:#b91c1c; margin-bottom:3px;">
                    ⚠️ Notifikasi Percobaan Screenshot
                </div>
                <div><strong>${nama}</strong> (${record.code} • ${record.position})</div>
                <div style="margin-top:3px; color:#450a0a;">${reason} • Ke-${count} (${timeText})</div>
                <div style="margin-top:4px; font-size:11px; color:#991b1b;">Tes tetap dilanjutkan & tercatat di Test Log.</div>
            </div>
            <button type="button" onclick="this.parentElement.parentElement.remove()" style="background:none; border:none; font-size:18px; line-height:1; cursor:pointer; color:#7f1d1d;">&times;</button>
        </div>
    `;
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

    const handleFullscreenExit = () => {
        const fsElem = document.fullscreenElement || document.webkitFullscreenElement;
        if (wasFullscreenActive && !fsElem && isTestActive && !isDisqualified) {
            addTestLog("Pelanggaran: Keluar dari mode Layar Penuh");
            triggerDisqualification("Keluar dari mode Layar Penuh (Fullscreen)!");
        }
    };
    document.addEventListener("fullscreenchange", handleFullscreenExit);
    document.addEventListener("webkitfullscreenchange", handleFullscreenExit);

    document.addEventListener("contextmenu", e => {
        if (isTestActive) {
            e.preventDefault();
            addTestLog("Percobaan klik kanan diblokir");
        }
    });

    document.addEventListener("keydown", e => {
        if (!isTestActive || isDisqualified) return;

        const isPrintScreen = e.key === "PrintScreen" || e.code === "PrintScreen";
        const isWinSnip = (e.metaKey || e.key === "Meta") && e.shiftKey && ["s", "S"].includes(e.key);
        const isMacShot = e.metaKey && e.shiftKey && ["3", "4", "5"].includes(e.key);

        if (isPrintScreen || isWinSnip || isMacShot) {
            e.preventDefault();
            recordScreenshotAttempt(`Tombol/kombinasi tangkap layar (${e.key || "PrintScreen"})`);
            return;
        }

        if (e.ctrlKey || e.altKey || e.metaKey || e.key === "F12") {
            e.preventDefault();
            addTestLog(`Shortcut/tombol diblokir (${e.key})`);
        }
    });

    document.addEventListener("keyup", e => {
        if (!isTestActive || isDisqualified) return;
        if (e.key === "PrintScreen" || e.code === "PrintScreen") {
            recordScreenshotAttempt("Tombol PrintScreen dilepas");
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
        selectionStatus: "Tidak Lolos",
        resultSummary: "DISKUALIFIKASI",
        discDetail: "GAGAL",
        kostickDetail: "GAGAL",
        cfitScore: "-",
        logicScore: "-",
        mathScore: "-",
        iqScore: 0,
        iqClass: "Tidak Lolos",
        notes: `Gagal (${timeNow}): ${reason}`
    });
    await recordAccessLog(candidateName, activeTestCodeObj?.code || "-", `Diskualifikasi: ${reason}`);

    document.getElementById("test-screen").classList.add("hidden");
    document.getElementById("proctor-box").classList.add("hidden");
    document.getElementById("disqualified-screen").classList.remove("hidden");

    document.getElementById("disqualify-reason").innerText = reason;
    document.getElementById("dq-code").innerText = activeTestCodeObj ? activeTestCodeObj.code : "-";
    document.getElementById("dq-name").innerText = candidateName;
    document.getElementById("dq-time").innerText = timeNow;
}

// ==========================================
// 12. ALUR UJIAN & PENILAIAN KANDIDAT
// ==========================================
document.getElementById("btn-start-test").addEventListener("click", async () => {
    if (!activeTestCodeObj) {
        alert("Kode akses belum diverifikasi!");
        return;
    }

    if (isCodeExpired(activeTestCodeObj)) {
        alert(`Kode tes ${activeTestCodeObj.code} sudah expired pada ${formatExpiredLabel(activeTestCodeObj.expiresAt)}. Silakan hubungi HRD.`);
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
    wasFullscreenActive = false;
    addTestLog("Mulai mengerjakan psikotes");

    const rootEl = document.documentElement;
    const reqFS = rootEl.requestFullscreen || rootEl.webkitRequestFullscreen || rootEl.msRequestFullscreen;
    if (reqFS) {
        try {
            await reqFS.call(rootEl);
            wasFullscreenActive = true;
        } catch (err) {
            wasFullscreenActive = false;
            addTestLog("Catatan: Fullscreen tidak didukung/ditolak browser (iOS/Safari), tes dilanjutkan");
        }
    } else {
        addTestLog("Catatan: Browser tidak mendukung Fullscreen API, tes dilanjutkan");
    }

    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("test-screen").classList.remove("hidden");
    document.getElementById("proctor-box").classList.remove("hidden");

    setTimeout(() => captureCandidateSnapshot("Mulai Tes"), 700);

    await updateCodeStatusInDB("ongoing", {
        selectionStatus: "Sedang Dikerjakan",
        resultSummary: "Sedang Dikerjakan...",
        notes: `Dimulai pada ${new Date().toLocaleString("id-ID")}${wasFullscreenActive ? "" : " (Non-Fullscreen)"}`
    });
    await recordAccessLog(candidateName, activeTestCodeObj.code, `Mulai tes (${activeTestCodeObj.position})`);

    isTestActive = true;
    activateAntiCheat();
    startCameraMonitoring();
    loadSection(0);
});

function loadSection(secIdx) {
    if (secIdx > 0) {
        finalizeCurrentSubtestHistory();
    }

    currentSectionIdx = secIdx;
    currentQuestionIdx = 0;
    sectionStartTime = new Date();
    const section = testSections[secIdx];

    const btnNextEl = document.getElementById("btn-next");
    if (section.id === "pauli") {
        pauliHasStarted = false;
        stopPauliColTimer();
        clearInterval(timerInterval);
        document.getElementById("section-badge").innerText = section.badge;
        document.getElementById("section-title").innerText = section.title;
        if (btnNextEl) btnNextEl.classList.add("hidden");
        renderPauliInstructionScreen();
        return;
    }
    if (btnNextEl) btnNextEl.classList.remove("hidden");
    if (section.id === "logic") captureCandidateSnapshot("Tes Logika");
    if (section.id === "kostick") captureCandidateSnapshot("Tes Kostick");
    if (section.id === "disc") captureCandidateSnapshot("Tes DISC");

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
    if (section && section.id === "pauli") {
        renderPauliSection();
        return;
    }
    const qObj = section.questions[currentQuestionIdx];
    const container = document.getElementById("question-container");

    const progress = (currentQuestionIdx / section.questions.length) * 100;
    document.getElementById("progress-fill").style.width = `${progress}%`;

    const tagMatch = qObj.q.match(/^\[([^\]]+)\]\s*(.*)$/);
    const subLabel = tagMatch ? tagMatch[1] : section.title;
    const cleanQuestion = tagMatch ? tagMatch[2] : qObj.q;
    let html = `
        <div class="question-sublabel">${subLabel}</div>
        <hr class="question-divider">
        <div class="question-text">${currentQuestionIdx + 1}. ${cleanQuestion}</div>
    `;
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
    const curSec = testSections[currentSectionIdx];
    if (curSec && curSec.id === "pauli") {
        finalizePauliResult();
        clearInterval(timerInterval);
        nextSectionOrFinish();
        return;
    }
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
    const curSec = testSections[currentSectionIdx];
    if (curSec && curSec.id === "pauli") {
        finalizePauliResult();
    }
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

    const estimatedIQ = 75 + (cfitScore * 5) + (logicScore * 3) + (mathScore * 2);
    const iqClass = getIQClassification(estimatedIQ);
    const selectionObj = evaluateSelectionByIQ(estimatedIQ, false);

    const cfitSec = testSections.find(s => s.id === "cfit");
    const logicSec = testSections.find(s => s.id === "logic");
    const mathSec = testSections.find(s => s.id === "math");
    const cfitText = `${cfitScore}/${cfitSec ? cfitSec.questions.length : 4}`;
    const logicText = `${logicScore}/${logicSec ? logicSec.questions.length : 4}`;
    const mathText = `${mathScore}/${mathSec ? mathSec.questions.length : 4}`;
    const codeStr = activeTestCodeObj ? activeTestCodeObj.code : "-";

    const pRes = pauliFinalResult || finalizePauliResult();

    const summaryForHRD = `IQ: ${estimatedIQ} | Pauli: ${pRes.scorePct}% | Kostick: ${dominantKostick} | DISC: ${dominantDisc}`;
    await updateCodeStatusInDB("completed", {
        selectionStatus: selectionObj.label,
        resultSummary: summaryForHRD,
        discDetail: dominantDisc,
        discScores: discScores,
        kostickDetail: dominantKostick,
        kostickScores: kostickScores,
        cfitScore: cfitText,
        logicScore: logicText,
        mathScore: mathText,
        pauliResult: pRes,
        iqScore: estimatedIQ,
        iqClass: iqClass,
        notes: `Selesai pada ${new Date().toLocaleString("id-ID")}`
    });
    await recordAccessLog(candidateName, codeStr, `Selesai tes (IQ: ${estimatedIQ}, Pauli: ${pRes.scorePct}%)`);

    document.getElementById("res-name").innerText = candidateName;
    document.getElementById("res-code").innerText = codeStr;
    document.getElementById("res-iq").innerText = estimatedIQ;
    document.getElementById("res-iq-class").innerText = iqClass;
    document.getElementById("res-disc").innerText = dominantDisc;
    document.getElementById("res-disc-desc").innerText = discDescriptions[dominantDisc];
    document.getElementById("res-kostick").innerText = dominantKostick;
    document.getElementById("res-kostick-desc").innerText = kostickDescriptions[dominantKostick];
    document.getElementById("res-logic-math").innerText = `Log ${logicText} • Mat ${mathText}`;

    // Isi ringkasan khusus Tes Pauli di bawah 4 kartu utama kandidat
    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };
    setTxt("res-pauli-answered", pRes.totalAnswered);
    setTxt("res-pauli-time", pRes.elapsedText);
    setTxt("res-pauli-correct", pRes.correct);
    setTxt("res-pauli-wrong", pRes.wrong);
    setTxt("res-pauli-unanswered", pRes.unanswered);
    setTxt("res-pauli-percent", `${pRes.scorePct}%`);
    const predEl = document.getElementById("res-pauli-predicate");
    if (predEl) {
        predEl.innerText = pRes.predicate;
        predEl.style.color = pRes.predicateColor;
    }
}

// ==========================================
// 13. POP-UP LIGHTBOX FOTO KANDIDAT (DASHBOARD HRD)
// ==========================================
let currentModalPhotos = [];
let currentModalPhotoIdx = 0;
let currentModalCandidateLabel = "";

async function openPhotoModal(code, photoIdx = 0) {
    const codes = await getTestCodes();
    const record = codes.find(c => c.code === code);
    if (!record || !record.captures || record.captures.length === 0) return;

    currentModalPhotos = record.captures;
    currentModalPhotoIdx = photoIdx;
    const candidateDisplay = record.actualCandidateName || record.targetName;
    currentModalCandidateLabel = `${candidateDisplay} (${record.code} • ${record.position})`;

    updatePhotoModalView();
    document.getElementById("photo-modal").classList.remove("hidden");
}

function updatePhotoModalView() {
    const item = currentModalPhotos[currentModalPhotoIdx];
    if (!item) return;

    document.getElementById("modal-photo-img").src = item.img;
    document.getElementById("modal-photo-title").innerText = currentModalCandidateLabel;
    document.getElementById("modal-photo-meta").innerText = `Tahap: ${item.label} • Pukul ${item.time}`;
    document.getElementById("modal-photo-counter").innerText = `${currentModalPhotoIdx + 1} / ${currentModalPhotos.length}`;

    document.getElementById("btn-prev-photo").disabled = currentModalPhotoIdx === 0;
    document.getElementById("btn-next-photo").disabled = currentModalPhotoIdx === currentModalPhotos.length - 1;
}

function navigatePhotoModal(step) {
    const nextIdx = currentModalPhotoIdx + step;
    if (nextIdx >= 0 && nextIdx < currentModalPhotos.length) {
        currentModalPhotoIdx = nextIdx;
        updatePhotoModalView();
    }
}

function closePhotoModal() {
    document.getElementById("photo-modal").classList.add("hidden");
}

document.addEventListener("keydown", (e) => {
    const modal = document.getElementById("photo-modal");
    if (modal && !modal.classList.contains("hidden")) {
        if (e.key === "Escape") closePhotoModal();
        if (e.key === "ArrowLeft") navigatePhotoModal(-1);
        if (e.key === "ArrowRight") navigatePhotoModal(1);
    }
});

// ==========================================
// 14. GESER (DRAG) KOTAK KAMERA PENGAWAS
// ==========================================
(function initDraggableProctorBox() {
    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    function getBox() {
        return document.getElementById("proctor-box");
    }

    function startDrag(clientX, clientY) {
        const box = getBox();
        if (!box) return;
        const rect = box.getBoundingClientRect();
        isDragging = true;
        offsetX = clientX - rect.left;
        offsetY = clientY - rect.top;

        box.style.setProperty("left", `${rect.left}px`, "important");
        box.style.setProperty("top", `${rect.top}px`, "important");
        box.style.setProperty("right", "auto", "important");
        box.style.setProperty("bottom", "auto", "important");
        box.classList.add("dragging");
    }

    function moveDrag(clientX, clientY) {
        if (!isDragging) return;
        const box = getBox();
        if (!box) return;

        const maxX = Math.max(8, window.innerWidth - box.offsetWidth - 8);
        const maxY = Math.max(8, window.innerHeight - box.offsetHeight - 8);

        const nextLeft = Math.max(8, Math.min(clientX - offsetX, maxX));
        const nextTop = Math.max(8, Math.min(clientY - offsetY, maxY));

        box.style.setProperty("left", `${nextLeft}px`, "important");
        box.style.setProperty("top", `${nextTop}px`, "important");
    }

    function endDrag() {
        if (!isDragging) return;
        isDragging = false;
        const box = getBox();
        if (box) box.classList.remove("dragging");
    }

    document.addEventListener("mousedown", (e) => {
        const box = getBox();
        if (box && e.button === 0 && (e.target === box || box.contains(e.target))) {
            e.preventDefault();
            startDrag(e.clientX, e.clientY);
        }
    });

    document.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        e.preventDefault();
        moveDrag(e.clientX, e.clientY);
    });

    document.addEventListener("mouseup", endDrag);

    document.addEventListener("touchstart", (e) => {
        const box = getBox();
        if (box && e.touches.length === 1 && (e.target === box || box.contains(e.target))) {
            startDrag(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    document.addEventListener("touchmove", (e) => {
        if (!isDragging || e.touches.length !== 1) return;
        e.preventDefault();
        moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });

    document.addEventListener("touchend", endDrag);
})();

