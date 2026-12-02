// ==========================================================================
// AUTOMATIC CLOUD REALTIME SYNC CONFIGURATION (JSONBIN.IO)
// ==========================================================================
const JSONBIN_BIN_ID = "6a71ccdaf5f4af5e29e9719a";
const JSONBIN_API_KEY = "$2a$10$3DoQDWPQyuqg9En5fBJDL.lYNc0sjtCJdPtFDqBH7KYRJHsk3PKha";
const JSONBIN_URL = `https://api.jsonbin.io/v3/b/${JSONBIN_BIN_ID}`;

function getDynamicCurrentMonthTag() {
    const now = new Date();
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthAbbr = monthNames[now.getMonth()];
    const yearTwoDigits = String(now.getFullYear()).slice(-2);
    return `${monthAbbr}-${yearTwoDigits}`;
}

const CURRENT_RUNNING_MONTH = getDynamicCurrentMonthTag();

let currentSystemBudgetThreshold = 13000;
let globalActiveSearchQuery = "";
let selectedActiveMonth = CURRENT_RUNNING_MONTH;
let adminActiveLogsMonth = CURRENT_RUNNING_MONTH;
let isAdminAuthenticated = false;

let customAdminPasswordToken = "Asdf*963.*963.";

let mealCounterConfig = {
    enabled: false,
    donorId: "DNR0001",
    month: CURRENT_RUNNING_MONTH
};

let emergencyAlertConfig = {
    enabled: false,
    message: "Urgent ration support needed for Madarsa kitchen this week."
};

let activeReceiptContext = { donorId: null, profile: null };
let sessionStartTimestamp = Date.now();

let registryVisibility = {
    showPhone: true,
    showTotal: true,
    showStatus: true
};

let adminInactivityTimer = null;
const ADMIN_AUTO_LOCK_TIMEOUT_MS = 12 * 60 * 1000;
const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

let systemGlobalBankState = {
    name: "HDFC BANK",
    account: "50100378702405",
    ifsc: "HDFC0001998"
};

let internalMessageInboxLedger = [
    { id: 1, type: "Message", sender: "Brother Bilal", content: "Assalamu Alaikum, I have completed the transaction for DNR0016. Please verify.", status: "Unread", note: "", date: "2026-07-18" }
];

let savedLetterheadArchive = [];

let systemMonthSequence = [
    "May-25", "Jun-25", "Jul-25", "Aug-25", "Sep-25", "Oct-25", "Nov-25", "Dec-25",
    "Jan-26", "Feb-26", "Mar-26", "Apr-26", "May-26", "Jun-26", "Jul-26", "Aug-26", "Sep-26", "Oct-26", "Nov-26", "Dec-26"
];

const adminFutureMonths = [];
const monthLabelsArray = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

for(let year = 26; year <= 28; year++) {
    monthLabelsArray.forEach(m => {
        let labelStr = `${m}-${year}`;
        if(!systemMonthSequence.includes(labelStr)) {
            adminFutureMonths.push(labelStr);
        }
    });
}

let dynamicMasterLedger = [];

let masterDonorsProfiles = [
    {"id": "DNR0001", "name": "HUMA BANU", "phone": "971502352026", "total": 0, "status": "Active Donor"},
    {"id": "DNR0002", "name": "MAHVEEN", "phone": "971501585691", "total": 0, "status": "Active Donor"},
    {"id": "DNR0003", "name": "MAIMOONA BANU", "phone": "971503403092", "total": 0, "status": "Rarely donor"},
    {"id": "DNR0004", "name": "SHIFA BEGUM", "phone": "9949457457", "total": 0, "status": "Active Donor"},
    {"id": "DNR0005", "name": "IFATH FATIMA", "phone": "97167467965", "total": 0, "status": "Active Donor"},
    {"id": "DNR0006", "name": "Huma didi friend", "phone": "—", "total": 0, "status": "Not Active since 4-6 months"},
    {"id": "DNR0007", "name": "Sharjeel bhaiyya wife", "phone": "—", "total": 0, "status": "Not Active since 4-6 months"},
    {"id": "DNR0008", "name": "SHAGUFTA SHIREEN", "phone": "6304625832", "total": 0, "status": "Not Active since 4-6 months"},
    {"id": "DNR0009", "name": "YOUNUS QUADRI", "phone": "8686180801", "total": 0, "status": "Not Active since 4-6 months"},
    {"id": "DNR0010", "name": "MALEKA", "phone": "9052297643", "total": 0, "status": "Active Donor"},
    {"id": "DNR0011", "name": "Abdul Raheem", "phone": "—", "total": 0, "status": "Not Active since 4-6 months"},
    {"id": "DNR0012", "name": "SYEDA SALEHA", "phone": "9550758307", "total": 0, "status": "Active Donor"},
    {"id": "DNR0013", "name": "Akber", "phone": "8074913361", "total": 0, "status": "Active Donor"},
    {"id": "DNR0014", "name": "Quadri", "phone": "971503152473", "total": 0, "status": "Not Active since 4-6 months"},
    {"id": "DNR0015", "name": "Ghazala banu", "phone": "—", "total": 0, "status": "Not Active since 4-6 months"},
    {"id": "DNR0016", "name": "Humera", "phone": "6300578876", "total": 0, "status": "Active Donor"},
    {"id": "DNR0017", "name": "unknown -muqeet", "phone": "—", "total": 0, "status": "Active Donor"}
];

let dynamicHadithPool = [
    { arabic: "أَنَا وَكَافِلُ الْيَتِيمِ فِي الْجَنَّةِ هَكَذَا", english: "I and the one who looks after an orphan will be in Paradise like this (joining forefinger and middle finger).", ref: "Sahih al-Bukhari, Hadith 6005" },
    { arabic: "مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ", english: "Charity does not decrease wealth.", ref: "Sahih Muslim, Hadith 2588" },
    { arabic: "إِنَّ الصَّدَقَةَ لَتُطْفِئُ غَضَبَ الرَّبِّ وَتَدْفَعُ مِيتَةَ السُّوءِ", english: "Charity extinguishes the anger of the Lord and wards off an evil death.", ref: "Jami` at-Tirmidhi, Hadith 664" },
    { arabic: "الْخَلْقُ كُلُّهُمْ عِيَالُ اللَّهِ، فَأَحَبُّ الْخَلْقِ إِلَى اللَّهِ مَنْ أَحْسَنَ إِلَى عِيَالِهِ", english: "The most beloved people to Allah are those who are most beneficial to His creation.", ref: "Sunan al-Mu'jam al-Awsat" },
    { arabic: "اتَّقُوا النَّارَ وَلَوْ بِشِقَّ تَمْرَةٍ", english: "Guard yourself against the Hellfire even by giving half a date in charity.", ref: "Sahih al-Bukhari, Hadith 1417" }
];

let activeHadithIndex = 0;
let hadithAutoRotateTimer = null;

// ==========================================================================
// 🌙 ISLAMIC HOLIDAYS ARRAY (DEFAULT 2027 + MANUAL CUSTOM ADDITIONS ENGINE)
// ==========================================================================
let defaultIndianIslamicHolidays = [
    { id: "HOL-01", name: "Isra & Mi'raj", hijri: "27 Rajab 1448 AH", greg: "Jan 06, 2027", custom: false },
    { id: "HOL-02", name: "Shab-e-Barat (Lailat al-Bara'at)", hijri: "15 Sha'ban 1448 AH", greg: "Jan 23, 2027", custom: false },
    { id: "HOL-03", name: "Ramadan Fasting Begins", hijri: "1 Ramadan 1448 AH", greg: "Feb 08, 2027", custom: false },
    { id: "HOL-04", name: "Laylat al-Qadr (Night of Power)", hijri: "27 Ramadan 1448 AH", greg: "Mar 06, 2027", custom: false },
    { id: "HOL-05", name: "Eid-ul-Fitr (Ramadan Eid)", hijri: "1 Shawwal 1448 AH", greg: "Mar 10, 2027", custom: false },
    { id: "HOL-06", name: "Day of Arafah (Hajj)", hijri: "9 Dhul-Hijjah 1448 AH", greg: "May 16, 2027", custom: false },
    { id: "HOL-07", name: "Eid-ul-Adha (Bakrid)", hijri: "10 Dhul-Hijjah 1448 AH", greg: "May 17, 2027", custom: false },
    { id: "HOL-08", name: "Islamic New Year (1449 AH)", hijri: "1 Muharram 1449 AH", greg: "Jun 06, 2027", custom: false },
    { id: "HOL-09", name: "Day of Ashura", hijri: "10 Muharram 1449 AH", greg: "Jun 15, 2027", custom: false },
    { id: "HOL-10", name: "Milad-un-Nabi (Prophet's Birthday)", hijri: "12 Rabi' al-Awwal 1449 AH", greg: "Aug 15, 2027", custom: false }
];

let customIslamicHolidays = [];

// ==========================================================================
// 🕌 DAILY NAMAZ (PRAYER) TIMINGS STATE (HYDERABAD IST STANDARDS)
// ==========================================================================
let systemNamazTimingsState = {
    fajr: "05:15 AM",
    sunrise: "06:28 AM",
    dhuhr: "12:28 PM",
    asr: "04:42 PM",
    maghrib: "06:25 PM",
    isha: "07:45 PM",
    jumuah: "01:15 PM"
};

// ==========================================================================
// 🌙 RAMADAN 30-DAY TIMETABLE ENGINE (1448 AH / 2027)
// ==========================================================================
let defaultRamadanCalendar = [];
(function generateDefaultRamadan30Days() {
    const baseStartDate = new Date(2027, 1, 8); // Feb 8, 2027
    const seharStartMin = 5 * 60 + 20; // 05:20 AM
    const iftarStartMin = 18 * 60 + 22; // 06:22 PM

    for(let i = 1; i <= 30; i++) {
        const curDate = new Date(baseStartDate);
        curDate.setDate(baseStartDate.getDate() + (i - 1));

        // Gradual seasonal minute shift
        const curSeharTotalMin = seharStartMin - Math.floor((i - 1) * 0.7);
        const curIftarTotalMin = iftarStartMin + Math.floor((i - 1) * 0.5);

        const sH = String(Math.floor(curSeharTotalMin / 60)).padStart(2, '0');
        const sM = String(curSeharTotalMin % 60).padStart(2, '0');
        const iH = String(Math.floor(curIftarTotalMin / 60) - 12).padStart(2, '0');
        const iM = String(curIftarTotalMin % 60).padStart(2, '0');

        const dateStr = curDate.toLocaleDateString('en-IN', { month: 'short', day: '2-digit', year: 'numeric' });
        const dayName = curDate.toLocaleDateString('en-IN', { weekday: 'short' });

        let ashraPhase = "1st Ashra (Rehmat)";
        if(i > 20) ashraPhase = "3rd Ashra (Nijat)";
        else if(i > 10) ashraPhase = "2nd Ashra (Maghfirat)";

        defaultRamadanCalendar.push({
            roza: i,
            date: dateStr,
            day: dayName,
            sehar: `${sH}:${sM} AM`,
            iftar: `0${iH}:${iM} PM`,
            phase: ashraPhase
        });
    }
})();

let dynamicRamadanCalendar = [...defaultRamadanCalendar];

// 🎵 WEB AUDIO SYNTHESIZER
function playDashboardWelcomeTone() {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const ctx = new AudioContext();

        const notes = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, ctx.currentTime + (idx * 0.12));

            gain.gain.setValueAtTime(0, ctx.currentTime + (idx * 0.12));
            gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + (idx * 0.12) + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + (idx * 0.12) + 1.2);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(ctx.currentTime + (idx * 0.12));
            osc.stop(ctx.currentTime + (idx * 0.12) + 1.3);
        });
    } catch(e) {
        console.log("Welcome tone audio triggered.");
    }
}

function getCurrentISTTimestamp() {
    const options = { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false };
    const parts = new Intl.DateTimeFormat('en-CA', options).formatToParts(new Date());
    let year, month, day, hour, minute;
    for (let part of parts) {
        if (part.type === 'year') year = part.value;
        if (part.type === 'month') month = part.value;
        if (part.type === 'day') day = part.value;
        if (part.type === 'hour') hour = part.value;
        if (part.type === 'minute') minute = part.value;
    }
    return `${year}-${month}-${day} ${hour}:${minute} IST`;
}

window.addEventListener('DOMContentLoaded', async () => {
    initLiveBannerClock();
    initSessionUsageTimer();
    initIslamicCalendar();
    loadPersistentDatabaseState();
    renderIslamicHolidaysGrid();
    renderNamazPrayerGrid();
    renderRamadanTimetable();
    initDailyHadith();
    startHadithAutoRotation();
    check24HourSessionPersistence();
    await loadInitialJsonDataEngine();

    const currentTag = getDynamicCurrentMonthTag();
    if (!systemMonthSequence.includes(currentTag)) {
        systemMonthSequence.push(currentTag);
    }

    buildInterfaceControls();
    recalculateLifetimeDonationTotals();
    calculateMasterMetrics();
    renderDonorAttendanceLoyaltyMatrix();
    syncBankingUIRenderElements();
    setupInactivityListeners();

    updateCurrentMonthGoalProgressBar();
    switchSystemMonth(selectedActiveMonth);
    window.dispatchEvent(new Event("giving-ledger-ready"));
});

function transitionToDashboard() {
    playDashboardWelcomeTone();
    document.getElementById('greetingPage').classList.remove('active');
    document.getElementById('dashboardPage').classList.add('active');
    switchSystemMonth(selectedActiveMonth);
}

// 💬 FLOATING CHAT WIDGET
function toggleFloatingChatWidget() {
    const chatWidget = document.getElementById('floatingChatWidget');
    if (chatWidget) {
        chatWidget.classList.toggle('visible');
    }
}

function dispatchFloatingPublicMessage() {
    const senderInput = document.getElementById('floatingMsgSender');
    const textInput = document.getElementById('floatingMsgText');
    
    const sender = (senderInput && senderInput.value.trim()) ? senderInput.value.trim() : "Anonymous Contributor";
    const content = textInput ? textInput.value.trim() : "";
    
    if(!content) { alert("Please type your message before sending."); return; }

    const dateStr = getCurrentISTTimestamp().split(' ')[0];

    internalMessageInboxLedger.unshift({
        id: internalMessageInboxLedger.length + 1,
        type: "Message",
        sender: sender,
        content: content,
        status: "Unread",
        note: "",
        date: dateStr
    });

    const waText = encodeURIComponent(`💬 *NEW DIRECT CHAT MESSAGE*\n\n*Sender:* ${sender}\n*Message:* ${content}\n*Date:* ${dateStr}\n\n_Giving with Love Community Desk_`);
    window.open(`https://api.whatsapp.com/send?phone=918074913361&text=${waText}`, '_blank');

    alert("🎉 Transmission complete! Your message has been sent directly to the Admin Inbox and WhatsApp.");
    if(senderInput) senderInput.value = "";
    if(textInput) textInput.value = "";
    toggleFloatingChatWidget();
    renderAdminMessageInboxTable();
}

function normalizeLedgerItem(item) {
    if(!item.mode) item.mode = "UPI";
    if(!item.date) item.date = getCurrentISTTimestamp();
    else if(!item.date.includes("IST")) item.date += " IST";
    if(!item.purpose) item.purpose = "Sadaqah";
    return item;
}

// 🌐 CLOUD DATA ENGINE — LOADS REALTIME LIVE DATA FROM JSONBIN
async function loadInitialJsonDataEngine() {
    try {
        const res = await fetch(`${JSONBIN_URL}/latest`, {
            method: 'GET',
            headers: {
                'X-Master-Key': JSONBIN_API_KEY
            }
        });
        if(res.ok) {
            const data = await res.json();
            if (Array.isArray(data.record)) {
                dynamicMasterLedger = data.record.map(normalizeLedgerItem);
                localStorage.setItem('dynamicMasterLedger', JSON.stringify(dynamicMasterLedger));
                return;
            }
        }
    } catch(e) {
        console.warn("Falling back to local storage cache:", e);
    }

    if (localStorage.getItem('dynamicMasterLedger')) {
        dynamicMasterLedger = JSON.parse(localStorage.getItem('dynamicMasterLedger')).map(normalizeLedgerItem);
    }
}

// 💾 CLOUD DATA SAVER
async function saveLedgerStateToStorage() {
    localStorage.setItem('dynamicMasterLedger', JSON.stringify(dynamicMasterLedger));
    updateExportTextAreaBox();

    try {
        const res = await fetch(JSONBIN_URL, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'X-Master-Key': JSONBIN_API_KEY
            },
            body: JSON.stringify(dynamicMasterLedger)
        });
        if(res.ok) {
            console.log("🟢 Realtime Cloud Sync Successful!");
        }
    } catch(e) {
        console.error("🔴 Cloud Sync Error:", e);
    }
}

// ==========================================================================
// 🌙 ISLAMIC HOLIDAYS DRAWER (DEFAULT + MANUAL CUSTOM ENTRIES)
// ==========================================================================
function renderIslamicHolidaysGrid() {
    const grid = document.getElementById('islamicHolidaysGrid');
    if(!grid) return;
    grid.innerHTML = "";

    const combinedHolidays = [...defaultIndianIslamicHolidays, ...customIslamicHolidays];

    combinedHolidays.forEach(h => {
        const deleteBtn = (isAdminAuthenticated && h.custom) 
            ? `<button class="btn-mini-delete" style="font-size:9px; margin-top:5px;" onclick="deleteCustomIslamicHoliday('${h.id}')">✖ Delete</button>` 
            : '';
        const customBadge = h.custom ? `<span style="background:#0284c7; color:#fff; font-size:9px; padding:1px 5px; border-radius:4px; margin-left:4px;">Custom</span>` : '';

        grid.innerHTML += `<div class="holiday-item">
            <span class="holiday-name">${h.name} ${customBadge}</span>
            <span class="holiday-hijri">🌙 ${h.hijri}</span>
            <span class="holiday-greg">📅 ${h.greg} (India)</span>
            ${deleteBtn}
        </div>`;
    });
}

function commitNewCustomIslamicHoliday() {
    const nameInput = document.getElementById('admHolidayNameInput');
    const hijriInput = document.getElementById('admHolidayHijriInput');
    const gregInput = document.getElementById('admHolidayGregInput');

    const name = nameInput ? nameInput.value.trim() : "";
    const hijri = hijriInput ? hijriInput.value.trim() : "";
    const greg = gregInput ? gregInput.value.trim() : "";

    if(!name || !hijri || !greg) {
        alert("Please complete all Holiday fields (Name, Hijri date, and Gregorian date).");
        return;
    }

    const newHoliday = {
        id: "CUST-HOL-" + Date.now(),
        name,
        hijri,
        greg,
        custom: true
    };

    customIslamicHolidays.push(newHoliday);
    localStorage.setItem('customIslamicHolidays', JSON.stringify(customIslamicHolidays));
    
    nameInput.value = "";
    hijriInput.value = "";
    gregInput.value = "";

    renderIslamicHolidaysGrid();
    alert("🎉 Islamic Holiday successfully added to the public board!");
}

function deleteCustomIslamicHoliday(id) {
    if(confirm("Delete this custom holiday entry?")) {
        customIslamicHolidays = customIslamicHolidays.filter(h => h.id !== id);
        localStorage.setItem('customIslamicHolidays', JSON.stringify(customIslamicHolidays));
        renderIslamicHolidaysGrid();
    }
}

// ==========================================================================
// 🕌 DAILY 5-TIMES NAMAZ TIMETABLE RENDER & ADMIN ACTIONS
// ==========================================================================
function renderNamazPrayerGrid() {
    const grid = document.getElementById('namazPrayerGrid');
    if(!grid) return;

    const prayers = [
        { key: 'fajr', name: 'Fajr', time: systemNamazTimingsState.fajr, icon: '🌅', note: 'Sehar Ends' },
        { key: 'sunrise', name: 'Sunrise', time: systemNamazTimingsState.sunrise, icon: '☀️', note: 'Ishraq End' },
        { key: 'dhuhr', name: 'Dhuhr', time: systemNamazTimingsState.dhuhr, icon: '🕛', note: 'Zohar' },
        { key: 'asr', name: 'Asr', time: systemNamazTimingsState.asr, icon: '🌤️', note: 'Late Noon' },
        { key: 'maghrib', name: 'Maghrib', time: systemNamazTimingsState.maghrib, icon: '🌇', note: 'Iftar Time' },
        { key: 'isha', name: 'Isha', time: systemNamazTimingsState.isha, icon: '🌙', note: 'Taraweeh' },
        { key: 'jumuah', name: 'Jumu\'ah', time: systemNamazTimingsState.jumuah, icon: '🕌', note: 'Friday Khutbah' }
    ];

    grid.innerHTML = "";
    prayers.forEach(p => {
        grid.innerHTML += `
            <div style="background:rgba(0,0,0,0.35); border:1px solid var(--card-border); padding:12px; border-radius:8px; text-align:center;">
                <div style="font-size:18px;">${p.icon}</div>
                <div style="font-size:13px; font-weight:bold; color:var(--emerald-light); margin-top:2px;">${p.name}</div>
                <div style="font-size:15px; font-weight:800; color:#fff; margin:4px 0;">${p.time}</div>
                <div style="font-size:10px; color:#94a3b8;">${p.note}</div>
            </div>
        `;
    });

    const nextPill = document.getElementById('topBannerNextPrayerPill');
    if(nextPill) {
        nextPill.innerText = `🕌 Asr: ${systemNamazTimingsState.asr} | Maghrib: ${systemNamazTimingsState.maghrib}`;
    }
}

function saveAdminNamazTimings() {
    const f = document.getElementById('admNamazFajr').value.trim();
    const sr = document.getElementById('admNamazSunrise').value.trim();
    const dh = document.getElementById('admNamazDhuhr').value.trim();
    const as = document.getElementById('admNamazAsr').value.trim();
    const mg = document.getElementById('admNamazMaghrib').value.trim();
    const is = document.getElementById('admNamazIsha').value.trim();
    const jm = document.getElementById('admNamazJumuah').value.trim();

    if(f) systemNamazTimingsState.fajr = f;
    if(sr) systemNamazTimingsState.sunrise = sr;
    if(dh) systemNamazTimingsState.dhuhr = dh;
    if(as) systemNamazTimingsState.asr = as;
    if(mg) systemNamazTimingsState.maghrib = mg;
    if(is) systemNamazTimingsState.isha = is;
    if(jm) systemNamazTimingsState.jumuah = jm;

    localStorage.setItem('systemNamazTimingsState', JSON.stringify(systemNamazTimingsState));
    renderNamazPrayerGrid();
    alert("🕌 Namaz & Prayer Timings updated successfully!");
}

// ==========================================================================
// 🌙 RAMADAN 30-DAY TIMETABLE ENGINE & PDF EXPORT
// ==========================================================================
function renderRamadanTimetable() {
    const tbody = document.getElementById('ramadanTimetableBody');
    if(!tbody) return;
    tbody.innerHTML = "";

    dynamicRamadanCalendar.forEach(item => {
        tbody.innerHTML += `
            <tr>
                <td><b>Roza ${item.roza}</b></td>
                <td>${item.date}</td>
                <td>${item.day}</td>
                <td style="color:#38bdf8; font-weight:bold;">${item.sehar}</td>
                <td style="color:#fbbf24; font-weight:bold;">${item.iftar}</td>
                <td><span class="badge-status status-active" style="font-size:10px;">${item.phase}</span></td>
            </tr>
        `;
    });

    const daySelect = document.getElementById('admRamadanDaySelect');
    if(daySelect && daySelect.children.length === 0) {
        dynamicRamadanCalendar.forEach(r => {
            daySelect.innerHTML += `<option value="${r.roza}">Roza ${r.roza} (${r.date})</option>`;
        });
        syncAdminRamadanEditInputs(1);
    }
}

function syncAdminRamadanEditInputs(rozaNum) {
    const item = dynamicRamadanCalendar.find(r => r.roza == rozaNum);
    if(item) {
        if(document.getElementById('admRamadanEditDate')) document.getElementById('admRamadanEditDate').value = item.date;
        if(document.getElementById('admRamadanEditSehar')) document.getElementById('admRamadanEditSehar').value = item.sehar;
        if(document.getElementById('admRamadanEditIftar')) document.getElementById('admRamadanEditIftar').value = item.iftar;
    }
}

function saveAdminRamadanSingleDay() {
    const rozaNum = document.getElementById('admRamadanDaySelect').value;
    const item = dynamicRamadanCalendar.find(r => r.roza == rozaNum);

    if(item) {
        const d = document.getElementById('admRamadanEditDate').value.trim();
        const s = document.getElementById('admRamadanEditSehar').value.trim();
        const i = document.getElementById('admRamadanEditIftar').value.trim();

        if(d) item.date = d;
        if(s) item.sehar = s;
        if(i) item.iftar = i;

        localStorage.setItem('dynamicRamadanCalendar', JSON.stringify(dynamicRamadanCalendar));
        renderRamadanTimetable();
        alert(`🌙 Ramadan Timings for Roza ${rozaNum} saved successfully!`);
    }
}

function downloadRamadanPDFTimetable() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

    doc.setFont("Helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Giving with Love — Official Ramadan 30-Day Timetable", 14, 15);

    doc.setFontSize(9);
    doc.setFont("Helvetica", "normal");
    doc.text("Hyderabad, Telangana (IST) • 1448 AH / 2027 • Sehar Ending & Iftari Timings", 14, 21);

    const rows = dynamicRamadanCalendar.map(r => [
        `Roza ${r.roza}`,
        r.date,
        r.day,
        r.sehar,
        r.iftar,
        r.phase
    ]);

    doc.autoTable({
        startY: 25,
        head: [['Roza', 'Date', 'Day', 'Sehar Ends', 'Iftar Time', 'Phase']],
        body: rows,
        theme: 'grid',
        headStyles: { fillColor: [6, 78, 59] },
        styles: { fontSize: 8 }
    });

    doc.save(`GivingWithLove_Ramadan_Timetable_30Days.pdf`);
}

// 📲 1-CLICK CROSS-DEVICE DATA SYNC & TRANSFER FUNCTIONS
function sendLedgerToWhatsApp() {
    const payload = JSON.stringify(dynamicMasterLedger);
    const text = encodeURIComponent(`*GIVING WITH LOVE — REALTIME LEDGER BACKUP DATA*\n\nPaste this data into the desktop dashboard sync area:\n\n${payload}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
}

function sendLedgerToEmail() {
    const payload = JSON.stringify(dynamicMasterLedger, null, 2);
    const subject = encodeURIComponent("Giving with Love Realtime Data Sync Payload");
    const body = encodeURIComponent(`Assalamu Alaikum,\n\nHere is the latest ledger data payload for device transfer:\n\n${payload}`);
    window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
}

function copyRawJsonToClipboard() {
    const payload = JSON.stringify(dynamicMasterLedger, null, 2);
    navigator.clipboard.writeText(payload);
    const area = document.getElementById('admRawJsonArea');
    if(area) area.value = payload;
    alert("📋 Data copied to clipboard! Open the desktop dashboard and click 'Paste/Import Sync' to complete transfer.");
}

function openQuickImportModal() {
    document.getElementById('quickImportModal').classList.add('visible');
}

function closeQuickImportModal() {
    document.getElementById('quickImportModal').classList.remove('visible');
}

function executeQuickImportData() {
    const raw = document.getElementById('quickPasteArea').value.trim() || (document.getElementById('admRawJsonArea') ? document.getElementById('admRawJsonArea').value.trim() : "");
    if(!raw) return;
    try {
        const parsed = JSON.parse(raw);
        if(Array.isArray(parsed)) {
            dynamicMasterLedger = parsed.map(normalizeLedgerItem);
            saveLedgerStateToStorage();
            recalculateLifetimeDonationTotals();
            calculateMasterMetrics();
            renderDonorAttendanceLoyaltyMatrix();
            updateCurrentMonthGoalProgressBar();
            switchSystemMonth(selectedActiveMonth);
            closeQuickImportModal();
            alert("🎉 Realtime data synchronized successfully across your devices!");
        }
    } catch(e) {
        alert("Invalid data format. Please check your pasted JSON payload.");
    }
}

// 🍲 MEAL COUNTER ADMIN CONTROL FUNCTIONS
function toggleMealCounterPublicVisibility() {
    const check = document.getElementById('mealCounterPublicToggle');
    mealCounterConfig.enabled = check ? check.checked : false;
    localStorage.setItem('mealCounterConfig', JSON.stringify(mealCounterConfig));
    applyMealCounterPublicVisibility();
}

function updateMealSponsorshipConfig() {
    const donorSel = document.getElementById('mealSponsorDonorSelect');
    const monthSel = document.getElementById('mealSponsorMonthSelect');
    if(donorSel) mealCounterConfig.donorId = donorSel.value;
    if(monthSel) mealCounterConfig.month = monthSel.value;
    localStorage.setItem('mealCounterConfig', JSON.stringify(mealCounterConfig));
    switchSystemMonth(selectedActiveMonth);
}

function applyMealCounterPublicVisibility() {
    const card = document.getElementById('publicMealCounterCard');
    if(card) {
        card.style.display = mealCounterConfig.enabled ? "block" : "none";
    }
}

function triggerSponsorCertFromCard() {
    openSponsorCertificateModal(mealCounterConfig.donorId, mealCounterConfig.month);
}

// 🤲 PUBLIC DUA REQUEST DESK ENGINE
function openPublicDuaModal() {
    document.getElementById('publicDuaModal').classList.add('visible');
}

function closePublicDuaModal() {
    document.getElementById('publicDuaModal').classList.remove('visible');
}

function dispatchPublicDuaRequest() {
    const sender = document.getElementById('duaSenderInput').value.trim() || "Anonymous Contributor";
    const narrative = document.getElementById('duaNarrativeInput').value.trim();
    if(!narrative) { alert("Please type your Du'a request narrative."); return; }

    const dateStr = getCurrentISTTimestamp().split(' ')[0];

    internalMessageInboxLedger.unshift({
        id: internalMessageInboxLedger.length + 1,
        type: "🤲 Du'a Request",
        sender: sender,
        content: narrative,
        status: "Unread",
        note: "",
        date: dateStr
    });

    const waText = encodeURIComponent(`🤲 *NEW PUBLIC DU'A REQUEST*\n\n*Sender:* ${sender}\n*Request:* ${narrative}\n*Date:* ${dateStr}\n\n_Giving with Love Community Desk_`);
    window.open(`https://api.whatsapp.com/send?phone=918074913361&text=${waText}`, '_blank');

    const mailSubject = encodeURIComponent(`New Public Du'a Request from ${sender}`);
    const mailBody = encodeURIComponent(`Assalamu Alaikum,\n\nA new public Du'a request has been submitted on the website portal:\n\nSender: ${sender}\nDate: ${dateStr}\n\nDu'a Narrative:\n${narrative}\n\nWarm regards,\nGiving with Love Automated Desk`);
    window.open(`mailto:helpingwithlove.team@gmail.com?subject=${mailSubject}&body=${mailBody}`, '_blank');

    alert("🎉 JazakAllah Khair! Your Du'a request has been submitted to the Admin Inbox, WhatsApp, and Email desk.");
    document.getElementById('duaSenderInput').value = "";
    document.getElementById('duaNarrativeInput').value = "";
    closePublicDuaModal();
    renderAdminMessageInboxTable();
}

function updateMealCounterWidget(monthlySum) {
    const totalMealsFunded = Math.floor(monthlySum / 100);
    const targetMeals = 150;
    const pct = Math.min(100, Math.round((totalMealsFunded / targetMeals) * 100));

    const headEl = document.getElementById('mealCounterHeading');
    const fillEl = document.getElementById('mealProgressBarFill');
    if(headEl) headEl.innerText = `${totalMealsFunded} / ${targetMeals} Meals Funded for ${mealCounterConfig.month}`;
    if(fillEl) fillEl.style.width = pct + "%";
}

function toggleEmergencyAlertBanner() {
    const check = document.getElementById('emergencyToggleCheck');
    emergencyAlertConfig.enabled = check ? check.checked : false;
    applyEmergencyBannerState();
}

function saveEmergencyAlertMessage() {
    const input = document.getElementById('emergencyMessageInput');
    if(input && input.value.trim() !== "") {
        emergencyAlertConfig.message = input.value.trim();
        localStorage.setItem('emergencyAlertConfig', JSON.stringify(emergencyAlertConfig));
        applyEmergencyBannerState();
        alert("Emergency alert banner text saved and synced.");
    }
}

function applyEmergencyBannerState() {
    const banner = document.getElementById('emergencyAlertBanner');
    const textEl = document.getElementById('emergencyAlertText');
    if(banner && textEl) {
        textEl.innerText = emergencyAlertConfig.message;
        banner.style.display = emergencyAlertConfig.enabled ? "flex" : "none";
    }
}

function renderDonorAttendanceLoyaltyMatrix() {
    const headerRow = document.getElementById('attendanceHeaderRow');
    const tbody = document.getElementById('attendanceTableBody');
    if(!headerRow || !tbody) return;

    const displayMonths = systemMonthSequence.slice(-6);

    let headHtml = `<th>Donor ID</th>`;
    displayMonths.forEach(m => headHtml += `<th style="text-align:center;">${m}</th>`);
    headerRow.innerHTML = headHtml;

    tbody.innerHTML = "";
    masterDonorsProfiles.forEach(donor => {
        let donorLabel = isAdminAuthenticated ? `<b>${donor.id} (${donor.name})</b>` : `<b>${donor.id}</b>`;
        let rowHtml = `<tr><td>${donorLabel}</td>`;

        displayMonths.forEach(m => {
            const hasPaid = dynamicMasterLedger.some(r => r.id === donor.id && r.month === m);
            if (hasPaid) {
                rowHtml += `<td style="text-align:center;"><span style="background:#10b981; color:#fff; font-weight:bold; padding:2px 8px; border-radius:10px; font-size:10px;">🟩 Paid</span></td>`;
            } else {
                rowHtml += `<td style="text-align:center;"><span style="background:#ef4444; color:#fff; font-weight:bold; padding:2px 8px; border-radius:10px; font-size:10px;">🟥 Missed</span></td>`;
            }
        });

        rowHtml += `</tr>`;
        tbody.innerHTML += rowHtml;
    });
}

function autoGenerateNextDonorId() {
    let maxNum = 0;
    masterDonorsProfiles.forEach(d => {
        if(d.id.startsWith("DNR")) {
            let numPart = parseInt(d.id.replace("DNR", ""), 10);
            if(!isNaN(numPart) && numPart > maxNum) maxNum = numPart;
        }
    });
    const nextId = "DNR" + String(maxNum + 1).padStart(4, '0');
    document.getElementById('regDonorId').value = nextId;
}

function openSponsorCertificateModal(donorId = null, targetMonth = null) {
    let dId = donorId || mealCounterConfig.donorId || "DNR0001";
    let mStr = targetMonth || mealCounterConfig.month || selectedActiveMonth;

    const profile = masterDonorsProfiles.find(p => p.id === dId) || { id: dId, name: "Sincere Supporter" };
    
    document.getElementById('certDonorDisplay').innerText = isAdminAuthenticated ? `${profile.id} (${profile.name})` : profile.id;
    document.getElementById('certMonthDisplay').innerText = mStr;
    document.getElementById('certDateDisplay').innerText = getCurrentISTTimestamp().split(' ')[0];
    document.getElementById('certIdDisplay').innerText = `GWL-CERT-${profile.id}-${mStr.replace('-', '')}`;

    document.getElementById('sponsorshipCertModal').classList.add('visible');
}

function closeSponsorshipCertModal() {
    document.getElementById('sponsorshipCertModal').classList.remove('visible');
}

function downloadSponsorshipCertPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'landscape' });
    
    const element = document.getElementById('sponsorshipCertPrintCard');
    html2canvas(element, { scale: 2 }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        doc.addImage(imgData, 'PNG', 10, 10, 277, 0);
        doc.save(`Sponsorship_Certificate_${document.getElementById('certIdDisplay').innerText}.pdf`);
    });
}

function saveLetterheadToArchive() {
    const recipient = document.getElementById('lhRecipient').value.trim() || "To Whom It May Concern";
    const subject = document.getElementById('lhSubject').value.trim() || "Official Statement";
    const body = document.getElementById('lhBody').value.trim();

    if(!body) { alert("Please enter letter body content before archiving."); return; }

    savedLetterheadArchive.unshift({
        id: Date.now(),
        date: getCurrentISTTimestamp().split(' ')[0],
        recipient,
        subject,
        body
    });

    localStorage.setItem('savedLetterheadArchive', JSON.stringify(savedLetterheadArchive));
    renderLetterheadArchiveList();
    alert("📁 Letterhead document saved securely to browser archive.");
}

function renderLetterheadArchiveList() {
    const listEl = document.getElementById('letterheadArchiveList');
    if(!listEl) return;
    listEl.innerHTML = "";

    if(savedLetterheadArchive.length === 0) {
        listEl.innerHTML = "<div style='font-size:11px; color:#94a3b8; text-align:center;'>No archived letters saved yet.</div>";
        return;
    }

    savedLetterheadArchive.forEach(item => {
        listEl.innerHTML += `<div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.05); padding:6px 10px; border-radius:4px; font-size:11px;">
            <div>
                <strong style="color:#60a5fa;">${item.subject}</strong> <span style="color:#94a3b8;">(${item.recipient})</span>
            </div>
            <div style="display:flex; gap:6px;">
                <button class="btn-pill" style="font-size:10px; padding:2px 6px;" onclick="loadArchivedLetterhead(${item.id})">Reload</button>
                <button class="btn-mini-delete" style="font-size:9px;" onclick="deleteArchivedLetterhead(${item.id})">✖</button>
            </div>
        </div>`;
    });
}

function loadArchivedLetterhead(id) {
    const item = savedLetterheadArchive.find(x => x.id === id);
    if(item) {
        document.getElementById('lhRecipient').value = item.recipient;
        document.getElementById('lhSubject').value = item.subject;
        document.getElementById('lhBody').value = item.body;
        alert("Archived letter loaded into studio editor!");
    }
}

function deleteArchivedLetterhead(id) {
    savedLetterheadArchive = savedLetterheadArchive.filter(x => x.id !== id);
    localStorage.setItem('savedLetterheadArchive', JSON.stringify(savedLetterheadArchive));
    renderLetterheadArchiveList();
}

function runDataIntegrityDiagnostic() {
    const box = document.getElementById('diagnosticResultsBox');
    if(!box) return;
    box.innerHTML = "Scanning database lines for integrity anomalies...";

    let issues = [];

    dynamicMasterLedger.forEach((item, index) => {
        if(!item.id) issues.push(`Row ${index+1}: Missing Donor ID`);
        if(!item.amount || isNaN(item.amount) || item.amount <= 0) issues.push(`Row ${index+1} (${item.id}): Invalid donation amount`);
        if(!item.date) issues.push(`Row ${index+1} (${item.id}): Missing timestamp date`);
        if(!masterDonorsProfiles.some(p => p.id === item.id)) issues.push(`Row ${index+1} (${item.id}): Donor ID not linked in Directory Profiles`);
    });

    if(issues.length === 0) {
        box.innerHTML = `<span style="color:#10b981; font-weight:bold;">🟢 Diagnostic Passed: 100% Data Integrity Verified across ${dynamicMasterLedger.length} ledger entries!</span>`;
    } else {
        box.innerHTML = `<span style="color:#ef4444; font-weight:bold;">⚠️ Diagnostic Alerts (${issues.length} Issues Detected):</span><br>` + issues.map(i => `• ${i}`).join('<br>');
    }
}

function downloadDataJsonFileBackup() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(dynamicMasterLedger, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `donations_backup_${getCurrentISTTimestamp().split(' ')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
}

function updateAdminPasswordToken() {
    const input = document.getElementById('newAdminPassInput');
    if(input && input.value.trim().length >= 6) {
        customAdminPasswordToken = input.value.trim();
        localStorage.setItem('customAdminPasswordToken', customAdminPasswordToken);
        input.value = "";
        alert("🔑 Admin password token updated successfully!");
    } else {
        alert("Password token must be at least 6 characters long.");
    }
}

function generateJazakallahNoteCard() {
    const cardText = `جَزَاكُمُ ٱللَّٰهُ خَيْرًا\n\nOfficial Acknowledgment — Giving with Love\nThank you for your generous contribution supporting 50 orphan children.\n\nReceipt Ref: ${document.getElementById('rcptNo').innerText}\nAmount: ${document.getElementById('rcptAmount').innerText}\n\nMay Allah bless and multiply your wealth with continuous Barakah!`;
    navigator.clipboard.writeText(cardText);
    alert("🖼️ JazakAllah Thank-You Note copied to clipboard!");
}

function toggleReceiptTaxDisclaimer() {
    const check = document.getElementById('rcptTaxCheck');
    const box = document.getElementById('rcptTaxDisclaimerBox');
    if(box) box.style.display = (check && check.checked) ? "block" : "none";
}

function changeReceiptStampStyle(val) {
    const label = document.getElementById('rcptStampLabel');
    if(label) label.innerText = val;
}

function initSessionUsageTimer() {
    setInterval(() => {
        const elapsedSec = Math.floor((Date.now() - sessionStartTimestamp) / 1000);
        const mins = Math.floor(elapsedSec / 60);
        const secs = elapsedSec % 60;
        
        const padM = String(mins).padStart(2, '0');
        const padS = String(secs).padStart(2, '0');
        
        const timerEl = document.getElementById('sessionTimerDisplay');
        if (timerEl) {
            timerEl.innerText = `⏳ Active Session: ${padM}m ${padS}s`;
        }
    }, 1000);
}

function openStarDonorsModal() {
    recalculateLifetimeDonationTotals();
    renderStarDonorsTable();
    document.getElementById('starDonorsModal').classList.add('visible');
}

function closeStarDonorsModal() {
    document.getElementById('starDonorsModal').classList.remove('visible');
}

function renderStarDonorsTable() {
    const tbody = document.getElementById('starDonorsTableBody');
    if(!tbody) return;
    tbody.innerHTML = "";

    const sortedDonors = [...masterDonorsProfiles].sort((a, b) => b.total - a.total);
    const starDonors = sortedDonors.filter(d => d.total >= 1000);

    if(starDonors.length === 0) {
        tbody.innerHTML = "<tr><td colspan='3' style='text-align:center; color:#94a3b8; padding:15px;'>No Star Donors cataloged yet. Contributions will appear here automatically.</td></tr>";
        return;
    }

    starDonors.forEach((donor) => {
        let awardName = "";
        let badgeStyle = "";

        if (donor.total >= 50000) {
            awardName = "🏆 Legend Guardian";
            badgeStyle = "background:linear-gradient(135deg, #f59e0b, #b45309); color:#fff;";
        } else if (donor.total >= 25000) {
            awardName = "🥇 Diamond Patron";
            badgeStyle = "background:linear-gradient(135deg, #38bdf8, #0284c7); color:#fff;";
        } else if (donor.total >= 10000) {
            awardName = "🥈 Platinum Benefactor";
            badgeStyle = "background:linear-gradient(135deg, #cbd5e1, #64748b); color:#0f172a;";
        } else {
            awardName = "🥉 Gold Supporter";
            badgeStyle = "background:linear-gradient(135deg, #fef08a, #ca8a04); color:#451a03;";
        }

        let donorLabel = isAdminAuthenticated ? `<b>${donor.id} (${donor.name})</b>` : `<b>${donor.id}</b>`;

        tbody.innerHTML += `<tr>
            <td><span class="badge-status" style="${badgeStyle} font-weight:bold; padding:4px 8px; border-radius:12px;">${awardName}</span></td>
            <td>${donorLabel}</td>
            <td><b style="color:#10b981;">₹${donor.total.toLocaleString('en-IN')}</b></td>
        </tr>`;
    });
}

function generateAiLetterPreset(type) {
    const subjectInput = document.getElementById('lhSubject');
    const bodyInput = document.getElementById('lhBody');

    if (type === 'acknowledgment') {
        subjectInput.value = "Official Acknowledgment & Expression of Gratitude";
        bodyInput.value = "Assalamu Alaikum Warahmatullahi Wabarakatuh,\n\nWe express our deepest gratitude for your sincere contribution toward 'Giving with Love'. Your support directly sustains the daily meals, shelter, and Islamic education for 50 orphan children in our Madarsa care.\n\nYour contribution has been recorded in our verified open ledger. May Allah (SWT) accept your purification capital, multiply your wealth, and shower continuous Barakah upon your family.";
    } else if (type === 'urgent_support') {
        subjectInput.value = "Urgent Monthly Operational Appeal — Madarsa Care";
        bodyInput.value = "Assalamu Alaikum Warahmatullahi Wabarakatuh,\n\nThis letter is an urgent appeal to support our monthly budget requirement for the care of 50 orphan children under our initiative. Our monthly target threshold covers essential nutrition, medical care, and housing costs.\n\nWe kindly request all respected brothers and sisters to complete their committed Zakat and Sadaqah contributions at the earliest to prevent operational deficits. JazakAllah Khair for your unwavering dedication.";
    } else if (type === 'verification') {
        subjectInput.value = "Certificate of Verification — Donor & Contribution Record";
        bodyInput.value = "To Whom It May Concern,\n\nThis official document certifies that the donor listed herein has actively supported 'Giving with Love' Community Initiative in Hyderabad, India.\n\nAll funds received are allocated 100% toward the welfare, housing, and education of orphaned youth in full compliance with Sharia lines. We confirm that all ledger transactions are open and fully auditable by community members.";
    }
}

function generateAiLetterFromCustomTopic() {
    const topic = document.getElementById('aiTopicInput').value.trim();
    if (!topic) { alert("Please type a topic or keyword first!"); return; }

    const subjectInput = document.getElementById('lhSubject');
    const bodyInput = document.getElementById('lhBody');

    subjectInput.value = `Official Communication regarding ${topic}`;
    bodyInput.value = `Assalamu Alaikum Warahmatullahi Wabarakatuh,\n\nThis official letter is issued by the leadership of 'Giving with Love' regarding: ${topic}.\n\nWe operate with absolute transparency to ensure that every contribution and decision made directly serves the best interests of the 50 orphan children under our Madarsa shelter.\n\nMay Allah (SWT) reward you abundantly for your support.\n\nWarm regards,\nSyed Akber Hussaini (Lead Administrator)`;
}

function initDailyHadith() {
    renderActiveHadithDisplay();
}

function renderActiveHadithDisplay() {
    const current = dynamicHadithPool[activeHadithIndex];
    if(!current) return;
    document.getElementById('hadithArabicText').innerText = current.arabic;
    document.getElementById('hadithEnglishText').innerText = `"${current.english}"`;
    document.getElementById('hadithReferenceText').innerText = `— ${current.ref}`;
}

function startHadithAutoRotation() {
    if(hadithAutoRotateTimer) clearInterval(hadithAutoRotateTimer);
    hadithAutoRotateTimer = setInterval(() => {
        activeHadithIndex = (activeHadithIndex + 1) % dynamicHadithPool.length;
        renderActiveHadithDisplay();
    }, 12000);
}

function triggerHadithPoolShuffle() {
    activeHadithIndex = Math.floor(Math.random() * dynamicHadithPool.length);
    renderActiveHadithDisplay();
}

function switchAdminSubTab(targetTabId, el) {
    document.querySelectorAll('.admin-module-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.admin-nav-tabs .admin-tab-btn').forEach(b => b.classList.remove('active'));
    
    const panel = document.getElementById(`adm-tab-${targetTabId.replace('adm-', '')}`);
    if(panel) panel.classList.add('active');
    if(el) el.classList.add('active');
}

function openLetterheadPreviewModal() {
    const recipient = document.getElementById('lhRecipient').value.trim() || "To Whom It May Concern";
    const subject = document.getElementById('lhSubject').value.trim() || "Official Institutional Communication";
    const body = document.getElementById('lhBody').value.trim() || "This is an official communication statement issued by Giving with Love leadership.";

    const dateStr = new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', year: 'numeric', month: 'long', day: 'numeric' });
    const refNum = `GWL/2026/OFF-${Math.floor(1000 + Math.random() * 9000)}`;

    document.getElementById('lhPreviewRecipient').innerText = recipient;
    document.getElementById('lhPreviewSubject').innerText = subject;
    document.getElementById('lhPreviewBody').innerText = body;
    document.getElementById('lhPreviewDate').innerText = dateStr;
    document.getElementById('lhPreviewRef').innerText = refNum;

    document.getElementById('letterheadPreviewModal').classList.add('visible');
}

function closeLetterheadModal() {
    document.getElementById('letterheadPreviewModal').classList.remove('visible');
}

function downloadLetterheadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    
    const element = document.getElementById('letterheadPrintCard');
    html2canvas(element, { scale: 2 }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        doc.addImage(imgData, 'PNG', 10, 10, 190, 0);
        doc.save(`GivingWithLove_Official_Letter_${document.getElementById('lhPreviewRef').innerText.replace(/\//g, '-')}.pdf`);
    });
}

function check24HourSessionPersistence() {
    const savedExpiry = localStorage.getItem('adminSessionExpiry');
    if (savedExpiry) {
        const expiryTime = parseInt(savedExpiry, 10);
        if (new Date().getTime() < expiryTime) {
            isAdminAuthenticated = true;
            document.getElementById('adminWorkspace').classList.add('active');
            document.getElementById('adminControlBtn').innerText = "🔒 Secure Logout";
            renderAdminMessageInboxTable();
            updateAdminSpecialDashboardFeatures();
            resetAdminInactivityTimer();
        } else {
            localStorage.removeItem('adminSessionExpiry');
        }
    }
}

function toggleRegistryColumnVisibility() {
    registryVisibility.showPhone = document.getElementById('visPhoneCheck').checked;
    registryVisibility.showTotal = document.getElementById('visTotalCheck').checked;
    registryVisibility.showStatus = document.getElementById('visStatusCheck').checked;
    
    localStorage.setItem('registryVisibility', JSON.stringify(registryVisibility));
    renderMasterDonorRegistry();
}

function addQuickAmount(val) {
    const input = document.getElementById('admAmount');
    if(input) {
        let current = parseInt(input.value) || 0;
        input.value = current + val;
    }
}

function filterAuditTable(query) {
    globalActiveSearchQuery = query.toLowerCase();
    const monthlyDataset = dynamicMasterLedger.filter(r => r.month === selectedActiveMonth);
    renderDataTable(monthlyDataset);
}

function toggleOpeningContactForm() {
    const card = document.getElementById('openingContactFormCard');
    if(card) {
        card.style.display = (card.style.display === 'none' || card.style.display === '') ? 'block' : 'none';
    }
}

function dispatchHeroPublicMessage() {
    const sender = document.getElementById('heroMsgSender').value.trim() || "Anonymous Hero Visitor";
    const content = document.getElementById('heroMsgText').value.trim();
    if(!content) { alert("Please type a message before sending."); return; }
    
    internalMessageInboxLedger.unshift({ 
        id: internalMessageInboxLedger.length + 1,
        type: "Message",
        sender, 
        content, 
        status: "Unread",
        note: "",
        date: getCurrentISTTimestamp().split(' ')[0] 
    });
    
    alert("🎉 Transmission complete! Your message has been sent directly to the Admin Inbox.");
    document.getElementById('heroMsgSender').value = ""; 
    document.getElementById('heroMsgText').value = "";
    toggleOpeningContactForm();
    renderAdminMessageInboxTable();
}

function loadPersistentDatabaseState() {
    if (localStorage.getItem('masterDonorsProfiles')) {
        let stored = JSON.parse(localStorage.getItem('masterDonorsProfiles'));
        stored.forEach(sp => {
            let fresh = masterDonorsProfiles.find(mp => mp.id === sp.id);
            if(fresh && fresh.phone !== "—") {
                sp.phone = fresh.phone;
            }
        });
        masterDonorsProfiles = stored;
    } else {
        saveProfilesStateToStorage();
    }
    
    if (localStorage.getItem('systemGlobalBankState')) {
        systemGlobalBankState = JSON.parse(localStorage.getItem('systemGlobalBankState'));
    }
    if (localStorage.getItem('currentSystemBudgetThreshold')) {
        currentSystemBudgetThreshold = parseInt(localStorage.getItem('currentSystemBudgetThreshold'));
        const inputField = document.getElementById('admTargetLimitInput');
        if(inputField) inputField.value = currentSystemBudgetThreshold;
    }
    if (localStorage.getItem('registryVisibility')) {
        registryVisibility = JSON.parse(localStorage.getItem('registryVisibility'));
        document.getElementById('visPhoneCheck').checked = registryVisibility.showPhone;
        document.getElementById('visTotalCheck').checked = registryVisibility.showTotal;
        document.getElementById('visStatusCheck').checked = registryVisibility.showStatus;
    }
    if (localStorage.getItem('customAdminPasswordToken')) {
        customAdminPasswordToken = localStorage.getItem('customAdminPasswordToken');
    }
    if (localStorage.getItem('mealCounterConfig')) {
        mealCounterConfig = JSON.parse(localStorage.getItem('mealCounterConfig'));
        document.getElementById('mealCounterPublicToggle').checked = mealCounterConfig.enabled;
        applyMealCounterPublicVisibility();
    }
    if (localStorage.getItem('emergencyAlertConfig')) {
        emergencyAlertConfig = JSON.parse(localStorage.getItem('emergencyAlertConfig'));
        document.getElementById('emergencyToggleCheck').checked = emergencyAlertConfig.enabled;
        document.getElementById('emergencyMessageInput').value = emergencyAlertConfig.message;
        applyEmergencyBannerState();
    }
    if (localStorage.getItem('savedLetterheadArchive')) {
        savedLetterheadArchive = JSON.parse(localStorage.getItem('savedLetterheadArchive'));
        renderLetterheadArchiveList();
    }
    if (localStorage.getItem('customIslamicHolidays')) {
        customIslamicHolidays = JSON.parse(localStorage.getItem('customIslamicHolidays'));
    }
    if (localStorage.getItem('systemNamazTimingsState')) {
        systemNamazTimingsState = JSON.parse(localStorage.getItem('systemNamazTimingsState'));
    }
    if (localStorage.getItem('dynamicRamadanCalendar')) {
        dynamicRamadanCalendar = JSON.parse(localStorage.getItem('dynamicRamadanCalendar'));
    }
}

function saveProfilesStateToStorage() {
    localStorage.setItem('masterDonorsProfiles', JSON.stringify(masterDonorsProfiles));
}

function recalculateLifetimeDonationTotals() {
    masterDonorsProfiles.forEach(donor => {
        donor.total = dynamicMasterLedger
            .filter(record => record.id === donor.id)
            .reduce((sum, item) => sum + item.amount, 0);
    });
    saveProfilesStateToStorage();
}

function initLiveBannerClock() {
    const runClock = () => {
        const clockEl = document.getElementById('liveClockDisplay');
        if(clockEl) {
            const istTime = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' });
            clockEl.innerText = "⏱️ Live Clock (IST): " + istTime;
        }
    };
    runClock(); setInterval(runClock, 1000);
}

function initIslamicCalendar() {
    const today = new Date();
    const gregStr = today.toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const hijriStr = new Intl.DateTimeFormat('en-FR-u-ca-islamic', { day: 'numeric', month: 'long', year: 'numeric' }).format(today);
    const calEl = document.getElementById('islamicCalendarDisplay');
    if(calEl) calEl.innerText = `📅 ${gregStr}  |  🌙 ${hijriStr} AH (Makkah / Madinah Standard)`;
}

function commitInstitutionalBankOverride() {
    const bankName = document.getElementById('admBankNameInput').value.trim();
    const bankAcc = document.getElementById('admBankAccInput').value.trim();
    const bankIfsc = document.getElementById('admBankIfscInput').value.trim();
    if(!bankName || !bankAcc || !bankIfsc) { alert("Complete all bank parameters."); return; }
    systemGlobalBankState.name = bankName; systemGlobalBankState.account = bankAcc; systemGlobalBankState.ifsc = bankIfsc;
    localStorage.setItem('systemGlobalBankState', JSON.stringify(systemGlobalBankState));
    syncBankingUIRenderElements(); alert("Live banking parameters saved securely.");
}

function commitCustomHadithOverride() {
    const arab = document.getElementById('admHadithArabicInput').value.trim();
    const eng = document.getElementById('admHadithEnglishInput').value.trim();
    const ref = document.getElementById('admHadithRefInput').value.trim();
    if(!arab || !eng || !ref) { alert("Complete all Hadith fields."); return; }
    
    dynamicHadithPool.unshift({ arabic: arab, english: eng, ref: ref });
    activeHadithIndex = 0;
    renderActiveHadithDisplay();
    alert("Active dashboard Hadith updated successfully.");
}

function navigateSubPage(targetTabId, element) {
    document.querySelectorAll('.app-sub-section').forEach(view => view.classList.remove('active'));
    document.querySelectorAll('.navigation-tabs-container .nav-tab-btn').forEach(btn => btn.classList.remove('active'));
    
    const targetPage = document.getElementById(`sub-page-${targetTabId}`);
    if(targetPage) targetPage.classList.add('active');
    if(element) element.classList.add('active');
}

function toggleCustomPurposeInput(val) {
    const wrap = document.getElementById('customPurposeWrap');
    if(wrap) {
        wrap.style.display = (val === 'Others') ? 'block' : 'none';
    }
}

function buildInterfaceControls() {
    const primarySelect = document.getElementById('controlMonthSelect');
    const adminSelect = document.getElementById('admMonth');
    const adminLogsSelect = document.getElementById('admLogsMonthSelect');
    const adminLogDonorSelect = document.getElementById('admDonorIdSelect');
    const adminStatusSelect = document.getElementById('admStatusDonorSelect');
    const mealSponsorDonorSelect = document.getElementById('mealSponsorDonorSelect');
    const mealSponsorMonthSelect = document.getElementById('mealSponsorMonthSelect');
    const adminDonorExportSelect = document.getElementById('admDonorExportSelect');
    const adminQuickRcptDonorSelect = document.getElementById('admQuickRcptDonorSelect');
    const adminQuickRcptMonthSelect = document.getElementById('admQuickRcptMonthSelect');
    
    if(primarySelect) primarySelect.innerHTML = ""; 
    if(adminSelect) adminSelect.innerHTML = ""; 
    if(adminLogsSelect) adminLogsSelect.innerHTML = "";
    if(adminLogDonorSelect) adminLogDonorSelect.innerHTML = ""; 
    if(adminStatusSelect) adminStatusSelect.innerHTML = "";
    if(mealSponsorDonorSelect) mealSponsorDonorSelect.innerHTML = "";
    if(mealSponsorMonthSelect) mealSponsorMonthSelect.innerHTML = "";
    if(adminDonorExportSelect) adminDonorExportSelect.innerHTML = '<option value="ALL">-- ALL DONORS (MASTER DATABASE) --</option>';
    if(adminQuickRcptDonorSelect) adminQuickRcptDonorSelect.innerHTML = "";
    if(adminQuickRcptMonthSelect) adminQuickRcptMonthSelect.innerHTML = "";

    systemMonthSequence.forEach(m => {
        let opt = document.createElement('option'); opt.value = m; opt.innerText = m;
        if(m === selectedActiveMonth) opt.selected = true;
        if(primarySelect) primarySelect.appendChild(opt);

        let optM = document.createElement('option'); optM.value = m; optM.innerText = m;
        if(m === mealCounterConfig.month) optM.selected = true;
        if(mealSponsorMonthSelect) mealSponsorMonthSelect.appendChild(optM);

        let optQ = document.createElement('option'); optQ.value = m; optQ.innerText = m;
        if(m === selectedActiveMonth) optQ.selected = true;
        if(adminQuickRcptMonthSelect) adminQuickRcptMonthSelect.appendChild(optQ);
    });

    const combinedAdminPool = [...systemMonthSequence, ...adminFutureMonths];
    combinedAdminPool.forEach(m => {
        let opt1 = document.createElement('option'); opt1.value = m; opt1.innerText = m;
        if(m === selectedActiveMonth) opt1.selected = true;
        if(adminSelect) adminSelect.appendChild(opt1);

        let opt2 = document.createElement('option'); opt2.value = m; opt2.innerText = m;
        if(m === adminActiveLogsMonth) opt2.selected = true;
        if(adminLogsSelect) adminLogsSelect.appendChild(opt2);
    });

    masterDonorsProfiles.forEach(d => {
        let label = isAdminAuthenticated ? `${d.id} (${d.name})` : `${d.id} - 🔒 Hidden Profile`;
        if(adminLogDonorSelect) adminLogDonorSelect.innerHTML += `<option value="${d.id}">${label}</option>`;
        if(adminStatusSelect) adminStatusSelect.innerHTML += `<option value="${d.id}">${d.id} ${isAdminAuthenticated ? ' - ('+d.name+')' : ''}</option>`;
        if(adminDonorExportSelect) adminDonorExportSelect.innerHTML += `<option value="${d.id}">${d.id} - ${d.name}</option>`;
        if(adminQuickRcptDonorSelect) adminQuickRcptDonorSelect.innerHTML += `<option value="${d.id}">${d.id} - ${d.name}</option>`;

        let optS = document.createElement('option'); optS.value = d.id; optS.innerText = `${d.id} (${d.name})`;
        if(d.id === mealCounterConfig.donorId) optS.selected = true;
        if(mealSponsorDonorSelect) mealSponsorDonorSelect.appendChild(optS);
    });

    // Populate Prayer inputs for admin
    if(document.getElementById('admNamazFajr')) document.getElementById('admNamazFajr').value = systemNamazTimingsState.fajr;
    if(document.getElementById('admNamazSunrise')) document.getElementById('admNamazSunrise').value = systemNamazTimingsState.sunrise;
    if(document.getElementById('admNamazDhuhr')) document.getElementById('admNamazDhuhr').value = systemNamazTimingsState.dhuhr;
    if(document.getElementById('admNamazAsr')) document.getElementById('admNamazAsr').value = systemNamazTimingsState.asr;
    if(document.getElementById('admNamazMaghrib')) document.getElementById('admNamazMaghrib').value = systemNamazTimingsState.maghrib;
    if(document.getElementById('admNamazIsha')) document.getElementById('admNamazIsha').value = systemNamazTimingsState.isha;
    if(document.getElementById('admNamazJumuah')) document.getElementById('admNamazJumuah').value = systemNamazTimingsState.jumuah;

    updateExportTextAreaBox();
}

function dispatchPublicMessageToInbox() {
    const sender = document.getElementById('msgSenderHandle').value.trim() || "Anonymous Contributor";
    const content = document.getElementById('msgNarrativeText').value.trim();
    if(!content) { alert("Message narrative empty."); return; }
    internalMessageInboxLedger.unshift({ id: internalMessageInboxLedger.length + 1, type: "Message", sender, content, status: "Unread", note: "", date: getCurrentISTTimestamp().split(' ')[0] });
    alert("🎉 Transmission complete. Message dispatched to Admin inbox.");
    document.getElementById('msgSenderHandle').value = ""; document.getElementById('msgNarrativeText').value = "";
    renderAdminMessageInboxTable();
}

function renderAdminMessageInboxTable() {
    const tbody = document.getElementById('adminMessageInboxTableBody'); tbody.innerHTML = "";
    if(!isAdminAuthenticated) { tbody.innerHTML = "<tr><td colspan='4'>🔒 Unlocked Session Required</td></tr>"; return; }
    
    if(internalMessageInboxLedger.length === 0) {
        tbody.innerHTML = "<tr><td colspan='4' style='text-align:center; color:#94a3b8;'>No active messages or Du'a requests.</td></tr>";
        return;
    }

    internalMessageInboxLedger.forEach(msg => {
        let typeBadge = msg.type === "🤲 Du'a Request" ? "background:#f59e0b; color:#fff;" : "background:#3b82f6; color:#fff;";
        
        tbody.innerHTML += `<tr>
            <td>
                <span class="badge-status" style="${typeBadge} font-size:10px; font-weight:bold;">${msg.type || 'Message'}</span><br>
                <b>${msg.sender}</b><br><small style="color:#64748b; font-size:10px;">${msg.date}</small>
            </td>
            <td><div style="white-space:normal; max-width:240px; word-break:break-all;">${msg.content}</div></td>
            <td>
                <input type="text" value="${msg.note || ''}" placeholder="Type resolution note..." style="font-size:10px; padding:3px 6px;" onchange="saveAdminInboxNote(${msg.id}, this.value)">
            </td>
            <td>
                <button class="btn-core" style="padding:3px 6px; font-size:0.7rem;" onclick="markMessageRead(${msg.id})">Read</button>
                <button class="btn-mini-delete" onclick="purgeMessage(${msg.id})">Del</button>
            </td>
        </tr>`;
    });
}

function saveAdminInboxNote(id, noteText) {
    let m = internalMessageInboxLedger.find(x => x.id === id);
    if(m) { m.note = noteText; alert("Admin note saved!"); }
}

function markMessageRead(id) { let m = internalMessageInboxLedger.find(x => x.id === id); if(m) m.status = "Read"; renderAdminMessageInboxTable(); }
function purgeMessage(id) { internalMessageInboxLedger = internalMessageInboxLedger.filter(x => x.id !== id); renderAdminMessageInboxTable(); }

function adjustAdminTargetLimit() {
    const val = parseInt(document.getElementById('admTargetLimitInput').value);
    if(!isNaN(val) && val > 0) { 
        currentSystemBudgetThreshold = val; 
        localStorage.setItem('currentSystemBudgetThreshold', currentSystemBudgetThreshold);
        updateCurrentMonthGoalProgressBar();
        switchSystemMonth(selectedActiveMonth); 
        alert("Target requirement adjusted successfully."); 
    }
}

function commitNewDonorProfileRegistration() {
    const id = document.getElementById('regDonorId').value.trim().toUpperCase();
    const name = document.getElementById('regDonorName').value.trim();
    const phone = document.getElementById('regDonorPhone').value.trim();
    const status = document.getElementById('regDonorStatus').value;
    if(!id || !name || !phone) { alert("Complete all data points."); return; }
    masterDonorsProfiles.push({ id, name, phone, total: 0, status });
    document.getElementById('regDonorId').value = ""; document.getElementById('regDonorName').value = ""; document.getElementById('regDonorPhone').value = "";
    saveProfilesStateToStorage();
    buildInterfaceControls(); 
    switchSystemMonth(selectedActiveMonth); 
    renderDonorAttendanceLoyaltyMatrix();
    updateAdminSpecialDashboardFeatures();
    alert("Profile cataloged permanently.");
}

function commitAdminEntry() {
    const id = document.getElementById('admDonorIdSelect').value;
    const val = parseInt(document.getElementById('admAmount').value);
    const m = document.getElementById('admMonth').value;
    const mode = document.getElementById('admPaymentModeSelect') ? document.getElementById('admPaymentModeSelect').value : "UPI";
    
    let purpose = document.getElementById('admPurposeSelect') ? document.getElementById('admPurposeSelect').value : "Sadaqah";
    if(purpose === "Others") {
        const customP = document.getElementById('admCustomPurposeInput').value.trim();
        purpose = customP ? customP : "Custom Contribution";
    }

    const date = getCurrentISTTimestamp();

    if(!id || isNaN(val) || val <= 0) { alert("Provide valid input values."); return; }
    
    dynamicMasterLedger.push({ id, amount: val, month: m, mode: mode, date: date, purpose: purpose });
    
    if(!systemMonthSequence.includes(m)) {
        systemMonthSequence.push(m);
    }
    
    saveLedgerStateToStorage();
    recalculateLifetimeDonationTotals();
    buildInterfaceControls(); 
    calculateMasterMetrics(); 
    renderDonorAttendanceLoyaltyMatrix();
    updateCurrentMonthGoalProgressBar();
    updateAdminSpecialDashboardFeatures();
    switchSystemMonth(m);
    switchAdminLogsMonth(m);
    document.getElementById('admAmount').value = ""; 
    if(document.getElementById('admCustomPurposeInput')) document.getElementById('admCustomPurposeInput').value = "";
    alert(`🎉 Entry logged for ${m} at ${date}! Data synced automatically to cloud.`);
}

function updateTransactionPaymentMode(masterIndex, newMode) {
    if(dynamicMasterLedger[masterIndex]) {
        dynamicMasterLedger[masterIndex].mode = newMode;
        saveLedgerStateToStorage();
        switchAdminLogsMonth(adminActiveLogsMonth);
        updateCurrentMonthGoalProgressBar();
        switchSystemMonth(selectedActiveMonth);
    }
}

function updateTransactionPurpose(masterIndex, newPurpose) {
    if(dynamicMasterLedger[masterIndex]) {
        if(newPurpose === "Others") {
            let userPrompt = prompt("Specify custom purpose / reason for donation:", dynamicMasterLedger[masterIndex].purpose || "");
            if(userPrompt && userPrompt.trim() !== "") {
                dynamicMasterLedger[masterIndex].purpose = userPrompt.trim();
            }
        } else {
            dynamicMasterLedger[masterIndex].purpose = newPurpose;
        }
        saveLedgerStateToStorage();
        switchAdminLogsMonth(adminActiveLogsMonth);
        updateCurrentMonthGoalProgressBar();
        switchSystemMonth(selectedActiveMonth);
    }
}

function switchAdminLogsMonth(m) {
    adminActiveLogsMonth = m;
    const logsDataset = dynamicMasterLedger.filter(r => r.month === m);
    renderAdminEditLogsTable(logsDataset);
}

function commitAdminStatusUpdate() {
    const id = document.getElementById('admStatusDonorSelect').value;
    const name = document.getElementById('admStatusName').value.trim();
    const phone = document.getElementById('admStatusPhone').value.trim();
    const status = document.getElementById('admStatusValueSelect').value;
    let p = masterDonorsProfiles.find(x => x.id === id);
    if(p && name && phone) { 
        p.name = name; p.phone = phone; p.status = status; 
        saveProfilesStateToStorage();
        alert("Registry updated successfully."); 
        buildInterfaceControls(); 
        updateAdminSpecialDashboardFeatures();
        switchSystemMonth(selectedActiveMonth); 
    }
}

function updateCurrentMonthGoalProgressBar() {
    const monthlyDataset = dynamicMasterLedger.filter(r => r.month === CURRENT_RUNNING_MONTH);
    const monthlySum = monthlyDataset.reduce((sum, item) => sum + item.amount, 0);

    const pct = Math.min(100, Math.round((monthlySum / currentSystemBudgetThreshold) * 100));
    const fillEl = document.getElementById('goalProgressBarFill');
    const textEl = document.getElementById('goalPercentText');
    if(fillEl) fillEl.style.width = pct + "%";
    if(textEl) textEl.innerText = `${pct}% (₹${monthlySum.toLocaleString('en-IN')} / ₹${currentSystemBudgetThreshold.toLocaleString('en-IN')})`;
}

function switchSystemMonth(m) {
    selectedActiveMonth = m;

    const primarySelect = document.getElementById('controlMonthSelect');
    if(primarySelect && primarySelect.value !== m) {
        primarySelect.value = m;
    }

    const monthlyDataset = dynamicMasterLedger.filter(r => r.month === m);
    const monthlySum = monthlyDataset.reduce((sum, item) => sum + item.amount, 0);
    
    if(document.getElementById('currentMonthTotalDisplay')) document.getElementById('currentMonthTotalDisplay').innerText = "₹" + monthlySum.toLocaleString('en-IN');
    if(document.getElementById('activeDonorCountDisplay')) document.getElementById('activeDonorCountDisplay').innerText = new Set(monthlyDataset.map(item => item.id)).size;
    if(document.getElementById('inactiveDonorCountDisplay')) document.getElementById('inactiveDonorCountDisplay').innerText = masterDonorsProfiles.filter(p => p.status === "Not Active since 4-6 months").length;

    updateMealCounterWidget(monthlySum);

    const alertBox = document.getElementById('budgetAlertBox');
    if (alertBox) {
        if (monthlySum >= currentSystemBudgetThreshold) {
            alertBox.className = "budget-alert-banner budget-met";
            alertBox.innerHTML = `🟢 <strong>Operational Target Achieved for ${m}:</strong> Collected balance of ₹${monthlySum.toLocaleString('en-IN')} matches our target (₹${currentSystemBudgetThreshold.toLocaleString('en-IN')})!`;
        } else {
            alertBox.className = "budget-alert-banner budget-short";
            alertBox.innerHTML = `⚠️ <strong>Operational Deficit Alert for ${m}:</strong> Madarsa expenses require at least ₹${currentSystemBudgetThreshold.toLocaleString('en-IN')} monthly. Collected: ₹${monthlySum.toLocaleString('en-IN')}.`;
        }
    }
    renderDataTable(monthlyDataset); 
    renderMasterDonorRegistry();
    calculateMasterMetrics();
    if(!adminActiveLogsMonth) switchAdminLogsMonth(m);
}

function renderAdminEditLogsTable(dataset) {
    const tbody = document.getElementById('adminEditLogsTableBody'); 
    if(!tbody) return;
    tbody.innerHTML = "";
    if(!isAdminAuthenticated) return;

    if(dataset.length === 0) {
        tbody.innerHTML = "<tr><td colspan='4' style='text-align:center; color:#64748b; font-size:12px; padding:15px;'>No donation records logged for this target month.</td></tr>";
        return;
    }

    dataset.forEach((item, idx) => {
        let mode = item.mode || "UPI";
        let date = item.date || "N/A";
        let purpose = item.purpose || "Sadaqah";
        let masterIndex = dynamicMasterLedger.indexOf(item);
        
        tbody.innerHTML += `<tr>
            <td><b>${item.id}</b><br><small style="color:#64748b; font-size:10px;">📅 ${date}</small></td>
            <td><b>₹${item.amount.toLocaleString('en-IN')}</b></td>
            <td>
                <div style="display:flex; flex-direction:column; gap:4px;">
                    <select class="btn-core" style="padding:2px 4px; font-size:10px; background:#0f172a; color:#fbbf24; border:1px solid #d97706;" onchange="updateTransactionPurpose(${masterIndex}, this.value)">
                        <option value="Sadaqah" ${purpose==='Sadaqah'?'selected':''}>🤲 Sadaqah</option>
                        <option value="For Madarsa" ${purpose==='For Madarsa'?'selected':''}>📚 For Madarsa</option>
                        <option value="Qurbani Sadaqah" ${purpose==='Qurbani Sadaqah'?'selected':''}>🐑 Qurbani Sadaqah</option>
                        <option value="1 Time Meal" ${purpose==='1 Time Meal'?'selected':''}>🍲 1 Time Meal</option>
                        <option value="Zakat" ${purpose==='Zakat'?'selected':''}>🌙 Zakat</option>
                        <option value="Others" ${!['Sadaqah','For Madarsa','Qurbani Sadaqah','1 Time Meal','Zakat'].includes(purpose)?'selected':''}>✏️ ${purpose}</option>
                    </select>
                    <select class="btn-core" style="padding:2px 4px; font-size:10px; background:#0f172a; color:#fff;" onchange="updateTransactionPaymentMode(${masterIndex}, this.value)">
                        <option value="UPI" ${mode==='UPI'?'selected':''}>💳 UPI</option>
                        <option value="BANK" ${mode==='BANK'?'selected':''}>🏦 BANK</option>
                        <option value="CASH" ${mode==='CASH'?'selected':''}>💵 CASH</option>
                    </select>
                </div>
            </td>
            <td>
                <button class="btn-core bg-navy" style="padding:3px 7px; font-size:11px; width:auto;" onclick="openReceiptModal('${item.id}', ${item.amount}, '${item.month}', '${mode}', '${date}', ${idx}, '${purpose.replace(/'/g, "\\'")}')">🧾 Receipt</button>
                <button class="btn-mini-delete" onclick="purgeLedgerRow('${item.id}', ${item.amount}, '${item.month}')">❌ Delete</button>
            </td>
        </tr>`;
    });
}

function purgeLedgerRow(id, amount, month) {
    if(confirm("Confirm entry deletion line item?")) {
        let idx = dynamicMasterLedger.findIndex(x => x.id === id && x.amount === amount && x.month === month);
        if(idx !== -1) {
            dynamicMasterLedger.splice(idx, 1);
            saveLedgerStateToStorage();
            recalculateLifetimeDonationTotals();
            calculateMasterMetrics(); 
            renderDonorAttendanceLoyaltyMatrix();
            switchAdminLogsMonth(adminActiveLogsMonth);
            updateCurrentMonthGoalProgressBar();
            updateAdminSpecialDashboardFeatures();
            switchSystemMonth(selectedActiveMonth); 
            alert("Record deleted from dynamic database.");
        }
    }
}

function renderDataTable(data) {
    const tbody = document.getElementById('dynamicTableBody'); 
    if(!tbody) return;
    tbody.innerHTML = "";
    let filtered = data;
    if(globalActiveSearchQuery) {
        filtered = data.filter(item => item.id.toLowerCase().includes(globalActiveSearchQuery));
    }
    if(filtered.length === 0) { tbody.innerHTML = "<tr><td colspan='5' style='text-align:center;'>No Matching Audit Entries</td></tr>"; return; }
    
    filtered.forEach((item, idx) => {
        let profile = masterDonorsProfiles.find(d => d.id === item.id);
        let status = profile ? profile.status : "Active Donor";
        let badge = status === "Rarely donor" ? "status-rare" : (status.includes("Not Active") ? "status-inactive" : "status-active");
        let mode = item.mode || "UPI";
        let date = item.date || "N/A";
        let purpose = item.purpose || "Sadaqah";

        tbody.innerHTML += `<tr>
            <td><b>${item.id}</b></td>
            <td><span class="badge-status ${badge}">${status}</span></td>
            <td><b>₹${item.amount.toLocaleString('en-IN')}</b></td>
            <td>
                <div style="display:flex; flex-direction:column; gap:2px;">
                    <span class="badge-status" style="background:#fef3c7; color:#b45309; font-weight:bold; width:fit-content;">🎯 ${purpose}</span>
                    <div style="font-size:11px; color:#0369a1; font-weight:bold;">💳 Mode: ${mode}</div>
                    <div style="font-size:10px; color:#64748b;">📅 ${date}</div>
                </div>
            </td>
            <td>
                <button class="btn-core bg-navy" style="padding:3px 8px; font-size:11px;" onclick="openReceiptModal('${item.id}', ${item.amount}, '${item.month}', '${mode}', '${date}', ${idx}, '${purpose.replace(/'/g, "\\'")}')">🧾 Receipt</button>
            </td>
        </tr>`;
    });
}

function renderMasterDonorRegistry() {
    const thead = document.getElementById('masterDonorTableHeader');
    const tbody = document.getElementById('masterDonorTableBody'); 
    if(!thead || !tbody) return;
    
    let headerHtml = `<tr><th>Auditable Donor ID</th>`;
    if(registryVisibility.showPhone) headerHtml += `<th>Associated Mobile</th>`;
    if(registryVisibility.showTotal) headerHtml += `<th>Lifetime Capital</th>`;
    if(registryVisibility.showStatus) headerHtml += `<th>Active Status</th>`;
    headerHtml += `</tr>`;
    thead.innerHTML = headerHtml;

    tbody.innerHTML = "";
    masterDonorsProfiles.forEach(d => {
        let badge = d.status === "Rarely donor" ? "status-rare" : (d.status.includes("Not Active") ? "status-inactive" : "status-active");
        let phone = isAdminAuthenticated ? (d.phone || '—') : "🔒 Hidden Matrix";
        let idText = isAdminAuthenticated ? `<b>${d.id} (${d.name})</b>` : `<b>${d.id}</b>`;
        
        let rowHtml = `<tr><td>${idText}</td>`;
        if(registryVisibility.showPhone) rowHtml += `<td><span style="font-family:monospace; color:var(--emerald-light); font-weight:700;">${phone}</span></td>`;
        if(registryVisibility.showTotal) rowHtml += `<td><b>₹${d.total.toLocaleString('en-IN')}</b></td>`;
        if(registryVisibility.showStatus) rowHtml += `<td><span class="badge-status ${badge}">${d.status}</span></td>`;
        rowHtml += `</tr>`;
        
        tbody.innerHTML += rowHtml;
    });
}

function executeWhatsAppBroadcastReminder() {
    window.open('https://chat.whatsapp.com/FNuEkHfLjZM4nIna0Wv4rT', '_blank');
}

function toggleAdminState() {
    if(isAdminAuthenticated) {
        isAdminAuthenticated = false;
        clearTimeout(adminInactivityTimer);
        localStorage.removeItem('adminSessionExpiry');
        document.getElementById('adminWorkspace').classList.remove('active');
        document.getElementById('adminControlBtn').innerText = "🔑 Admin Access";
        buildInterfaceControls();
        switchSystemMonth(selectedActiveMonth);
        renderAdminMessageInboxTable();
        renderIslamicHolidaysGrid();
        alert("🔒 Signed out successfully. Admin session locked.");
    } else { 
        document.getElementById('authGatewayModal').classList.add('visible'); 
    }
}

function dismissAuthGate() { document.getElementById('authGatewayModal').classList.remove('visible'); }

function validateAuthGateAttempt() {
    const user = document.getElementById('gateUser').value;
    const pass = document.getElementById('gatePass').value;

    if(user === "admin" && pass === customAdminPasswordToken) {
        isAdminAuthenticated = true; dismissAuthGate();
        
        const rememberMe = document.getElementById('rememberSessionCheck').checked;
        if (rememberMe) {
            const expiryTimestamp = new Date().getTime() + TWENTY_FOUR_HOURS_MS;
            localStorage.setItem('adminSessionExpiry', expiryTimestamp.toString());
        } else {
            localStorage.removeItem('adminSessionExpiry');
        }

        const auditTimeEl = document.getElementById('auditSessionTime');
        const auditDevEl = document.getElementById('auditSessionDevice');
        if(auditTimeEl) auditTimeEl.innerText = getCurrentISTTimestamp();
        if(auditDevEl) auditDevEl.innerText = `${navigator.platform} (${navigator.userAgent.slice(0, 20)}...)`;

        document.getElementById('adminWorkspace').classList.add('active');
        document.getElementById('adminControlBtn').innerText = "🔒 Secure Logout";
        buildInterfaceControls(); 
        loadPersistentDatabaseState(); 
        switchSystemMonth(selectedActiveMonth); 
        renderAdminMessageInboxTable();
        updateAdminSpecialDashboardFeatures();
        renderIslamicHolidaysGrid();
        resetAdminInactivityTimer();
    } else { alert("Security failure. Invalid access credentials."); }
}

function setupInactivityListeners() {
    ['mousemove', 'mousedown', 'keypress', 'touchstart', 'scroll'].forEach(evt => {
        window.addEventListener(evt, () => {
            if(isAdminAuthenticated) resetAdminInactivityTimer();
        });
    });
}

function resetAdminInactivityTimer() {
    clearTimeout(adminInactivityTimer);
    adminInactivityTimer = setTimeout(() => {
        if(isAdminAuthenticated) {
            if(!localStorage.getItem('adminSessionExpiry')) {
                isAdminAuthenticated = false;
                document.getElementById('adminWorkspace').classList.remove('active');
                document.getElementById('adminControlBtn').innerText = "🔑 Admin Access";
                buildInterfaceControls();
                switchSystemMonth(selectedActiveMonth);
                renderIslamicHolidaysGrid();
                alert("⏰ Admin session auto-locked due to 12 minutes of inactivity.");
            }
        }
    }, ADMIN_AUTO_LOCK_TIMEOUT_MS);
}

function calculateMasterMetrics() {
    const matrix = document.getElementById('timelineMatrix'); 
    if(!matrix) return;
    matrix.innerHTML = "";
    systemMonthSequence.forEach(m => {
        const sum = dynamicMasterLedger.filter(r => r.month === m).reduce((a,r) => a + r.amount, 0);
        matrix.innerHTML += `<div class="timeline-node ${m === selectedActiveMonth ? 'active' : ''}" onclick="switchSystemMonth('${m}')">${m} <span>₹${sum.toLocaleString('en-IN')}</span></div>`;
    });
}

function syncPhoneInputField(donorId) {
    const p = masterDonorsProfiles.find(d => d.id === donorId);
    if(p) {
        document.getElementById('admStatusName').value = p.name || "";
        document.getElementById('admStatusPhone').value = p.phone || "";
        document.getElementById('admStatusValueSelect').value = p.status || "Active Donor";
    }
}

function syncBankingUIRenderElements() {
    document.getElementById('pubBankName').innerText = systemGlobalBankState.name;
    document.getElementById('pubBankAcc').innerText = systemGlobalBankState.account;
    document.getElementById('pubBankIfsc').innerText = systemGlobalBankState.ifsc;
}

function updateExportTextAreaBox() {
    const targetBox = document.getElementById('admRawJsonArea');
    if(targetBox) { targetBox.value = JSON.stringify(dynamicMasterLedger, null, 2); }
}

function generateRawJsonExport() {
    updateExportTextAreaBox();
    document.getElementById('admRawJsonArea').select();
    navigator.clipboard.writeText(document.getElementById('admRawJsonArea').value);
    alert("📋 Code copied!");
}

function importRawJsonMatrix() {
    const rawInput = document.getElementById('admRawJsonArea').value.trim();
    if(!rawInput) return;
    try {
        const parsed = JSON.parse(rawInput);
        if(Array.isArray(parsed)) {
            dynamicMasterLedger = parsed.map(normalizeLedgerItem);
            saveLedgerStateToStorage();
            recalculateLifetimeDonationTotals();
            buildInterfaceControls();
            calculateMasterMetrics();
            renderDonorAttendanceLoyaltyMatrix();
            switchAdminLogsMonth(adminActiveLogsMonth);
            updateCurrentMonthGoalProgressBar();
            updateAdminSpecialDashboardFeatures();
            switchSystemMonth(selectedActiveMonth);
            alert("Local application cache adjusted and rendered successfully.");
        }
    } catch(e) { alert("Invalid structural JSON text syntax layout."); }
}

function openReceiptModal(donorId, amount, month, mode = "UPI", dateStr = null, index = 0, purpose = "Sadaqah") {
    const profile = masterDonorsProfiles.find(p => p.id === donorId);
    activeReceiptContext = { donorId, profile };
    
    if(!dateStr || dateStr === "N/A") {
        dateStr = getCurrentISTTimestamp();
    } else if(!dateStr.includes("IST")) {
        dateStr += " IST";
    }

    const genTimeStr = getCurrentISTTimestamp();
    const fixedReceiptId = `GWL-${month.toUpperCase().replace('-', '')}-${donorId}`;

    if(document.getElementById('rcptNo')) document.getElementById('rcptNo').innerText = fixedReceiptId;
    if(document.getElementById('rcptMonth')) document.getElementById('rcptMonth').innerText = month;
    if(document.getElementById('rcptAmount')) document.getElementById('rcptAmount').innerText = `₹${amount.toLocaleString('en-IN')}`;
    if(document.getElementById('rcptMode')) document.getElementById('rcptMode').innerText = mode;
    if(document.getElementById('rcptDate')) document.getElementById('rcptDate').innerText = dateStr;
    if(document.getElementById('rcptGenTime')) document.getElementById('rcptGenTime').innerText = genTimeStr;
    if(document.getElementById('rcptPurpose')) document.getElementById('rcptPurpose').innerText = purpose;
    
    const nameToggleBox = document.getElementById('adminReceiptNameToggle');
    const nameCheck = document.getElementById('rcptIncludeNameCheck');
    
    if(isAdminAuthenticated) {
        if(nameToggleBox) nameToggleBox.style.display = "block";
    } else {
        if(nameToggleBox) nameToggleBox.style.display = "none";
        if(nameCheck) nameCheck.checked = false;
    }

    renderReceiptDonorDisplay();
    document.getElementById('receiptPreviewModal').classList.add('visible');
}

function toggleReceiptDonorNameDisplay() {
    renderReceiptDonorDisplay();
}

function renderReceiptDonorDisplay() {
    const rcptDonorEl = document.getElementById('rcptDonor');
    if(!rcptDonorEl || !activeReceiptContext.donorId) return;

    const nameCheck = document.getElementById('rcptIncludeNameCheck');
    const shouldIncludeName = isAdminAuthenticated && nameCheck && nameCheck.checked;

    if (shouldIncludeName && activeReceiptContext.profile && activeReceiptContext.profile.name) {
        rcptDonorEl.innerText = `${activeReceiptContext.donorId} (${activeReceiptContext.profile.name})`;
    } else {
        rcptDonorEl.innerText = activeReceiptContext.donorId;
    }
}

function closeReceiptModal() {
    document.getElementById('receiptPreviewModal').classList.remove('visible');
}

function downloadSingleReceiptPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: [105, 160] });
    
    const element = document.getElementById('receiptPrintCard');
    html2canvas(element, { scale: 2 }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        doc.addImage(imgData, 'PNG', 4, 4, 97, 152);
        doc.save(`Receipt_${document.getElementById('rcptNo').innerText}.pdf`);
    });
}

// ==========================================================================
// 🚀 EXPORT ENGINE (ALL DONORS & SPECIFIC DONOR EXPORTS)
// ==========================================================================
function triggerCustomExcelExport() {
    const targetDonorId = document.getElementById('admDonorExportSelect') ? document.getElementById('admDonorExportSelect').value : "ALL";
    let exportData = dynamicMasterLedger;
    let fileNameSuffix = "All_Donors_Master";

    if (targetDonorId !== "ALL") {
        exportData = dynamicMasterLedger.filter(r => r.id === targetDonorId);
        fileNameSuffix = `Donor_${targetDonorId}`;
    }

    if (exportData.length === 0) {
        alert("No transaction records found for the selected export filter.");
        return;
    }

    const headers = [
        ['Auditable Donor ID', 'Donor Name', 'Contact Phone', 'Engagement Status', 'Value (INR)', 'Donation Purpose', 'Payment Mode', 'Period Month', 'Timestamp (IST)']
    ];

    exportData.forEach(item => {
        const profile = masterDonorsProfiles.find(d => d.id === item.id);
        headers.push([
            item.id,
            profile ? profile.name : "N/A",
            profile ? profile.phone : "—",
            profile ? profile.status : "Active Donor",
            item.amount,
            item.purpose || "Sadaqah",
            item.mode || "UPI",
            item.month,
            item.date || "N/A"
        ]);
    });

    const book = XLSX.utils.book_new();
    const sheet = XLSX.utils.aoa_to_sheet(headers);
    XLSX.utils.book_append_sheet(book, sheet, "GivingWithLove_Ledger");
    XLSX.writeFile(book, `GivingWithLove_${fileNameSuffix}_${getCurrentISTTimestamp().split(' ')[0]}.xlsx`);
}

function triggerCustomPDFExport() {
    const targetDonorId = document.getElementById('admDonorExportSelect') ? document.getElementById('admDonorExportSelect').value : "ALL";
    let exportData = dynamicMasterLedger;
    let titleStr = "Giving with Love — Master Transparency Statement (All Donors)";
    let fileName = `GivingWithLove_Statement_Master_${getCurrentISTTimestamp().split(' ')[0]}.pdf`;

    if (targetDonorId !== "ALL") {
        exportData = dynamicMasterLedger.filter(r => r.id === targetDonorId);
        const p = masterDonorsProfiles.find(d => d.id === targetDonorId);
        titleStr = `Giving with Love — Donor Statement for ${targetDonorId} (${p ? p.name : 'Donor'})`;
        fileName = `GivingWithLove_Statement_${targetDonorId}_${getCurrentISTTimestamp().split(' ')[0]}.pdf`;
    }

    if (exportData.length === 0) {
        alert("No transaction records found for the selected export filter.");
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'landscape' });

    doc.setFont("Helvetica", "bold");
    doc.setFontSize(14);
    doc.text(titleStr, 14, 16);
    
    doc.setFontSize(9);
    doc.setFont("Helvetica", "normal");
    const totalSum = exportData.reduce((acc, curr) => acc + curr.amount, 0);
    doc.text(`Total Records: ${exportData.length} | Cumulative Value: Rs. ${totalSum.toLocaleString('en-IN')} | Generated: ${getCurrentISTTimestamp()}`, 14, 22);

    const tableRows = exportData.map(item => {
        const p = masterDonorsProfiles.find(d => d.id === item.id);
        return [
            item.id,
            p ? p.name : "N/A",
            item.month,
            `Rs. ${item.amount.toLocaleString('en-IN')}`,
            item.purpose || "Sadaqah",
            item.mode || "UPI",
            item.date || "N/A"
        ];
    });

    doc.autoTable({
        startY: 26,
        head: [['Donor ID', 'Donor Name', 'Month', 'Amount', 'Purpose', 'Mode', 'Timestamp (IST)']],
        body: tableRows,
        theme: 'grid',
        headStyles: { fillColor: [4, 47, 46] },
        styles: { fontSize: 8 }
    });

    doc.save(fileName);
}

function triggerPDFDownload() {
    const { jsPDF } = window.jspdf; 
    const doc = new jsPDF();
    doc.setFont("Helvetica", "bold"); 
    doc.text(`Giving with Love Transparency Statement - ${selectedActiveMonth}`, 14, 20);
    const data = dynamicMasterLedger.filter(r => r.month === selectedActiveMonth).map(i => [
        i.id, 
        masterDonorsProfiles.find(d => d.id === i.id)?.status || "Active Donor", 
        `Rs. ${i.amount}`, 
        i.purpose || "Sadaqah", 
        i.mode || "UPI", 
        i.date || "N/A"
    ]);
    doc.autoTable({ 
        startY: 28, 
        head: [['Donor ID', 'Status', 'Value', 'Purpose', 'Mode', 'Date (IST)']], 
        body: data, 
        theme: 'grid', 
        headStyles: { fillColor: [4, 47, 46] } 
    });
    doc.save(`GivingWithLove_Statement_${selectedActiveMonth}.pdf`);
}

function triggerExcelDownload() {
    const headers = [['Auditable Donor ID', 'Engagement Status', 'Value', 'Purpose / Reason', 'Payment Mode', 'Timestamp (IST)']];
    dynamicMasterLedger.filter(r => r.month === selectedActiveMonth).forEach(i => {
        headers.push([
            i.id, 
            masterDonorsProfiles.find(d => d.id === i.id)?.status || "Active Donor", 
            i.amount, 
            i.purpose || "Sadaqah", 
            i.mode || "UPI", 
            i.date || "N/A"
        ]);
    });
    const book = XLSX.utils.book_new(); 
    const sheet = XLSX.utils.aoa_to_sheet(headers);
    XLSX.utils.book_append_sheet(book, sheet, "Audit Ledger Workspace"); 
    XLSX.writeFile(book, `GivingWithLove_Ledger_${selectedActiveMonth}.xlsx`);
}

// ==========================================================================
// 🌟 SPECIAL ADMIN FEATURES: STATS, QUICK RECEIPT & INACTIVE DONORS
// ==========================================================================
function updateAdminSpecialDashboardFeatures() {
    const totalLifetime = dynamicMasterLedger.reduce((sum, r) => sum + r.amount, 0);
    const totalTransactions = dynamicMasterLedger.length;
    const totalDonors = masterDonorsProfiles.length;

    const statLifetime = document.getElementById('admStatLifetimeCapital');
    const statTx = document.getElementById('admStatTotalTransactions');
    const statDonors = document.getElementById('admStatTotalDonors');

    if(statLifetime) statLifetime.innerText = "₹" + totalLifetime.toLocaleString('en-IN');
    if(statTx) statTx.innerText = totalTransactions;
    if(statDonors) statDonors.innerText = totalDonors;

    renderInactiveDonorsOutreachList();
}

function renderInactiveDonorsOutreachList() {
    const container = document.getElementById('admInactiveDonorsList');
    if(!container) return;
    container.innerHTML = "";

    const inactiveList = masterDonorsProfiles.filter(p => p.status === "Not Active since 4-6 months" || p.status === "Rarely donor");

    if (inactiveList.length === 0) {
        container.innerHTML = "<div style='font-size:11px; color:#10b981;'>All registered donors are actively contributing.</div>";
        return;
    }

    inactiveList.forEach(donor => {
        container.innerHTML += `
            <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.04); padding:6px 10px; border-radius:6px; font-size:11px;">
                <div>
                    <strong style="color:#f59e0b;">${donor.id} (${donor.name})</strong>
                    <div style="color:#94a3b8; font-size:10px;">Phone: ${donor.phone || '—'} | Status: ${donor.status}</div>
                </div>
                <button class="btn-pill" style="font-size:10px; padding:3px 8px; background:#25d366; color:#fff;" onclick="dispatchInactiveDonorWhatsApp('${donor.id}', '${donor.phone}', '${donor.name.replace(/'/g, "\\'")}')">
                    📲 WhatsApp Message
                </button>
            </div>
        `;
    });
}

function dispatchInactiveDonorWhatsApp(donorId, phone, name) {
    if(!phone || phone === "—" || phone.length < 7) {
        alert(`No valid contact phone number cataloged for ${donorId} (${name}).`);
        return;
    }
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const message = encodeURIComponent(`Assalamu Alaikum Respected ${name},\n\nWe hope this finds you in the best of health and Iman. We are sharing our transparent monthly update regarding the 50 orphan children in our Madarsa care under 'Giving with Love'.\n\nYour previous support has been immensely valued. If you would like to renew your monthly Sadaqah or Zakat sponsorship for this month, please visit our live transparency ledger or reach out.\n\nJazakAllah Khair,\nSyed Akber Hussaini (Lead Administrator)\nGiving with Love Initiative`);
    window.open(`https://api.whatsapp.com/send?phone=${cleanPhone}&text=${message}`, '_blank');
}

function triggerQuickReceiptLookupFromAdmin() {
    const donorId = document.getElementById('admQuickRcptDonorSelect').value;
    const targetMonth = document.getElementById('admQuickRcptMonthSelect').value;

    const matchedRecord = dynamicMasterLedger.find(r => r.id === donorId && r.month === targetMonth);

    if(!matchedRecord) {
        alert(`No transaction record found for ${donorId} in ${targetMonth}. Please log an entry first.`);
        return;
    }

    openReceiptModal(matchedRecord.id, matchedRecord.amount, matchedRecord.month, matchedRecord.mode, matchedRecord.date, 0, matchedRecord.purpose);
}

function purgeEntireLedgerLogs() { 
    if(confirm("🚨 CRITICAL WARNING: Wipe all custom database entries?")) { 
        dynamicMasterLedger = []; 
        saveLedgerStateToStorage();
        recalculateLifetimeDonationTotals();
        calculateMasterMetrics(); 
        renderDonorAttendanceLoyaltyMatrix();
        switchAdminLogsMonth(adminActiveLogsMonth);
        updateCurrentMonthGoalProgressBar();
        updateAdminSpecialDashboardFeatures();
        switchSystemMonth(selectedActiveMonth); 
    } 
}

function resetProfilesToDefault() { 
    if(confirm("Reset donor profile directory to default phone numbers without losing ledger logs?")) { 
        localStorage.removeItem('masterDonorsProfiles');
        location.reload();
    } 
}

function smoothScrollToCoordinates(yCoord) {
    window.scrollTo({ top: yCoord, behavior: 'smooth' });
}
