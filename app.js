// ==========================================================
// SAAD & ANEEZA - INTERACTIVE LOVE SANCTUARY (PERSONAL DIRECT-TALK EDITION)
// Features:
// 1. Direct personal communication everywhere
// 2. Custom Time Picker for Aneeza: One-Time Locked Daily Alarm
//    ("Ye changeable nahi hai jab tak Saad ko bol kar code se change na karwao")
// 3. Realtime dull & shift overlay ("Ruko meri jaan, main dekh raha hoon...")
// 4. Strict 3 Quotes Quota Limit with a teasing refusal panel afterwards!
// 5. Continuous love emoji rain on all screens + Random photo on quote screen
// 6. 21 May Salgirah mode bypasses questions directly to birthday quote
// 7. Secret Saad Admin: Tap top badge 3 times to view/export her answers
// ==========================================================

const HER_IMAGES = [
  "WhatsApp Image 2026-11-21 at 5.18.36 PM.jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.37 PM (1).jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.37 PM (2).jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.37 PM.jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.38 PM (1).jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.38 PM (2).jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.38 PM.jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.43 PM.jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.44 PM (1).jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.44 PM.jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.45 PM.jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.46 PM.jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.49 PM.jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.50 PM (1).jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.50 PM (2).jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.50 PM.jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.51 PM (1).jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.51 PM.jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.52 PM (1).jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.52 PM (2).jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.52 PM.jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.53 PM (1).jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.53 PM (2).jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.53 PM.jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.54 PM (1).jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.54 PM.jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.55 PM (1).jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.55 PM.jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.56 PM (1).jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.56 PM.jpeg",
  "WhatsApp Image 2026-11-21 at 5.18.57 PM.jpeg"
];

const EMOJI_THEMES = [
  { name: "pure_hearts", emojis: ["💖", "❤️", "💕", "💘", "💗", "💓", "💞", "✨"] },
  { name: "sweet_love", emojis: ["🥰", "🌹", "✨", "💖", "💌", "🌸", "💍", "👸"] }
];

const FRAME_ANIMATIONS = ["anim-heartbeat", "anim-float", "anim-glow"];

// Storage Keys
const STORAGE_USED_QUOTES = "saad_aneeza_used_quotes_v2";
const STORAGE_REPLIES = "saad_aneeza_replies_v2";
const STORAGE_NOTIF_TIME = "saad_aneeza_notif_time"; // e.g. "19:30"
const STORAGE_NOTIF_LOCKED = "saad_aneeza_notif_locked"; // "true"

// State
let allQuotes = [];
let desiresData = null;
let brailleData = null;
let currentDayGame = null;
let currentQuoteStep = 1;
let dailyThreeQuotes = [];
let isBirthdayToday = false;
let currentEmojiSet = ["💖", "❤️", "🥰", "✨", "🌹", "🌸", "💌"];
let brailleAnimFrameId = null;

// DOM Elements
const emojiContainer = document.getElementById("emoji-container");
const saadShiftOverlay = document.getElementById("saad-shift-overlay");
const shiftTitle = document.getElementById("shift-title");
const shiftDesc = document.getElementById("shift-desc");
const shiftStatusText = document.getElementById("shift-status-text");

const openingCard = document.getElementById("opening-card");
const birthdayCard = document.getElementById("birthday-card");
const gameCard = document.getElementById("game-card");
const goodbyeCard = document.getElementById("goodbye-card");
const brailleScreen = document.getElementById("braille-screen");
const brailleCanvas = document.getElementById("braille-canvas");
const brailleQuoteText = document.getElementById("braille-quote-text");
const brailleLogoutBtn = document.getElementById("braille-logout-btn");

const startBtn = document.getElementById("start-btn");
const claimBdayQuoteBtn = document.getElementById("claim-bday-quote-btn");
const logoutBtn = document.getElementById("logout-btn");
const reopenPortalBtn = document.getElementById("reopen-portal-btn");
const nextStageBtn = document.getElementById("next-stage-btn");
const notifBellBtn = document.getElementById("notif-bell-btn");
const notifBtnText = document.getElementById("notif-btn-text");

// Time Picker Modal Elements
const timePickerModal = document.getElementById("time-picker-modal");
const closeTimeModalBtn = document.getElementById("close-time-modal-btn");
const customTimeInput = document.getElementById("custom-time-input");
const saveLockedTimeBtn = document.getElementById("save-locked-time-btn");

const queenPhoto = document.getElementById("queen-photo");
const bdayPhoto = document.getElementById("bday-photo");
const quotePhoto = document.getElementById("quote-photo");
const goodbyePhoto = document.getElementById("goodbye-photo");
const imgSkeleton = document.getElementById("img-skeleton");
const photoFrame = document.getElementById("photo-frame");
const openingBadgeWrapper = document.getElementById("opening-badge-wrapper");

// Stage Elements
const stage1Panel = document.getElementById("stage-1-panel");
const q1Text = document.getElementById("q1-text");
const q1Options = document.getElementById("q1-options");
const reverseQBox = document.getElementById("reverse-q-box");
const revQText = document.getElementById("rev-q-text");
const revOptions = document.getElementById("rev-options");

const verdictPanel = document.getElementById("verdict-panel");
const verdictIcon = document.getElementById("verdict-icon");
const verdictTitle = document.getElementById("verdict-title");
const verdictMsg = document.getElementById("verdict-msg");
const showQuoteBtn = document.getElementById("show-quote-btn");

const stage2Panel = document.getElementById("stage-2-panel");
const s2Prompt = document.getElementById("s2-prompt");
const s2Instruction = document.getElementById("s2-instruction");
const s2Input = document.getElementById("s2-input");
const s2Counter = document.getElementById("s2-counter");
const submitS2Btn = document.getElementById("submit-s2-btn");

const stage3Panel = document.getElementById("stage-3-panel");
const s3Question = document.getElementById("s3-question");
const s3Options = document.getElementById("s3-options");

const quoteDisplayPanel = document.getElementById("quote-display-panel");
const quoteNumberTag = document.getElementById("quote-number-tag");
const bdayBadge = document.getElementById("bday-badge");
const quoteBodyText = document.getElementById("quote-body-text");

// Refusal Panel
const refusalPanel = document.getElementById("refusal-panel");
const refusalCloseBtn = document.getElementById("refusal-close-btn");

// Modal Elements for Saad
const saadModal = document.getElementById("saad-modal");
const closeModalBtn = document.getElementById("close-modal-btn");
const exportRepliesBtn = document.getElementById("export-replies-btn");
const clearRepliesBtn = document.getElementById("clear-replies-btn");
const modalRepliesList = document.getElementById("modal-replies-list");

// Progress indicators
const progStep1 = document.getElementById("prog-step-1");
const progStep2 = document.getElementById("prog-step-2");
const progStep3 = document.getElementById("prog-step-3");
const progLine1 = document.getElementById("prog-line-1");
const progLine2 = document.getElementById("prog-line-2");

function getRandom(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomImageUrl() {
  const file = getRandom(HER_IMAGES);
  return `images/${encodeURIComponent(file)}`;
}

// Convert "19:30" to 12-hour display format e.g. "07:30 PM"
function formatTime12H(time24) {
  if (!time24) return "07:30 PM";
  const [hStr, mStr] = time24.split(":");
  let h = parseInt(hStr, 10);
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12;
  h = h ? h : 12;
  const hDisplay = h < 10 ? "0" + h : h;
  return `${hDisplay}:${mStr} ${ampm}`;
}

// ----------------------------------------------------
// 1. DATA INITIALIZATION & NO-REPEAT LOGIC
// ----------------------------------------------------
async function initAppData() {
  try {
    const [quotesRes, desiresRes, brailleRes] = await Promise.all([
      fetch("love.json"),
      fetch("desires.json"),
      fetch("braille_art.json")
    ]);
    allQuotes = await quotesRes.json();
    desiresData = await desiresRes.json();
    brailleData = await brailleRes.json();
  } catch (err) {
    console.error("Data fetch error fallback", err);
  }

  const now = new Date();
  isBirthdayToday = (now.getMonth() === 4 && now.getDate() === 21);

  const chosenTheme = getRandom(EMOJI_THEMES);
  currentEmojiSet = chosenTheme.emojis;

  selectDailyContent();
  initOpeningScreen();
  startContinuousEmojiRain();

  initNativeNotifications();
}

function getUsedQuoteIds() {
  try {
    const raw = localStorage.getItem(STORAGE_USED_QUOTES);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveUsedQuoteId(id) {
  if (!id) return;
  try {
    const used = getUsedQuoteIds();
    if (!used.includes(id)) {
      used.push(id);
      localStorage.setItem(STORAGE_USED_QUOTES, JSON.stringify(used));
      console.log(`[Quote Saved] ${id} marked as used.`);
    }
  } catch (e) {
    console.error("LocalStorage write error", e);
  }
}

function selectDailyContent() {
  const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));

  if (desiresData && desiresData.daily_games && desiresData.daily_games.length > 0) {
    const gameIdx = dayOfYear % desiresData.daily_games.length;
    currentDayGame = desiresData.daily_games[gameIdx];
  }

  if (allQuotes && allQuotes.length > 0) {
    if (isBirthdayToday) {
      const bdayQuote = allQuotes.find(q => q.quote_id === "birthdayquote") || allQuotes[0];
      dailyThreeQuotes = [bdayQuote];
    } else {
      const usedIds = getUsedQuoteIds();
      let eligible = allQuotes.filter(q => q.quote_id !== "birthdayquote" && !usedIds.includes(q.quote_id));

      if (eligible.length < 3) {
        eligible = allQuotes.filter(q => q.quote_id !== "birthdayquote");
        localStorage.removeItem(STORAGE_USED_QUOTES);
      }

      const seedIdx = (dayOfYear * 3) % eligible.length;
      dailyThreeQuotes = [
        eligible[seedIdx % eligible.length],
        eligible[(seedIdx + 1) % eligible.length],
        eligible[(seedIdx + 2) % eligible.length]
      ];
    }
  }
}

// ----------------------------------------------------
// 2. SAVING HER REPLIES (LOCALSTORAGE + API)
// ----------------------------------------------------
function logHerReply(stageName, questionText, herReplyText, extraDetails = {}) {
  const now = new Date();
  const newEntry = {
    timestamp: now.toLocaleString(),
    date: now.toISOString().split("T")[0],
    stage: stageName,
    question: questionText,
    her_reply: herReplyText,
    details: extraDetails
  };

  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_REPLIES) || "[]");
    stored.push(newEntry);
    localStorage.setItem(STORAGE_REPLIES, JSON.stringify(stored));
    console.log(`[Reply Saved in Urdu Portal]`, newEntry);
  } catch (e) {
    console.error("LocalStorage reply write error", e);
  }

  fetch("/api/save_reply", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newEntry)
  }).catch(() => {});
}

function markQuoteAsUsed(quoteId) {
  if (!quoteId) return;
  saveUsedQuoteId(quoteId);

  fetch("/api/mark_used", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ quote_id: quoteId })
  }).catch(() => {});
}

// ----------------------------------------------------
// 3. ZERO-3RD-PARTY NOTIFICATIONS WITH CUSTOM LOCKED TIME
// ----------------------------------------------------
function initNativeNotifications() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').then((reg) => {
      console.log('Service Worker registered:', reg.scope);
    }).catch(err => console.log('SW registration error:', err));
  }

  const isLocked = localStorage.getItem(STORAGE_NOTIF_LOCKED) === "true";
  const savedTime = localStorage.getItem(STORAGE_NOTIF_TIME) || "19:30";

  if (isLocked && Notification.permission === 'granted') {
    notifBellBtn.classList.add('active');
    notifBtnText.textContent = `Rozana ${formatTime12H(savedTime)} reminder locked hai ❤️`;
    scheduleDailyNotification(savedTime);
  }

  // Bell Button Click
  notifBellBtn.addEventListener('click', async () => {
    if (!('Notification' in window)) {
      alert("Meri jaan aap k browser mein notifications support nahi hain.");
      return;
    }

    // Check if time is already locked
    const alreadyLocked = localStorage.getItem(STORAGE_NOTIF_LOCKED) === "true";
    if (alreadyLocked) {
      const lockedTime = localStorage.getItem(STORAGE_NOTIF_TIME) || "19:30";
      alert(`Aneeza meri jaan, aap ka notification time (${formatTime12H(lockedTime)}) pehle se locked hai!\n\nYe time ab changeable nahi hai jab tak aap Saad ko bol kar code se change na karwao. 😉❤️`);
      return;
    }

    // Request permission if not granted
    let permission = Notification.permission;
    if (permission !== 'granted') {
      permission = await Notification.requestPermission();
    }

    if (permission === 'granted') {
      // Open Time Selection Modal
      timePickerModal.classList.remove('hidden');
    } else {
      alert("Meri jaan notification allow karein ta k mera paigham time par mil sake.");
    }
  });

  // Close Modal Button
  closeTimeModalBtn.addEventListener('click', () => {
    timePickerModal.classList.add('hidden');
  });

  // Save Locked Time Button
  saveLockedTimeBtn.addEventListener('click', () => {
    const chosenTime = customTimeInput.value || "19:30";
    
    // Save and Lock!
    localStorage.setItem(STORAGE_NOTIF_TIME, chosenTime);
    localStorage.setItem(STORAGE_NOTIF_LOCKED, "true");

    timePickerModal.classList.add('hidden');
    notifBellBtn.classList.add('active');
    notifBtnText.textContent = `Rozana ${formatTime12H(chosenTime)} reminder locked hai ❤️`;

    // Trigger instant test notification
    triggerTestNotification(chosenTime);

    // Schedule daily alarm
    scheduleDailyNotification(chosenTime);

    alert(`Meri jaan! Aap ka daily time ${formatTime12H(chosenTime)} par lock ho gaya hai.\n\nAb ye time change nahi ho sakta jab tak aap Saad ko bol kar code mein change na karwao! 🥰`);
  });
}

function triggerTestNotification(timeStr) {
  const display = formatTime12H(timeStr);
  if (navigator.serviceWorker && navigator.serviceWorker.controller) {
    navigator.serviceWorker.controller.postMessage({
      type: 'SHOW_NOTIFICATION',
      title: 'Saad ❤️ Aneeza',
      body: `Meri jaan aap ka daily time ${display} par lock ho gaya hai! Rozana isi waqt mera paigham aayega... 🥰`
    });
  } else if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('Saad ❤️ Aneeza', {
      body: `Meri jaan aap ka daily time ${display} par lock ho gaya hai! Rozana isi waqt mera paigham aayega... 🥰`,
      icon: 'images/WhatsApp%20Image%202026-11-21%20at%205.18.36%20PM.jpeg'
    });
  }
}

function scheduleDailyNotification(time24) {
  const [hStr, mStr] = (time24 || "19:30").split(":");
  const targetH = parseInt(hStr, 10);
  const targetM = parseInt(mStr, 10);

  const now = new Date();
  const target = new Date();
  target.setHours(targetH, targetM, 0, 0);

  if (now.getTime() >= target.getTime()) {
    target.setDate(target.getDate() + 1);
  }

  const delayMs = target.getTime() - now.getTime();
  console.log(`[Alarm Scheduled] Next notification at ${time24} in ${(delayMs / (1000 * 60)).toFixed(1)} mins.`);

  if (window._saadDailyTimer) {
    clearTimeout(window._saadDailyTimer);
  }

  window._saadDailyTimer = setTimeout(() => {
    if (Notification.permission === 'granted') {
      const msgs = [
        "Meri jaan time ho gaya hai! Aaj k 3 naye quotes aap ka intezar kar rahe hain... ❤️",
        "Aneeza meri jaan, portal mein aaj k 3 pyare quotes khul chuke hain, aao dekho maine kya likha hai... 💌",
        "Meri pyari begum! Aaj k naye quotes unlock ho gaye hain, portal kholo meri jaan... 🌸"
      ];
      const selectedMsg = getRandom(msgs);

      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({
          type: 'SHOW_NOTIFICATION',
          title: 'Saad Ka Paigham ❤️ Aneeza',
          body: selectedMsg
        });
      } else {
        new Notification('Saad Ka Paigham ❤️ Aneeza', {
          body: selectedMsg,
          icon: 'images/WhatsApp%20Image%202026-11-21%20at%205.18.36%20PM.jpeg'
        });
      }
    }
    scheduleDailyNotification(time24);
  }, delayMs);
}

// ----------------------------------------------------
// 4. CONTINUOUS LOVE EMOJI RAIN ON ALL SCREENS
// ----------------------------------------------------
function startContinuousEmojiRain() {
  for (let i = 0; i < 28; i++) {
    createFallingEmoji(currentEmojiSet, i * 80);
  }

  setInterval(() => {
    createFallingEmoji(currentEmojiSet, 0);
  }, 550);
}

function createFallingEmoji(emojiSet, delayMs = 0) {
  setTimeout(() => {
    const el = document.createElement("div");
    el.className = "falling-emoji";
    el.textContent = getRandom(emojiSet);

    const startX = Math.random() * 95;
    const size = Math.floor(Math.random() * 18) + 20;
    const duration = (Math.random() * 2.8 + 3.2).toFixed(2);
    const drift1 = (Math.random() * 60 - 30).toFixed(0) + "px";
    const drift2 = (Math.random() * 100 - 50).toFixed(0) + "px";
    const rot1 = (Math.random() * 80 - 40).toFixed(0) + "deg";
    const rot2 = (Math.random() * 160 - 80).toFixed(0) + "deg";

    el.style.left = `${startX}vw`;
    el.style.fontSize = `${size}px`;
    el.style.animationDuration = `${duration}s`;
    el.style.setProperty("--drift-1", drift1);
    el.style.setProperty("--drift-2", drift2);
    el.style.setProperty("--rot-1", rot1);
    el.style.setProperty("--rot-2", rot2);

    emojiContainer.appendChild(el);
    setTimeout(() => el.remove(), parseFloat(duration) * 1000 + 200);
  }, delayMs);
}

function triggerBurstAt(x, y) {
  const hotEmojis = ["💖", "❤️", "🥰", "🌸", "✨", "💌"];
  const particles = 26;

  for (let i = 0; i < particles; i++) {
    const p = document.createElement("div");
    p.className = "burst-emoji";
    p.textContent = getRandom(hotEmojis);
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.fontSize = `${Math.floor(Math.random() * 14 + 22)}px`;

    const angle = (i / particles) * 360 + (Math.random() * 20 - 10);
    const radius = Math.random() * 140 + 70;
    const tx = Math.cos((angle * Math.PI) / 180) * radius;
    const ty = Math.sin((angle * Math.PI) / 180) * radius;
    const spin = Math.floor(Math.random() * 360 - 180) + "deg";

    p.style.setProperty("--tx", `${tx}px`);
    p.style.setProperty("--ty", `${ty}px`);
    p.style.setProperty("--spin", spin);
    p.style.animationDuration = `${(Math.random() * 0.4 + 0.75).toFixed(2)}s`;

    emojiContainer.appendChild(p);
    setTimeout(() => p.remove(), 1200);
  }
}

// ----------------------------------------------------
// 5. OPENING SCREEN & PHOTO
// ----------------------------------------------------
function initOpeningScreen() {
  photoFrame.classList.remove(...FRAME_ANIMATIONS);
  photoFrame.classList.add(getRandom(FRAME_ANIMATIONS));

  const picUrl = getRandomImageUrl();

  imgSkeleton.classList.remove("hidden");
  queenPhoto.classList.add("hidden");

  const img = new Image();
  img.src = picUrl;
  img.onload = () => {
    queenPhoto.src = picUrl;
    bdayPhoto.src = picUrl;
    goodbyePhoto.src = picUrl;
    imgSkeleton.classList.add("hidden");
    queenPhoto.classList.remove("hidden");
  };
  img.onerror = () => {
    const fallback = `images/${encodeURIComponent(HER_IMAGES[0])}`;
    queenPhoto.src = fallback;
    bdayPhoto.src = fallback;
    goodbyePhoto.src = fallback;
    imgSkeleton.classList.add("hidden");
    queenPhoto.classList.remove("hidden");
  };
}

// ----------------------------------------------------
// 6. FLOW ROUTER (21 MAY VS NORMAL DAYS)
// ----------------------------------------------------
startBtn.addEventListener("click", (e) => {
  const rect = startBtn.getBoundingClientRect();
  triggerBurstAt(rect.left + rect.width / 2, rect.top + rect.height / 2);

  setTimeout(() => {
    openingCard.classList.add("hidden");

    if (isBirthdayToday) {
      birthdayCard.classList.remove("hidden");
    } else {
      gameCard.classList.remove("hidden");
      startStage1();
    }
  }, 450);
});

claimBdayQuoteBtn.addEventListener("click", () => {
  birthdayCard.classList.add("hidden");
  gameCard.classList.remove("hidden");
  document.querySelector(".game-progress-bar").classList.add("hidden");
  renderQuote(1, true);
});

// ----------------------------------------------------
// 7. STAGE 1: DESIRE QUESTION & FULLSCREEN SAAD SHIFT
// ----------------------------------------------------
let userQ1Choice = "";
let userRevChoice = "";

function startStage1() {
  currentQuoteStep = 1;
  updateProgressBar(1);

  stage1Panel.classList.remove("hidden");
  verdictPanel.classList.add("hidden");
  stage2Panel.classList.add("hidden");
  stage3Panel.classList.add("hidden");
  quoteDisplayPanel.classList.add("hidden");
  refusalPanel.classList.add("hidden");
  reverseQBox.classList.add("hidden");
  saadShiftOverlay.classList.add("hidden");

  const s1 = currentDayGame.stage1_question;
  q1Text.textContent = s1.question;
  q1Options.innerHTML = "";

  s1.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.type = "button";
    btn.innerHTML = `<span>${opt}</span> <span>👉</span>`;
    btn.onclick = () => onSelectQ1(opt, btn);
    q1Options.appendChild(btn);
  });
}

function onSelectQ1(selectedOpt, btnElement) {
  userQ1Choice = selectedOpt;
  q1Options.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));
  btnElement.classList.add("selected");

  logHerReply(
    "Marhala 1: Aaj Ka Sawaal",
    currentDayGame.stage1_question.question,
    userQ1Choice,
    {
      saad_choice: currentDayGame.stage1_question.saad_choice,
      matched: userQ1Choice.trim().toLowerCase() === currentDayGame.stage1_question.saad_choice.trim().toLowerCase()
    }
  );

  triggerSaadShiftLoader(
    "Ruko meri jaan, main dekh raha hoon...",
    "Tumhare is jawab par mera kya dil keh raha hai, main dekh raha hoon...",
    "Saad tumhare jawab ko check kar raha hai... ❤️",
    () => {
      stage1Panel.classList.add("hidden");
      startStage2();
    }
  );
}

function onSelectRev(selectedOpt, btnElement) {
  userRevChoice = selectedOpt;
  revOptions.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));
  btnElement.classList.add("selected");

  logHerReply(
    "Marhala 1: Shohar Ki Pasand Aur Reverse Sawaal",
    `${currentDayGame.stage1_question.question} | Reverse: ${currentDayGame.stage1_question.reverse_question}`,
    `Mera andaza: "${userQ1Choice}" | Aneeza khud kahan chahti hai: "${userRevChoice}"`,
    {
      saad_choice: currentDayGame.stage1_question.saad_choice,
      matched: userQ1Choice.trim().toLowerCase() === currentDayGame.stage1_question.saad_choice.trim().toLowerCase()
    }
  );

  triggerSaadShiftLoader(
    "Ruko meri jaan, main dekh raha hoon...",
    "Tumhare is jawab par mera kya dil keh raha hai, main apna reaction bhej raha hoon...",
    "Saad tumhare jawab ko check kar raha hai... ❤️",
    () => {
      showVerdict();
    }
  );
}

function triggerSaadShiftLoader(titleText, descText, statusText, onComplete) {
  shiftTitle.textContent = titleText;
  shiftDesc.textContent = descText;
  shiftStatusText.textContent = statusText;

  saadShiftOverlay.classList.remove("hidden");

  setTimeout(() => {
    shiftStatusText.textContent = "Maine tumhara jawab parh liya hai meri jaan...";
  }, 1200);

  setTimeout(() => {
    shiftStatusText.textContent = "Main tumhare liye quote unlock kar raha hoon... 💌";
  }, 2300);

  setTimeout(() => {
    saadShiftOverlay.classList.add("hidden");
    if (onComplete) onComplete();
  }, 3200);
}

function showVerdict() {
  stage1Panel.classList.add("hidden");
  verdictPanel.classList.remove("hidden");

  const s1 = currentDayGame.stage1_question;
  const isCorrect = (userQ1Choice.trim().toLowerCase() === s1.saad_choice.trim().toLowerCase());

  if (isCorrect) {
    verdictIcon.textContent = "🎉❤️";
    verdictTitle.textContent = "Wahhh meri jaan! Bilkul theek!";
    verdictMsg.innerHTML = `<strong>Aneeza, tum toh mere dil ki har baat pehle hi jaan leti ho!</strong><br><br>${s1.reveal_reaction}<br><br>Aur ye jaan kar k tumhein bhi <em>"${userRevChoice}"</em> acha lagta hai, mera dil bohot khush ho gaya hai!`;
    showQuoteBtn.textContent = "Meri jaan apna romantic quote parho ✨";
    showQuoteBtn.onclick = () => renderQuote(1);
  } else {
    verdictIcon.textContent = "😊❤️";
    verdictTitle.textContent = "Hahaha qareeb pohanch gayi theen meri jaan!";
    verdictMsg.innerHTML = `Tumhara andaza tha <em>"${userQ1Choice}"</em>, magar mujhe sab se zyada pyara lagta hai: <br><strong>"${s1.saad_choice}"</strong>!<br><br>Lekin fikar na karo, main tumhein har haal mein apna piyaar dikhaunga. Dekho maine tumhare liye kya likha hai:`;
    showQuoteBtn.textContent = "Meri jaan apna romantic quote parho ❤️";
    showQuoteBtn.onclick = () => renderQuote(1);
  }
}

// ----------------------------------------------------
// 8. STAGE 2: ROMANTIC SENTENCE TO SAAD (WITH TRICK)
// ----------------------------------------------------
function startStage2() {
  currentQuoteStep = 2;
  updateProgressBar(2);

  quoteDisplayPanel.classList.add("hidden");
  stage2Panel.classList.remove("hidden");

  const s2 = currentDayGame.stage2_challenge;
  s2Prompt.textContent = "Meri jaan, mere liye 1 pyari si romantic baat likho:";
  s2Instruction.innerHTML = `🌸 <strong>Chhota sa Note:</strong> Ye message Saad ko direct send nahi hoga! Yahan bina kisi jhijhak k mere liye koi bhi pyari si baat ya dua likho ta k system hum dono ki sweet profile ko update kar sakay! 😉`;
  s2Input.placeholder = "Meri jaan yahan mere liye koi pyari si romantic baat likho...";
  s2Input.value = "";
  s2Counter.textContent = `Kam az kam ${s2.min_words} alfaaz likho meri jaan ❤️`;
}

s2Input.addEventListener("input", () => {
  const words = s2Input.value.trim().split(/\s+/).filter(w => w.length > 0);
  const minWords = currentDayGame.stage2_challenge.min_words || 4;
  if (words.length >= minWords) {
    s2Counter.textContent = `✨ ${words.length} pyare alfaaz! Apna tohfa dekhne k liye ready.`;
    s2Counter.style.color = "#10b981";
  } else {
    s2Counter.textContent = `${words.length} / ${minWords} alfaaz likhay gaye... thora aur likho meri jaan ❤️`;
    s2Counter.style.color = "#e2b3c7";
  }
});

submitS2Btn.addEventListener("click", () => {
  const textVal = s2Input.value.trim();
  const words = textVal.split(/\s+/).filter(w => w.length > 0);
  const minWords = currentDayGame.stage2_challenge.min_words || 4;

  if (words.length < minWords) {
    alert(`Meri jaan, kam az kam ${minWords} alfaaz likho ta k tumhara agla quote khul sakay! 🌸`);
    return;
  }

  logHerReply(
    "Marhala 2: Aneeza Ka Message (Tricky Question)",
    currentDayGame.stage2_challenge.prompt,
    textVal,
    { word_count: words.length }
  );

  const rect = submitS2Btn.getBoundingClientRect();
  triggerBurstAt(rect.left + rect.width / 2, rect.top + rect.height / 2);

  triggerSaadShiftLoader(
    "Meri jaan main tumhari baat parh raha hoon...",
    "Tumhare in pyare alfaaz ne mere dil ko bohot khush kar diya hai...",
    "Tumhare liye khaas surprise tayyar ho raha hai... ✨",
    () => {
      stage2Panel.classList.add("hidden");
      const quoteObj = dailyThreeQuotes[0];
      if (quoteObj) {
        markQuoteAsUsed(quoteObj.quote_id);
      }
      startBrailleScreen(quoteObj ? quoteObj.quote : "");
    }
  );
});

// ----------------------------------------------------
// 9. STAGE 3: HOW INTENSELY QUESTION
// ----------------------------------------------------
function startStage3() {
  currentQuoteStep = 3;
  updateProgressBar(3);

  quoteDisplayPanel.classList.add("hidden");
  stage3Panel.classList.remove("hidden");

  const s3 = currentDayGame.stage3_challenge;
  s3Question.textContent = s3.question;
  s3Options.innerHTML = "";

  s3.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.type = "button";
    btn.innerHTML = `<span>${opt}</span> <span>❤️</span>`;
    btn.onclick = () => onSelectStage3(opt, btn);
    s3Options.appendChild(btn);
  });
}

function onSelectStage3(selectedOpt, btnElement) {
  s3Options.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));
  btnElement.classList.add("selected");

  logHerReply(
    "Marhala 3: Dil Ka Sukoon",
    currentDayGame.stage3_challenge.question,
    selectedOpt,
    { saad_favorite: currentDayGame.stage3_challenge.saad_favorite_option }
  );

  const rect = btnElement.getBoundingClientRect();
  triggerBurstAt(rect.left + rect.width / 2, rect.top + rect.height / 2);

  triggerSaadShiftLoader(
    "Aakhri quote tayyar ho raha hai meri jaan...",
    "Maine tumhari pasand dekh li hai, ab tumhara aakhri special quote khul raha hai...",
    "Main hamesha tumhara dhiyaan rakhunga meri jaan ❤️",
    () => {
      stage3Panel.classList.add("hidden");
      renderQuote(3);
    }
  );
}

// ----------------------------------------------------
// 10. QUOTE RENDERER & TRICKY 3-QUOTE STOP
// ----------------------------------------------------
function renderQuote(stepNumber, isBirthdayDirect = false) {
  verdictPanel.classList.add("hidden");
  quoteDisplayPanel.classList.remove("hidden");
  refusalPanel.classList.add("hidden");

  const quoteObj = dailyThreeQuotes[stepNumber - 1] || dailyThreeQuotes[0];
  quoteBodyText.textContent = quoteObj.quote;

  quotePhoto.src = getRandomImageUrl();
  markQuoteAsUsed(quoteObj.quote_id);

  if (isBirthdayDirect || isBirthdayToday) {
    quoteNumberTag.textContent = "Khaas Salgirah Edition 🎂";
    bdayBadge.classList.remove("hidden");
    nextStageBtn.textContent = "Meri jaan apna khaas tohfa dekho ✨🎂";
    nextStageBtn.onclick = () => startBrailleScreen();
    logoutBtn.textContent = "Dil mein mehfooz karo & app band karo 🌙";
  } else {
    quoteNumberTag.textContent = "Aaj Ka Khaas Quote ❤️";
    bdayBadge.classList.add("hidden");
    nextStageBtn.textContent = "Meri jaan apna khaas tohfa dekho ✨💖";
    nextStageBtn.onclick = () => startBrailleScreen();
    logoutBtn.classList.remove("hidden");
    logoutBtn.textContent = "Meri jaan abhi k liye kafi hai (App band karo) 🌙";
  }

  quoteDisplayPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  triggerBurstAt(window.innerWidth / 2, window.innerHeight * 0.4);
}

function showRefusalScreen() {
  quoteDisplayPanel.classList.add("hidden");
  refusalPanel.classList.remove("hidden");
  refusalPanel.scrollIntoView({ behavior: "smooth", block: "center" });
  triggerBurstAt(window.innerWidth / 2, window.innerHeight / 2);
}

refusalCloseBtn.addEventListener("click", () => {
  exitSanctuary();
});

// ----------------------------------------------------
// 11. PROGRESS BAR & EXIT
// ----------------------------------------------------
function updateProgressBar(step) {
  if (progStep1) {
    progStep1.classList.remove("active", "completed");
    if (step === 1) progStep1.classList.add("active");
  }
  if (progStep2) progStep2.classList.remove("active", "completed");
  if (progStep3) progStep3.classList.remove("active", "completed");
  if (progLine1) progLine1.classList.remove("filled");
  if (progLine2) progLine2.classList.remove("filled");
}

function stopBrailleAnimation() {
  if (brailleAnimFrameId !== null) {
    cancelAnimationFrame(brailleAnimFrameId);
    brailleAnimFrameId = null;
  }
}

function startBrailleScreen(unlockedQuoteText = "") {
  stopBrailleAnimation();
  gameCard.classList.add("hidden");
  birthdayCard.classList.add("hidden");
  brailleScreen.classList.remove("hidden");

  if (brailleQuoteText) {
    brailleQuoteText.textContent = unlockedQuoteText ? `“${unlockedQuoteText}”` : "";
  }

  if (!brailleData || !brailleData.portraits || brailleData.portraits.length === 0) {
    return;
  }

  const SHADE_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  const portrait = getRandom(brailleData.portraits);
  const cols = brailleData.cols || 72;
  const rows = brailleData.rows || 46;

  // Build non-empty cells ordered top-to-bottom, left-to-right
  const cells = [];
  for (let r = 0; r < rows; r++) {
    const bRow = portrait.b[r] || "";
    const sRow = portrait.s[r] || "";
    for (let c = 0; c < cols; c++) {
      const ch = bRow[c] || "\u2800";
      if (ch === "\u2800") continue;
      const shadeIdx = SHADE_ALPHABET.indexOf(sRow[c] || "A");
      const shade = Math.max(42, Math.round(((shadeIdx >= 0 ? shadeIdx : 20) / 63) * 255));
      // Identify outer/hair cells for subtle moving hair animation
      const isHairEdge = r < 16 || c < 20 || c > cols - 21;
      cells.push({
        r,
        c,
        ch,
        shade,
        isHairEdge,
        scatterX: (Math.random() - 0.5) * 44,
        scatterY: (Math.random() - 0.5) * 32 - 10,
        flickerPhase: Math.random() * Math.PI * 2
      });
    }
  }

  // Size canvas responsively for mobile screen with high-DPI sharpness
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  const maxW = Math.min(window.innerWidth * 0.94, 420);
  const maxH = window.innerHeight * 0.72;
  const cellAspect = 1.72; // height / width for monospace Braille
  let cellW = maxW / cols;
  let cellH = cellW * cellAspect;
  if (cellH * rows > maxH) {
    cellH = maxH / rows;
    cellW = cellH / cellAspect;
  }

  const cssW = Math.floor(cols * cellW);
  const cssH = Math.floor(rows * cellH);
  brailleCanvas.style.width = `${cssW}px`;
  brailleCanvas.style.height = `${cssH}px`;
  brailleCanvas.width = Math.floor(cssW * dpr);
  brailleCanvas.height = Math.floor(cssH * dpr);

  const ctx = brailleCanvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const fontSize = Math.max(5.5, cellH * 0.98);
  const fontSpec = `${fontSize.toFixed(1)}px "Courier New", Consolas, "Segoe UI Symbol", monospace`;

  // Floating hearts state
  const heartChars = ["♥", "💖", "💕"];
  const hearts = Array.from({ length: 18 }, () => ({
    x: Math.random() * cssW,
    y: cssH + Math.random() * cssH * 0.6,
    speed: 18 + Math.random() * 24,
    drift: (Math.random() - 0.5) * 18,
    size: 10 + Math.random() * 10,
    phase: Math.random() * Math.PI * 2,
    char: getRandom(heartChars),
    alpha: 0.35 + Math.random() * 0.45
  }));

  const startTime = performance.now();
  const totalCells = cells.length;
  const assemblyDuration = 4800; // 4.8s slow top-to-bottom reveal
  const settleDuration = 550;    // 0.55s per char scatter -> attach
  const randomBraille = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏", "⣿", "⠿", "⠛", "⠒"];

  let lastTime = startTime;

  function renderFrame(now) {
    const elapsed = now - startTime;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const t = elapsed / 1000;

    // Pure black background
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, cssW, cssH);

    // Pulsing pink glow behind portrait
    const glowPulse = 0.11 + 0.07 * Math.sin(t * 1.5);
    const radGrad = ctx.createRadialGradient(
      cssW * 0.5, cssH * 0.44, cssW * 0.06,
      cssW * 0.5, cssH * 0.48, cssW * 0.62
    );
    radGrad.addColorStop(0, `rgba(255, 70, 155, ${glowPulse.toFixed(3)})`);
    radGrad.addColorStop(0.6, `rgba(255, 42, 112, ${(glowPulse * 0.35).toFixed(3)})`);
    radGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = radGrad;
    ctx.fillRect(0, 0, cssW, cssH);

    // Slow gentle sway after/during assembly
    const swayProgress = Math.min(1, elapsed / assemblyDuration);
    const swayX = Math.sin(t * 0.85) * 4.0 * swayProgress;
    const swayY = Math.cos(t * 0.6) * 2.2 * swayProgress;

    const revealCount = Math.min(totalCells, Math.floor((elapsed / assemblyDuration) * totalCells));
    const pinkPulse = Math.sin(t * 1.8) * 14;

    ctx.font = fontSpec;
    ctx.textBaseline = "top";

    for (let i = 0; i < revealCount; i++) {
      const cell = cells[i];
      const cellStart = (i / totalCells) * assemblyDuration;
      const age = elapsed - cellStart;
      const p = Math.min(1, Math.max(0, age / settleDuration));
      const ease = 1 - Math.pow(1 - p, 3);

      let drawX = cell.c * cellW + swayX + cell.scatterX * (1 - ease);
      let drawY = cell.r * cellH + swayY + cell.scatterY * (1 - ease);

      // Moving hair wave once settled
      if (cell.isHairEdge && p >= 1) {
        drawX += Math.sin(t * 2.0 + cell.r * 0.28 + cell.c * 0.1) * 1.3;
      }

      // While assembling, flicker through ASCII/Braille symbols before locking in
      const glyph = p < 0.72
        ? randomBraille[Math.floor((elapsed * 0.03 + i) % randomBraille.length)]
        : cell.ch;

      const g = cell.shade;
      const rCol = Math.min(255, Math.max(40, Math.round(g + pinkPulse * 0.4)));
      const gCol = Math.min(255, Math.max(35, Math.round(g * 0.88)));
      const bCol = Math.min(255, Math.max(40, Math.round(g * 0.94 + pinkPulse * 0.5)));

      ctx.fillStyle = p < 1
        ? `rgba(255, 130, 195, ${(0.45 + 0.55 * p).toFixed(2)})`
        : `rgb(${rCol},${gCol},${bCol})`;

      ctx.fillText(glyph, drawX, drawY);
    }

    // Floating hearts around portrait
    for (let h = 0; h < hearts.length; h++) {
      const ht = hearts[h];
      ht.y -= ht.speed * dt;
      const xPos = ht.x + Math.sin(t * 1.4 + ht.phase) * ht.drift;
      if (ht.y < -24) {
        ht.y = cssH + 16;
        ht.x = Math.random() * cssW;
      }
      const edgeFade = Math.min(1, Math.max(0, ht.y / 60)) * Math.min(1, Math.max(0, (cssH - ht.y) / 40));
      ctx.font = `${ht.size.toFixed(0)}px sans-serif`;
      ctx.fillStyle = `rgba(255, 105, 180, ${(ht.alpha * edgeFade).toFixed(2)})`;
      ctx.fillText(ht.char, xPos, ht.y);
    }

    brailleAnimFrameId = requestAnimationFrame(renderFrame);
  }

  brailleAnimFrameId = requestAnimationFrame(renderFrame);
}

function exitSanctuary() {
  stopBrailleAnimation();
  brailleScreen.classList.add("hidden");
  gameCard.classList.add("hidden");
  birthdayCard.classList.add("hidden");
  goodbyeCard.classList.remove("hidden");
  triggerBurstAt(window.innerWidth / 2, window.innerHeight / 2);
}

if (brailleLogoutBtn) {
  brailleLogoutBtn.addEventListener("click", exitSanctuary);
}

logoutBtn.addEventListener("click", exitSanctuary);

reopenPortalBtn.addEventListener("click", () => {
  goodbyeCard.classList.add("hidden");
  openingCard.classList.remove("hidden");
  initOpeningScreen();
});

// ----------------------------------------------------
// 12. SAAD'S SECRET REPLIES VIEWER & EXPORT
// ----------------------------------------------------
let badgeClickCount = 0;
openingBadgeWrapper.addEventListener("click", () => {
  badgeClickCount++;
  if (badgeClickCount >= 3) {
    badgeClickCount = 0;
    openSaadRepliesModal();
  }
});

function openSaadRepliesModal() {
  const replies = JSON.parse(localStorage.getItem(STORAGE_REPLIES) || "[]");
  modalRepliesList.innerHTML = "";

  if (replies.length === 0) {
    modalRepliesList.innerHTML = "<p style='color: #e2b3c7; padding: 10px;'>Abhi tak koi jawab record nahi hua. Jese hi Aneeza sawalon k jawab degi, wo foran yahan show honge!</p>";
  } else {
    replies.slice().reverse().forEach((r) => {
      const item = document.createElement("div");
      item.className = "reply-item";
      item.innerHTML = `
        <div class="reply-meta">
          <span class="reply-date">🕒 ${r.timestamp || r.date}</span>
          <span class="reply-stage">${r.stage}</span>
        </div>
        <div class="reply-q"><strong>Sawaal:</strong> ${r.question}</div>
        <div class="reply-a"><strong>Aneeza Ka Jawab:</strong> "${r.her_reply}"</div>
      `;
      modalRepliesList.appendChild(item);
    });
  }

  saadModal.classList.remove("hidden");
}

closeModalBtn.addEventListener("click", () => {
  saadModal.classList.add("hidden");
});

exportRepliesBtn.addEventListener("click", () => {
  const replies = localStorage.getItem(STORAGE_REPLIES) || "[]";
  const blob = new Blob([replies], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `replies_${new Date().toISOString().split("T")[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

clearRepliesBtn.addEventListener("click", () => {
  if (confirm("Kya aap saved answers ki history clear karna chahte hain?")) {
    localStorage.removeItem(STORAGE_REPLIES);
    openSaadRepliesModal();
  }
});

// Launch on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  initAppData();
});
