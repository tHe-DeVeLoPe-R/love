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
const STORAGE_SURPRISE_HISTORY = "saad_aneeza_surprise_history_v1";
const STORAGE_LAST_COMPLETED_AT = "saad_aneeza_last_completed_at_v1";
const STORAGE_QUOTE_HISTORY_14D = "saad_aneeza_quote_history_14d_v1";
const STORAGE_USED_GAMES = "saad_aneeza_used_games_v1";
const STORAGE_USED_PERSONAL_Q = "saad_aneeza_used_personal_q_v1";
const STORAGE_HOTNESS_LEVEL = "saad_aneeza_hotness_level_v1";
const LOCK_DURATION_MS = 24 * 60 * 60 * 1000;
const FOURTEEN_DAYS_MS = 14 * 24 * 60 * 60 * 1000;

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
let lastSketchPortraitIndex = -1;
let todaysPersonalCategory = "care";

// DOM Elements
const emojiContainer = document.getElementById("emoji-container");
const saadShiftOverlay = document.getElementById("saad-shift-overlay");
const shiftTitle = document.getElementById("shift-title");
const shiftDesc = document.getElementById("shift-desc");
const shiftStatusText = document.getElementById("shift-status-text");

const openingCard = document.getElementById("opening-card");
const newyearLoginCard = document.getElementById("newyear-login-card");
const nyLoginForm = document.getElementById("ny-login-form");
const nyPasswordInput = document.getElementById("ny-password-input");
const nyLoginError = document.getElementById("ny-login-error");
const nyFireworksScreen = document.getElementById("newyear-fireworks-screen");
const nyCanvas = document.getElementById("newyear-canvas");
const nyEnterBtn = document.getElementById("ny-enter-btn");
const nyMuteBtn = document.getElementById("ny-mute-btn");
const birthdayCard = document.getElementById("birthday-card");
const gameCard = document.getElementById("game-card");
const goodbyeCard = document.getElementById("goodbye-card");
const brailleScreen = document.getElementById("braille-screen");
const brailleCanvas = document.getElementById("braille-canvas");
const brailleFlowerHeading = document.getElementById("braille-flower-heading");
const revealRealFlowerBtn = document.getElementById("reveal-real-flower-btn");
const brailleLoveMsg = document.getElementById("braille-love-msg");
const brailleQuoteText = document.getElementById("braille-quote-text");
const brailleLogoutBtn = document.getElementById("braille-logout-btn");
const brailleMuteBtn = document.getElementById("braille-mute-btn");

const startBtn = document.getElementById("start-btn");
const tapHint = document.getElementById("tap-hint");
const cooldownLockBox = document.getElementById("cooldown-lock-box");
const cooldownTimer = document.getElementById("cooldown-timer");
const claimBdayQuoteBtn = document.getElementById("claim-bday-quote-btn");
const logoutBtn = document.getElementById("logout-btn");
const reopenPortalBtn = document.getElementById("reopen-portal-btn");
const nextStageBtn = document.getElementById("next-stage-btn");
const notifBellBtn = document.getElementById("notif-bell-btn");
const notifBtnText = document.getElementById("notif-btn-text");
const reset24hBtn = document.getElementById("reset-24h-btn");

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
const personalQPanel = document.getElementById("personal-q-panel");
const pqIntroBox = document.getElementById("pq-intro-box");
const pqStartBtn = document.getElementById("pq-start-btn");
const pqQuestionBox = document.getElementById("pq-question-box");
const pqQuestionText = document.getElementById("pq-question-text");
const pqOptions = document.getElementById("pq-options");
const pqRankBox = document.getElementById("pq-rank-box");
const pqRankOptions = document.getElementById("pq-rank-options");
const pqRankResetBtn = document.getElementById("pq-rank-reset-btn");
const pqRankSubmitBtn = document.getElementById("pq-rank-submit-btn");
const hotnessValueText = document.getElementById("hotness-value-text");
const hotnessBarFill = document.getElementById("hotness-bar-fill");
const hotnessMilestoneText = document.getElementById("hotness-milestone-text");
const pqHotnessValueText = document.getElementById("pq-hotness-value-text");
const pqHotnessBarFill = document.getElementById("pq-hotness-bar-fill");
const pqHotnessMilestoneText = document.getElementById("pq-hotness-milestone-text");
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
  renderHotnessUI();
  check24HourLock();
  initNewYearMode();
  startContinuousEmojiRain();

  initNativeNotifications();
}

// ----------------------------------------------------
// NEW YEAR 2027 MODE (Dec 31 >= 7:00 PM or Jan 1)
// ----------------------------------------------------
let nyAnimFrameId = null;

function isNewYearWindow() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("ny") === "1") return true;
  const now = new Date();
  const m = now.getMonth(); // 11 = Dec, 0 = Jan
  const d = now.getDate();
  const h = now.getHours();
  return (m === 11 && d === 31 && h >= 19) || (m === 0 && d === 1);
}

function initNewYearMode() {
  if (!isNewYearWindow() || !newyearLoginCard) return;
  if (isWithin24HourLock()) return;
  openingCard.classList.add("hidden");
  newyearLoginCard.classList.remove("hidden");
}

if (nyLoginForm) {
  nyLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = (nyPasswordInput.value || "").trim();
    if (entered !== "2109") {
      if (nyLoginError) nyLoginError.classList.remove("hidden");
      nyPasswordInput.value = "";
      nyPasswordInput.focus();
      return;
    }
    if (nyLoginError) nyLoginError.classList.add("hidden");
    unlockRomanticAudio();
    newyearLoginCard.classList.add("hidden");
    startNewYearFireworks();
  });
}

if (nyMuteBtn) {
  nyMuteBtn.addEventListener("click", () => {
    isAudioMuted = !isAudioMuted;
    nyMuteBtn.textContent = isAudioMuted ? "🔇" : "🔊";
    if (brailleMuteBtn) brailleMuteBtn.textContent = nyMuteBtn.textContent;
    if (masterGain && audioCtx) {
      masterGain.gain.setTargetAtTime(isAudioMuted ? 0 : 0.35, audioCtx.currentTime, 0.05);
    }
  });
}

if (nyEnterBtn) {
  nyEnterBtn.addEventListener("click", () => {
    if (nyAnimFrameId !== null) {
      cancelAnimationFrame(nyAnimFrameId);
      nyAnimFrameId = null;
    }
    stopRomanticAudio();
    nyFireworksScreen.classList.add("hidden");
    gameCard.classList.remove("hidden");
    startStage1();
  });
}

function buildAsciiTextParticles(lines, cssW, cssH) {
  const off = document.createElement("canvas");
  const w = 140;
  const h = 72;
  off.width = w;
  off.height = h;
  const octx = off.getContext("2d");
  octx.fillStyle = "#000";
  octx.fillRect(0, 0, w, h);
  octx.fillStyle = "#fff";
  octx.textAlign = "center";
  octx.textBaseline = "middle";

  // Line 1: Happy New Year 2027 (bold larger)
  octx.font = "bold 14px Georgia, serif";
  octx.fillText(lines[0], w / 2, 18);
  // Line 2 & 3: Welcome to the Love app, your first entry.
  octx.font = "bold 9px Arial, sans-serif";
  octx.fillText(lines[1], w / 2, 42);
  octx.fillText(lines[2], w / 2, 56);

  const imgData = octx.getImageData(0, 0, w, h).data;
  const asciiPool = ["*", "+", "•", "✦", "✧", "♥", "2", "0", "2", "7", "★"];
  const particles = [];
  const scaleX = cssW / w;
  const scaleY = (cssH * 0.62) / h;
  const offsetY = cssH * 0.20;

  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const alpha = imgData[(y * w + x) * 4];
      if (alpha > 110) {
        const isTitle = y < 30;
        particles.push({
          tx: x * scaleX,
          ty: offsetY + y * scaleY,
          sx: Math.random() * cssW,
          sy: Math.random() * cssH,
          ch: asciiPool[(x + y) % asciiPool.length],
          isTitle,
          delay: (y / h) * 3200 + Math.random() * 700
        });
      }
    }
  }
  return particles;
}

function startNewYearFireworks() {
  if (!nyFireworksScreen || !nyCanvas) return;
  nyFireworksScreen.classList.remove("hidden");
  if (nyEnterBtn) nyEnterBtn.classList.add("hidden");

  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  const cssW = Math.min(window.innerWidth * 0.96, 440);
  const cssH = Math.min(window.innerHeight * 0.70, 520);
  nyCanvas.style.width = `${cssW}px`;
  nyCanvas.style.height = `${cssH}px`;
  nyCanvas.width = Math.floor(cssW * dpr);
  nyCanvas.height = Math.floor(cssH * dpr);

  const ctx = nyCanvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Letter-by-letter plain English lines
  const lines = [
    { text: "Happy New Year 2027", y: cssH * 0.36, font: 'bold 28px "Playfair Display", Georgia, serif', color: [255, 215, 110], glow: "rgba(255, 210, 90, 0.75)" },
    { text: "Welcome to the Love app,", y: cssH * 0.50, font: '600 18px "Plus Jakarta Sans", sans-serif', color: [255, 155, 205], glow: "rgba(255, 110, 180, 0.65)" },
    { text: "your first entry.", y: cssH * 0.58, font: '600 18px "Plus Jakarta Sans", sans-serif', color: [255, 155, 205], glow: "rgba(255, 110, 180, 0.65)" }
  ];

  // Precompute centered x positions for each letter
  const letterTimings = [];
  let letterIndex = 0;
  lines.forEach((line) => {
    ctx.font = line.font;
    const totalW = ctx.measureText(line.text).width;
    const startX = (cssW - totalW) / 2;
    for (let i = 0; i < line.text.length; i++) {
      const ch = line.text[i];
      const prefixW = ctx.measureText(line.text.slice(0, i)).width;
      if (ch !== " ") {
        letterTimings.push({
          text: ch,
          x: startX + prefixW,
          y: line.y,
          font: line.font,
          color: line.color,
          glow: line.glow,
          appearAt: 500 + letterIndex * 95
        });
      }
      letterIndex++;
    }
  });

  const rockets = [];
  const sparks = [];
  const fwColors = ["#ff4da6", "#ffd166", "#4cc9f0", "#ff595e", "#c77dff", "#80ed99"];

  function spawnRocket() {
    rockets.push({
      x: cssW * (0.15 + Math.random() * 0.70),
      y: cssH,
      vx: (Math.random() - 0.5) * 40,
      vy: -(240 + Math.random() * 140),
      targetY: cssH * (0.12 + Math.random() * 0.40),
      color: fwColors[Math.floor(Math.random() * fwColors.length)]
    });
  }

  function explodeRocket(r) {
    const count = 34;
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + Math.random() * 0.2;
      const spd = 45 + Math.random() * 115;
      sparks.push({
        x: r.x,
        y: r.y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 1.0,
        decay: 0.55 + Math.random() * 0.45,
        color: r.color
      });
    }
  }

  startRomanticPadLoop();
  spawnRocket();
  spawnRocket();

  const startTime = performance.now();
  let lastTime = startTime;
  let lastRocketAt = 0;
  let buttonShown = false;
  const totalTextFinishAt = 500 + letterIndex * 95 + 550;

  function renderNY(now) {
    const elapsed = now - startTime;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    ctx.fillStyle = "rgba(0, 0, 0, 0.26)";
    ctx.fillRect(0, 0, cssW, cssH);

    if (elapsed - lastRocketAt > 650) {
      lastRocketAt = elapsed;
      spawnRocket();
    }

    // Update & draw rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.x += r.vx * dt;
      r.y += r.vy * dt;
      r.vy += 90 * dt;
      ctx.fillStyle = r.color;
      ctx.fillRect(r.x - 1.5, r.y - 4, 3, 6);
      if (r.y <= r.targetY || r.vy >= 0) {
        explodeRocket(r);
        rockets.splice(i, 1);
      }
    }

    // Update & draw firework sparks
    ctx.font = "10px sans-serif";
    ctx.textBaseline = "middle";
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 75 * dt;
      s.life -= s.decay * dt;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.max(0, s.life);
      ctx.fillStyle = s.color;
      ctx.fillText("✦", s.x, s.y);
    }
    ctx.globalAlpha = 1;

    // Draw plain English letters one by one with smooth glow & upward float
    ctx.textBaseline = "middle";
    for (let i = 0; i < letterTimings.length; i++) {
      const lt = letterTimings[i];
      if (elapsed < lt.appearAt) continue;
      const p = Math.min(1, (elapsed - lt.appearAt) / 360);
      const ease = 1 - Math.pow(1 - p, 3);
      const yOffset = (1 - ease) * 10;

      ctx.save();
      ctx.font = lt.font;
      ctx.shadowColor = lt.glow;
      ctx.shadowBlur = 14 * ease;
      ctx.fillStyle = `rgba(${lt.color[0]}, ${lt.color[1]}, ${lt.color[2]}, ${ease.toFixed(2)})`;
      ctx.fillText(lt.text, lt.x, lt.y + yOffset);
      ctx.restore();
    }

    if (!buttonShown && elapsed > totalTextFinishAt) {
      buttonShown = true;
      if (nyEnterBtn) nyEnterBtn.classList.remove("hidden");
    }

    nyAnimFrameId = requestAnimationFrame(renderNY);
  }

  nyAnimFrameId = requestAnimationFrame(renderNY);
}

// ----------------------------------------------------
// 24-HOUR LOCK (1 TIME PER 24 HOURS) & SURPRISE ROTATION
// ----------------------------------------------------
let cooldownIntervalId = null;

function isWithin24HourLock() {
  const raw = localStorage.getItem(STORAGE_LAST_COMPLETED_AT);
  if (!raw) return false;
  const lastAt = parseInt(raw, 10);
  if (Number.isNaN(lastAt)) return false;
  return (Date.now() - lastAt) < LOCK_DURATION_MS;
}

function check24HourLock() {
  if (cooldownIntervalId) {
    clearInterval(cooldownIntervalId);
    cooldownIntervalId = null;
  }

  if (!isWithin24HourLock()) {
    if (startBtn) startBtn.classList.remove("hidden");
    if (tapHint) tapHint.classList.remove("hidden");
    if (cooldownLockBox) cooldownLockBox.classList.add("hidden");
    return false;
  }

  if (startBtn) startBtn.classList.add("hidden");
  if (tapHint) tapHint.classList.add("hidden");
  if (cooldownLockBox) cooldownLockBox.classList.remove("hidden");

  const updateCountdown = () => {
    const raw = localStorage.getItem(STORAGE_LAST_COMPLETED_AT);
    const lastAt = parseInt(raw || "0", 10);
    const remaining = Math.max(0, LOCK_DURATION_MS - (Date.now() - lastAt));
    if (remaining <= 0) {
      check24HourLock();
      return;
    }
    const hrs = Math.floor(remaining / (1000 * 60 * 60));
    const mins = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((remaining % (1000 * 60)) / 1000);
    if (cooldownTimer) {
      cooldownTimer.textContent = `⏳ Agla surprise: ${hrs}h ${mins}m ${secs}s baqi hain`;
    }
  };

  updateCountdown();
  cooldownIntervalId = setInterval(updateCountdown, 1000);
  return true;
}

function getHotnessLevel() {
  const raw = parseInt(localStorage.getItem(STORAGE_HOTNESS_LEVEL) || "0", 10);
  if (Number.isNaN(raw)) return 0;
  return Math.max(0, Math.min(100, raw));
}

function renderHotnessUI() {
  const level = getHotnessLevel();
  let milestoneMsg = "";
  if (level < 35) {
    milestoneMsg = `🔓 Next level will open at 35 points (then next at 70)`;
  } else if (level < 70) {
    milestoneMsg = `✨ Level 1 Unlocked! Next level will open at 70 points`;
  } else {
    milestoneMsg = `🔥 All Hotness Levels Unlocked! (70+ achieved)`;
  }
  if (hotnessValueText) hotnessValueText.textContent = `${level} / 100`;
  if (hotnessBarFill) hotnessBarFill.style.width = `${level}%`;
  if (hotnessMilestoneText) hotnessMilestoneText.textContent = milestoneMsg;
  if (pqHotnessValueText) pqHotnessValueText.textContent = `${level} / 100`;
  if (pqHotnessBarFill) pqHotnessBarFill.style.width = `${level}%`;
  if (pqHotnessMilestoneText) pqHotnessMilestoneText.textContent = milestoneMsg;
}

function increaseHotnessLevel(category = "care") {
  const current = getHotnessLevel();
  const boost = category === "intimacy"
    ? Math.floor(Math.random() * 3) + 3  // +3, +4, or +5 for sex life / intimacy questions
    : Math.floor(Math.random() * 3) + 1; // +1, +2, or +3 for gifts / care / other questions
  const next = Math.min(100, current + boost);
  localStorage.setItem(STORAGE_HOTNESS_LEVEL, String(next));
  renderHotnessUI();
  return { prev: current, boost, next };
}

function markCompletedForToday() {
  localStorage.setItem(STORAGE_LAST_COMPLETED_AT, String(Date.now()));
}

function chooseTodaysSurpriseType() {
  let history = { lastTypes: [] };
  try {
    const raw = localStorage.getItem(STORAGE_SURPRISE_HISTORY);
    if (raw) history = JSON.parse(raw);
  } catch (e) {
    history = { lastTypes: [] };
  }
  const last = Array.isArray(history.lastTypes) ? history.lastTypes : [];
  let chosen;
  if (last.length >= 2 && last[last.length - 1] === "image" && last[last.length - 2] === "image") {
    chosen = "rose";
  } else if (last.length >= 2 && last[last.length - 1] === "rose" && last[last.length - 2] === "rose") {
    chosen = "image";
  } else {
    chosen = Math.random() < 0.5 ? "image" : "rose";
  }
  const updated = [...last, chosen].slice(-2);
  localStorage.setItem(STORAGE_SURPRISE_HISTORY, JSON.stringify({ lastTypes: updated }));
  return chosen;
}

function getQuoteHistory14D() {
  try {
    const raw = localStorage.getItem(STORAGE_QUOTE_HISTORY_14D);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function recordShownQuote14D(quoteText) {
  if (!quoteText) return;
  const now = Date.now();
  const history = getQuoteHistory14D();
  // Keep up to 30 days of history so 14-day window + older repeatable pool are tracked
  const pruned = history.filter(item => item && item.timestamp && (now - item.timestamp) < (30 * 24 * 60 * 60 * 1000));
  pruned.push({ quote: quoteText.trim(), timestamp: now });
  localStorage.setItem(STORAGE_QUOTE_HISTORY_14D, JSON.stringify(pruned));
}

async function fetchFreshDailyQuote() {
  const now = Date.now();
  const history = getQuoteHistory14D();
  const recent14d = history.filter(item => item && item.timestamp && (now - item.timestamp) < FOURTEEN_DAYS_MS);
  const recentSet = new Set(recent14d.map(item => item.quote.trim().toLowerCase()));

  // 1. Try Groq API first for a brand-new 10-30 word Roman Urdu quote
  try {
    const res = await fetch("/api/generate_quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ recent_quotes: recent14d.map(x => x.quote) })
    });
    if (res.ok) {
      const data = await res.json();
      const q = (data.quote || "").trim();
      if (q && !recentSet.has(q.toLowerCase())) {
        recordShownQuote14D(q);
        return q;
      }
    }
  } catch (e) {
    console.warn("Groq quote fallback to local pool:", e);
  }

  // 2. Fallback: pick from love.json excluding anything shown in last 14 days
  const pool = allQuotes.filter(q => q.quote_id !== "birthdayquote" && !recentSet.has((q.quote || "").trim().toLowerCase()));
  if (pool.length > 0) {
    const picked = getRandom(pool);
    markQuoteAsUsed(picked.quote_id);
    recordShownQuote14D(picked.quote);
    return picked.quote;
  }

  // 3. After 14+ days, allow repeating the oldest quote from >= 14 days ago
  const older = history
    .filter(item => item && item.timestamp && (now - item.timestamp) >= FOURTEEN_DAYS_MS)
    .sort((a, b) => a.timestamp - b.timestamp);
  if (older.length > 0) {
    recordShownQuote14D(older[0].quote);
    return older[0].quote;
  }

  const fallback = dailyThreeQuotes[0] ? dailyThreeQuotes[0].quote : "Aneeza meri jaan, tumhari muskurahat meri har subah aur har raat ka sukoon hai.";
  recordShownQuote14D(fallback);
  return fallback;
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
    let usedGames = [];
    try {
      usedGames = JSON.parse(localStorage.getItem(STORAGE_USED_GAMES) || "[]");
      if (!Array.isArray(usedGames)) usedGames = [];
    } catch (e) {
      usedGames = [];
    }

    const lastGameId = usedGames.length > 0 ? usedGames[usedGames.length - 1] : null;
    let eligibleGames = desiresData.daily_games.filter(g => !usedGames.includes(g.game_id));

    if (eligibleGames.length === 0) {
      // All questions seen: reset cycle, but avoid repeating the very last question
      usedGames = lastGameId ? [lastGameId] : [];
      eligibleGames = desiresData.daily_games.filter(g => g.game_id !== lastGameId);
      if (eligibleGames.length === 0) eligibleGames = desiresData.daily_games;
    }

    currentDayGame = getRandom(eligibleGames);
    usedGames.push(currentDayGame.game_id);
    localStorage.setItem(STORAGE_USED_GAMES, JSON.stringify(usedGames));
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
  if (check24HourLock()) {
    return;
  }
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

  unlockRomanticAudio();
  const quotePromise = fetchFreshDailyQuote();

  triggerSaadShiftLoader(
    "Unlocking today's surprise for you...",
    "Meri jaan bas ek pal...",
    "Unlocking today's surprise for you... ❤️",
    async () => {
      const freshQuote = await quotePromise;
      stage1Panel.classList.add("hidden");
      markCompletedForToday();
      const flowerType = getRandom(["Rose", "Sunflower", "Tulip", "Lotus", "Daisy"]);
      startBrailleScreen(freshQuote, "flower", flowerType);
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
    saadShiftOverlay.classList.add("hidden");
    if (onComplete) onComplete();
  }, 2600);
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

  const minWords = (currentDayGame && currentDayGame.stage2_challenge && currentDayGame.stage2_challenge.min_words) || 4;
  s2Prompt.textContent = "Meri jaan, mere liye 1 pyari si romantic baat likho:";
  s2Instruction.innerHTML = `🌸 <strong>Chhota sa Note:</strong> Ye message Saad ko direct send nahi hoga! Yahan bina kisi jhijhak k mere liye koi bhi pyari si baat ya dua likho ta k system hum dono ki sweet profile ko update kar sakay! 😉`;
  s2Input.placeholder = "Meri jaan yahan mere liye koi pyari si romantic baat likho...";
  s2Input.value = "";
  s2Counter.textContent = `Kam az kam ${minWords} alfaaz likho meri jaan ❤️`;
}

s2Input.addEventListener("input", () => {
  const words = s2Input.value.trim().split(/\s+/).filter(w => w.length > 0);
  const minWords = (currentDayGame && currentDayGame.stage2_challenge && currentDayGame.stage2_challenge.min_words) || 4;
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
  const minWords = (currentDayGame && currentDayGame.stage2_challenge && currentDayGame.stage2_challenge.min_words) || 4;

  if (words.length < minWords) {
    alert(`Meri jaan, kam az kam ${minWords} alfaaz likho ta k tumhara paigham save ho sakay! 🌸`);
    return;
  }

  logHerReply(
    "Aneeza Ka Romantic Paigham",
    "Meri jaan, mere liye 1 pyari si romantic baat likho:",
    textVal,
    { word_count: words.length }
  );

  const rect = submitS2Btn.getBoundingClientRect();
  triggerBurstAt(rect.left + rect.width / 2, rect.top + rect.height / 2);

  increaseHotnessLevel(todaysPersonalCategory);
  stage2Panel.classList.add("hidden");
  gameCard.classList.add("hidden");
  startBrailleScreen("", "drone_multicolor", "Rose");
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

// ----------------------------------------------------
// ROMANTIC WEB AUDIO ENGINE (SYNCED WITH RENDERING)
// ----------------------------------------------------
let audioCtx = null;
let masterGain = null;
let padIntervalId = null;
let isAudioMuted = false;

function unlockRomanticAudio() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtx) {
      audioCtx = new AudioCtx();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = isAudioMuted ? 0 : 0.35;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  } catch (e) {
    console.log("Audio unlock skipped:", e);
  }
}

function playSoftNote(freq, duration = 1.6, volume = 0.14, type = "sine") {
  if (!audioCtx || !masterGain || isAudioMuted) return;
  try {
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  } catch (e) {}
}

function startRomanticPadLoop() {
  stopRomanticAudio();
  unlockRomanticAudio();
  if (!audioCtx) return;

  // Romantic progression: Fmaj7 -> G6 -> Em7 -> Am7
  const chords = [
    [174.61, 220.00, 261.63, 329.63], // Fmaj7
    [196.00, 246.94, 293.66, 329.63], // G6
    [164.81, 196.00, 246.94, 293.66], // Em7
    [220.00, 261.63, 329.63, 392.00]  // Am7
  ];
  let chordIdx = 0;

  const playNextChord = () => {
    const chord = chords[chordIdx % chords.length];
    chordIdx++;
    chord.forEach((f, idx) => {
      setTimeout(() => playSoftNote(f, 3.6, 0.075, "sine"), idx * 120);
    });
  };

  playNextChord();
  padIntervalId = setInterval(playNextChord, 3400);
}

function stopRomanticAudio() {
  if (padIntervalId) {
    clearInterval(padIntervalId);
    padIntervalId = null;
  }
}

if (brailleMuteBtn) {
  brailleMuteBtn.addEventListener("click", () => {
    isAudioMuted = !isAudioMuted;
    brailleMuteBtn.textContent = isAudioMuted ? "🔇" : "🔊";
    if (masterGain && audioCtx) {
      masterGain.gain.setTargetAtTime(isAudioMuted ? 0 : 0.35, audioCtx.currentTime, 0.05);
    }
  });
}

function stopBrailleAnimation() {
  if (brailleAnimFrameId !== null) {
    cancelAnimationFrame(brailleAnimFrameId);
    brailleAnimFrameId = null;
  }
  stopRomanticAudio();
}

function buildFlowerCells(flowerType = "Rose", cols = 56, rows = 42) {
  const cells = [];
  const name = "Aneeza";
  let idx = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const nx = (c - (cols - 1) / 2.0) / (cols * 0.36);
      const ny = (r - rows * 0.36) / (rows * 0.30);

      let kind = null;
      let shade = 0;

      const dist = Math.hypot(nx, ny * 1.08);
      const ang = Math.atan2(ny, nx);

      if (flowerType === "Rose") {
        const outerR = 0.88 + 0.14 * Math.cos(5 * ang + 0.4) + 0.06 * Math.sin(3 * ang);
        if (dist <= outerR) {
          const spiral = Math.sin(dist * 13.5 - 3.0 * ang);
          const ring = Math.cos(dist * 9.0 + 0.5 * Math.cos(4 * ang));
          const rim = dist > outerR - 0.12 ? 1.0 : 0.0;
          let val = 0.52 + 0.28 * spiral + 0.20 * ring + 0.25 * rim;
          if (dist < 0.22) val = 0.85 + 0.15 * Math.cos(dist * 20 - 2 * ang);
          if (val > 0.34 || dist < 0.26) {
            kind = "petal";
            shade = Math.round(Math.max(95, Math.min(255, val * 225)));
          }
        }
      } else if (flowerType === "Sunflower") {
        const petalR = 0.72 + 0.24 * Math.pow(Math.abs(Math.cos(9 * ang)), 1.5);
        if (dist <= 0.34) {
          kind = "center";
          shade = Math.round(115 + 55 * Math.cos(dist * 22));
        } else if (dist <= petalR) {
          kind = "petal";
          shade = Math.round(170 + 75 * Math.abs(Math.cos(9 * ang)));
        }
      } else if (flowerType === "Daisy") {
        const petalR = 0.62 + 0.32 * Math.pow(Math.max(0, Math.cos(7 * ang)), 1.2);
        if (dist <= 0.24) {
          kind = "center";
          shade = 215;
        } else if (dist <= petalR) {
          kind = "petal";
          shade = Math.round(185 + 60 * Math.max(0, Math.cos(7 * ang)));
        }
      } else if (flowerType === "Tulip") {
        // Classic tulip cup silhouette
        if (ny >= -0.78 && ny <= 0.68) {
          const tCup = (ny + 0.78) / 1.46; // 0 top, 1 base
          const halfW = 0.42 + 0.26 * Math.sin(tCup * Math.PI * 0.85);
          const topScallop = ny < -0.25
            ? (-0.52 - 0.24 * Math.abs(Math.cos(nx * 4.5)))
            : -0.8;
          if (Math.abs(nx) <= halfW && ny >= topScallop) {
            kind = "petal";
            const ridge = Math.abs(Math.sin(nx * 5.2));
            shade = Math.round(145 + 95 * ridge);
          }
        }
      } else if (flowerType === "Lotus") {
        // Wide symmetrical layered lotus crown
        const lotusR = 0.65 + 0.28 * Math.pow(Math.abs(Math.sin(4 * ang)), 1.3);
        if (ny <= 0.45 && dist <= lotusR) {
          const layer = Math.cos(dist * 10.0) * 0.5 + 0.5;
          if (layer > 0.22 || dist < 0.30) {
            kind = "petal";
            shade = Math.round(150 + 95 * layer);
          }
        }
      }

      // Stem & 2 leaves for all flowers
      if (kind === null && r > rows * 0.58) {
        const tStem = (r - rows * 0.58) / (rows * 0.42);
        const stemCx = (cols - 1) / 2.0 + Math.sin(tStem * 2.2) * 1.6;
        if (Math.abs(c - stemCx) <= 0.95) {
          kind = "stem";
          shade = 155;
        }
        if (tStem >= 0.20 && tStem <= 0.56) {
          const lx = (c - (stemCx - 6.5)) / 6.2;
          const ly = (r - rows * 0.72) / 3.2;
          const u = lx * 0.82 + ly * 0.57;
          const v = -lx * 0.57 + ly * 0.82;
          if ((u * u) / 1.15 + (v * v) / 0.42 <= 1.0) {
            kind = "leaf";
            shade = Math.abs(v) > 0.15 ? 140 : 195;
          }
        }
        if (tStem >= 0.34 && tStem <= 0.72) {
          const rx = (c - (stemCx + 6.8)) / 6.2;
          const ry = (r - rows * 0.78) / 3.2;
          const u = rx * 0.82 - ry * 0.57;
          const v = rx * 0.57 + ry * 0.82;
          if ((u * u) / 1.15 + (v * v) / 0.42 <= 1.0) {
            kind = "leaf";
            shade = Math.abs(v) > 0.15 ? 140 : 195;
          }
        }
      }

      if (kind !== null) {
        const ch = name[idx % name.length];
        idx++;
        cells.push({
          r,
          c,
          ch,
          kind,
          shade,
          isHairEdge: kind === "petal" && dist > 0.52,
          scatterX: (Math.random() - 0.5) * 64,
          scatterY: (Math.random() - 0.5) * 44 - 12
        });
      }
    }
  }
  return cells;
}

function getFlowerColors(flowerType, kind, shade, colorProgress, t) {
  if (kind === "stem" || kind === "leaf") {
    const tR = Math.round(shade * 0.18);
    const tG = Math.min(255, Math.round(shade * 0.92));
    const tB = Math.round(shade * 0.30);
    return [
      Math.round(shade * (1 - colorProgress) + tR * colorProgress),
      Math.round(shade * (1 - colorProgress) + tG * colorProgress),
      Math.round(shade * (1 - colorProgress) + tB * colorProgress)
    ];
  }
  if (kind === "center") {
    // Dark warm brown for Sunflower, golden yellow for Daisy
    const tR = flowerType === "Daisy" ? 255 : Math.round(shade * 0.55);
    const tG = flowerType === "Daisy" ? 210 : Math.round(shade * 0.30);
    const tB = flowerType === "Daisy" ? 45 : Math.round(shade * 0.12);
    return [
      Math.round(shade * (1 - colorProgress) + tR * colorProgress),
      Math.round(shade * (1 - colorProgress) + tG * colorProgress),
      Math.round(shade * (1 - colorProgress) + tB * colorProgress)
    ];
  }
  // Petal colors per flower
  let tR = 255, tG = 40, tB = 80;
  const pulse = Math.sin(t * 2.2) * 14;
  if (flowerType === "Rose") {
    tR = Math.min(255, Math.round(shade * 1.08 + pulse));
    tG = Math.round(shade * 0.10);
    tB = Math.round(shade * 0.22);
  } else if (flowerType === "Sunflower") {
    tR = Math.min(255, Math.round(shade * 1.05));
    tG = Math.min(255, Math.round(shade * 0.85 + pulse * 0.4));
    tB = Math.round(shade * 0.10);
  } else if (flowerType === "Tulip") {
    tR = Math.min(255, Math.round(shade * 1.05 + pulse * 0.4));
    tG = Math.round(shade * 0.34);
    tB = Math.round(shade * 0.60);
  } else if (flowerType === "Lotus") {
    tR = Math.min(255, Math.round(shade * 1.04));
    tG = Math.min(255, Math.round(shade * 0.58 + pulse * 0.4));
    tB = Math.min(255, Math.round(shade * 0.84));
  } else if (flowerType === "Daisy") {
    tR = Math.min(255, Math.round(shade * 1.02));
    tG = Math.min(255, Math.round(shade * 1.00));
    tB = Math.min(255, Math.round(shade * 0.96));
  }
  return [
    Math.round(shade * (1 - colorProgress) + tR * colorProgress),
    Math.round(shade * (1 - colorProgress) + tG * colorProgress),
    Math.round(shade * (1 - colorProgress) + tB * colorProgress)
  ];
}

function pickRandomPortraitIndex(excludeIndex = -1) {
  if (!brailleData || !brailleData.portraits || brailleData.portraits.length === 0) return -1;
  const count = brailleData.portraits.length;
  if (count === 1) return 0;
  let idx = Math.floor(Math.random() * count);
  if (idx === excludeIndex) {
    idx = (idx + 1 + Math.floor(Math.random() * (count - 1))) % count;
  }
  return idx;
}

function startBrailleScreen(unlockedQuoteText = "", mode = "flower", flowerType = "Rose") {
  stopBrailleAnimation();
  gameCard.classList.add("hidden");
  birthdayCard.classList.add("hidden");
  brailleScreen.classList.remove("hidden");

  const isDroneFinale = mode === "drone_multicolor";
  const isFlower = mode === "flower" || !brailleData || !brailleData.portraits || brailleData.portraits.length === 0;

  if (isFlower) {
    if (brailleFlowerHeading) {
      brailleFlowerHeading.textContent = `This is ${flowerType} flower`;
      brailleFlowerHeading.classList.add("hidden");
    }
    if (revealRealFlowerBtn) {
      revealRealFlowerBtn.classList.add("hidden");
      revealRealFlowerBtn.onclick = () => {
        const rect = revealRealFlowerBtn.getBoundingClientRect();
        triggerBurstAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
        startBrailleScreen(unlockedQuoteText, "image", flowerType);
      };
    }
    if (brailleLoveMsg) brailleLoveMsg.classList.add("hidden");
    if (brailleQuoteText) brailleQuoteText.classList.add("hidden");
    if (brailleLogoutBtn) brailleLogoutBtn.classList.add("hidden");
  } else if (isDroneFinale) {
    if (brailleFlowerHeading) brailleFlowerHeading.classList.add("hidden");
    if (revealRealFlowerBtn) revealRealFlowerBtn.classList.add("hidden");
    if (brailleLoveMsg) {
      brailleLoveMsg.textContent = "Thank you janam ♥";
      brailleLoveMsg.classList.add("hidden");
    }
    if (brailleQuoteText) brailleQuoteText.classList.add("hidden");
    if (brailleLogoutBtn) {
      brailleLogoutBtn.textContent = "Logout / App Band Karo 🌙";
      brailleLogoutBtn.classList.add("hidden");
      brailleLogoutBtn.onclick = exitSanctuary;
    }
  } else {
    if (brailleFlowerHeading) brailleFlowerHeading.classList.add("hidden");
    if (revealRealFlowerBtn) revealRealFlowerBtn.classList.add("hidden");
    if (brailleLoveMsg) {
      brailleLoveMsg.textContent = "I love you Aneeza ♥";
      brailleLoveMsg.classList.add("hidden");
    }
    if (brailleQuoteText) {
      brailleQuoteText.textContent = unlockedQuoteText ? `“${unlockedQuoteText}”` : "";
      brailleQuoteText.classList.add("hidden");
    }
    if (brailleLogoutBtn) {
      brailleLogoutBtn.textContent = "Saad k liye 1 romantic baat likho & Logout 💌🌙";
      brailleLogoutBtn.classList.add("hidden");
      brailleLogoutBtn.onclick = openPostSketchQuoteForSaad;
    }
  }

  let cols = 56;
  let rows = 42;
  let cells = [];

  if (isFlower) {
    cells = buildFlowerCells(flowerType, cols, rows);
  } else {
    const SHADE_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    const portraitIdx = isDroneFinale
      ? pickRandomPortraitIndex(lastSketchPortraitIndex)
      : pickRandomPortraitIndex(-1);
    if (!isDroneFinale) {
      lastSketchPortraitIndex = portraitIdx;
    }
    const portrait = brailleData.portraits[portraitIdx];
    cols = brailleData.cols || 72;
    rows = brailleData.rows || 46;

    const neonPalette = [
      [255, 90, 175],
      [80, 225, 255],
      [255, 215, 90],
      [155, 120, 255],
      [110, 255, 180]
    ];

    for (let r = 0; r < rows; r++) {
      const bRow = portrait.b[r] || "";
      const sRow = portrait.s[r] || "";
      const cRow = (portrait.c && portrait.c[r]) || "";
      for (let c = 0; c < cols; c++) {
        const ch = bRow[c] || "\u2800";
        if (ch === "\u2800") continue;
        const shadeIdx = SHADE_ALPHABET.indexOf(sRow[c] || "A");
        const shade = Math.max(42, Math.round(((shadeIdx >= 0 ? shadeIdx : 20) / 63) * 255));
        const isHairEdge = r < 16 || c < 20 || c > cols - 21;

        let cr = shade, cg = shade, cb = shade;
        if (isDroneFinale && cRow.length >= (c * 2 + 2)) {
          const hi = SHADE_ALPHABET.indexOf(cRow[c * 2]);
          const lo = SHADE_ALPHABET.indexOf(cRow[c * 2 + 1]);
          if (hi >= 0 && lo >= 0) {
            const packed = (hi << 6) | lo;
            cr = Math.min(255, Math.round(((packed >> 8) & 15) * 17 * 1.12));
            cg = Math.min(255, Math.round(((packed >> 4) & 15) * 17 * 1.10));
            cb = Math.min(255, Math.round((packed & 15) * 17 * 1.12));
            const maxC = Math.max(cr, cg, cb, 1);
            if (maxC < 65) {
              const boost = 65 / maxC;
              cr = Math.min(255, Math.round(cr * boost));
              cg = Math.min(255, Math.round(cg * boost));
              cb = Math.min(255, Math.round(cb * boost));
            }
          }
        }

        const droneCol = neonPalette[(r * 7 + c * 3) % neonPalette.length];
        cells.push({
          r,
          c,
          ch,
          kind: "portrait",
          shade,
          cr,
          cg,
          cb,
          droneCol,
          circleAngle: Math.random() * Math.PI * 2,
          circleRadiusFactor: 0.85 + Math.random() * 0.25,
          blastSpreadX: (Math.random() - 0.5) * 220,
          blastSpreadY: (Math.random() - 0.5) * 90,
          isHairEdge,
          scatterX: (Math.random() - 0.5) * 48,
          scatterY: (Math.random() - 0.5) * 34 - 10
        });
      }
    }
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  const maxW = Math.min(window.innerWidth * 0.94, 420);
  const maxH = window.innerHeight * 0.64;
  const cellAspect = isFlower ? 1.45 : 1.72;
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

  const fontSize = Math.max(5.5, cellH * (isFlower ? 0.92 : 0.98));
  const fontSpec = `${isFlower ? "bold " : ""}${fontSize.toFixed(1)}px "Courier New", Consolas, "Segoe UI Symbol", monospace`;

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
  const assemblyDuration = isDroneFinale ? 9200 : 8500;
  const settleDuration = 780;
  const colorShiftDuration = 3200;
  const randomBraille = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏", "⣿", "⠿", "⠛", "⠒"];
  const droneChars = ["•", "✦", "✧", "◈", "⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "★", "♥"];
  const nameLetters = ["A", "n", "e", "e", "z", "a"];
  const harpScale = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50, 1174.66];
  let lastChimeStep = -1;
  let bloomPlayed = false;

  startRomanticPadLoop();

  let lastTime = startTime;

  function renderFrame(now) {
    const elapsed = now - startTime;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const t = elapsed / 1000;

    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, cssW, cssH);

    const colorProgress = isFlower
      ? Math.min(1, Math.max(0, (elapsed - assemblyDuration * 0.85) / colorShiftDuration))
      : 0;

    const glowPulse = 0.11 + 0.08 * Math.sin(t * 1.5);
    const radGrad = ctx.createRadialGradient(
      cssW * 0.5, cssH * 0.44, cssW * 0.06,
      cssW * 0.5, cssH * 0.48, cssW * 0.62
    );
    if (isFlower) {
      radGrad.addColorStop(0, `rgba(255, 90, 145, ${(glowPulse * (1 + colorProgress * 0.45)).toFixed(3)})`);
      radGrad.addColorStop(0.6, `rgba(220, 20, 75, ${(glowPulse * 0.35).toFixed(3)})`);
    } else if (isDroneFinale) {
      radGrad.addColorStop(0, `rgba(120, 190, 255, ${(glowPulse * 1.15).toFixed(3)})`);
      radGrad.addColorStop(0.55, `rgba(255, 80, 175, ${(glowPulse * 0.45).toFixed(3)})`);
    } else {
      radGrad.addColorStop(0, `rgba(255, 70, 155, ${glowPulse.toFixed(3)})`);
      radGrad.addColorStop(0.6, `rgba(255, 42, 112, ${(glowPulse * 0.35).toFixed(3)})`);
    }
    radGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = radGrad;
    ctx.fillRect(0, 0, cssW, cssH);

    const swayProgress = Math.min(1, elapsed / assemblyDuration);
    const swayX = Math.sin(t * 0.85) * 3.0 * swayProgress;
    const swayY = Math.cos(t * 0.6) * 2.0 * swayProgress;

    const revealCount = isDroneFinale ? totalCells : Math.min(totalCells, Math.floor((elapsed / assemblyDuration) * totalCells));
    const pinkPulse = Math.sin(t * 1.8) * 14;

    if (elapsed < assemblyDuration) {
      const chimeStep = Math.floor((elapsed / assemblyDuration) * 28);
      if (chimeStep > lastChimeStep) {
        lastChimeStep = chimeStep;
        playSoftNote(harpScale[chimeStep % harpScale.length], 1.35, 0.09, "triangle");
      }
    } else if (!bloomPlayed) {
      bloomPlayed = true;
      [523.25, 659.25, 783.99, 987.77].forEach((f, idx) => {
        setTimeout(() => playSoftNote(f, 2.8, 0.11, "sine"), idx * 95);
      });
      // Reveal heading & button only after drawing completes
      setTimeout(() => {
        if (isFlower) {
          if (brailleFlowerHeading) brailleFlowerHeading.classList.remove("hidden");
          if (revealRealFlowerBtn) revealRealFlowerBtn.classList.remove("hidden");
        } else if (isDroneFinale) {
          if (brailleLoveMsg) brailleLoveMsg.classList.remove("hidden");
          if (brailleLogoutBtn) brailleLogoutBtn.classList.remove("hidden");
        } else {
          if (brailleLoveMsg) brailleLoveMsg.classList.remove("hidden");
          if (brailleQuoteText) brailleQuoteText.classList.remove("hidden");
          if (brailleLogoutBtn) brailleLogoutBtn.classList.remove("hidden");
        }
      }, 650);
    }

    ctx.font = fontSpec;
    ctx.textBaseline = "top";

    if (isDroneFinale) {
      const pBlast = Math.min(1, elapsed / 1800);
      const pCircle = Math.min(1, Math.max(0, (elapsed - 1600) / 1700));
      const circleCx = cssW * 0.5;
      const circleCy = cssH * 0.36;
      const circleR = Math.min(cssW, cssH) * 0.32;

      for (let i = 0; i < totalCells; i++) {
        const cell = cells[i];
        const targetX = cell.c * cellW + swayX;
        const targetY = cell.r * cellH + swayY;

        const startX = cssW * 0.5;
        const startY = cssH * 0.96;
        const flyTopX = cssW * 0.5 + cell.blastSpreadX;
        const flyTopY = cssH * 0.22 + cell.blastSpreadY;
        const easeBlast = 1 - Math.pow(1 - pBlast, 2.5);
        const bx = startX + (flyTopX - startX) * easeBlast;
        const by = startY + (flyTopY - startY) * easeBlast;

        const ang = cell.circleAngle + t * 1.9;
        const rad = circleR * cell.circleRadiusFactor;
        const cxPos = circleCx + Math.cos(ang) * rad;
        const cyPos = circleCy + Math.sin(ang) * rad;

        const easeCircle = 1 - Math.pow(1 - pCircle, 3);
        let curX = bx + (cxPos - bx) * easeCircle;
        let curY = by + (cyPos - by) * easeCircle;

        const cellMorphStart = 3400 + (i / totalCells) * 4600;
        const mAge = Math.max(0, elapsed - cellMorphStart);
        const pMorph = Math.min(1, mAge / 1100);
        const easeMorph = 1 - Math.pow(1 - pMorph, 3);

        curX = curX + (targetX - curX) * easeMorph;
        curY = curY + (targetY - curY) * easeMorph;

        if (cell.isHairEdge && pMorph >= 1) {
          curX += Math.sin(t * 2.0 + cell.r * 0.28 + cell.c * 0.1) * 1.2;
        }

        const glyph = pMorph < 0.75
          ? droneChars[Math.floor((elapsed * 0.025 + i) % droneChars.length)]
          : cell.ch;

        const rCol = Math.round(cell.droneCol[0] * (1 - easeMorph) + cell.cr * easeMorph);
        const gCol = Math.round(cell.droneCol[1] * (1 - easeMorph) + cell.cg * easeMorph);
        const bCol = Math.round(cell.droneCol[2] * (1 - easeMorph) + cell.cb * easeMorph);

        ctx.fillStyle = `rgb(${rCol},${gCol},${bCol})`;
        ctx.fillText(glyph, curX, curY);
      }
    } else {
      // Render Flower or Left Braille Portrait (Top -> Bottom)
      for (let i = 0; i < revealCount; i++) {
        const cell = cells[i];
        const cellStart = (i / totalCells) * assemblyDuration;
        const age = elapsed - cellStart;
        const p = Math.min(1, Math.max(0, age / settleDuration));
        const ease = 1 - Math.pow(1 - p, 3);

        let drawX = cell.c * cellW + swayX + cell.scatterX * (1 - ease);
        let drawY = cell.r * cellH + swayY + cell.scatterY * (1 - ease);

        if (cell.isHairEdge && p >= 1) {
          drawX += Math.sin(t * 2.0 + cell.r * 0.28 + cell.c * 0.1) * 1.1;
        }

        const glyph = p < 0.72
          ? (isFlower
              ? nameLetters[Math.floor((elapsed * 0.02 + i) % nameLetters.length)]
              : randomBraille[Math.floor((elapsed * 0.03 + i) % randomBraille.length)])
          : cell.ch;

        const g = cell.shade;
        if (isFlower) {
          const [rCol, gCol, bCol] = getFlowerColors(flowerType, cell.kind, g, colorProgress, t);
          ctx.fillStyle = p < 1
            ? `rgba(255, 220, 230, ${(0.45 + 0.55 * p).toFixed(2)})`
            : `rgb(${rCol},${gCol},${bCol})`;
        } else {
          const rCol = Math.min(255, Math.max(40, Math.round(g + pinkPulse * 0.4)));
          const gCol = Math.min(255, Math.max(35, Math.round(g * 0.88)));
          const bCol = Math.min(255, Math.max(40, Math.round(g * 0.94 + pinkPulse * 0.5)));
          ctx.fillStyle = p < 1
            ? `rgba(255, 130, 195, ${(0.45 + 0.55 * p).toFixed(2)})`
            : `rgb(${rCol},${gCol},${bCol})`;
        }

        ctx.fillText(glyph, drawX, drawY);
      }
    }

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

function openPostSketchQuoteForSaad() {
  stopBrailleAnimation();
  brailleScreen.classList.add("hidden");
  gameCard.classList.remove("hidden");
  startPersonalQuestionStage();
}

function pickNextPersonalQuestion() {
  const pool = (desiresData && Array.isArray(desiresData.personal_questions)) ? desiresData.personal_questions : [];
  if (pool.length === 0) return null;

  let used = [];
  try {
    used = JSON.parse(localStorage.getItem(STORAGE_USED_PERSONAL_Q) || "[]");
    if (!Array.isArray(used)) used = [];
  } catch (e) {
    used = [];
  }

  const lastId = used.length > 0 ? used[used.length - 1] : null;
  let eligible = pool.filter(q => !used.includes(q.id));
  if (eligible.length === 0) {
    used = lastId ? [lastId] : [];
    eligible = pool.filter(q => q.id !== lastId);
    if (eligible.length === 0) eligible = pool;
  }

  const picked = getRandom(eligible);
  used.push(picked.id);
  localStorage.setItem(STORAGE_USED_PERSONAL_Q, JSON.stringify(used));
  return picked;
}

function startPersonalQuestionStage() {
  stage1Panel.classList.add("hidden");
  verdictPanel.classList.add("hidden");
  stage2Panel.classList.add("hidden");
  stage3Panel.classList.add("hidden");
  quoteDisplayPanel.classList.add("hidden");
  refusalPanel.classList.add("hidden");

  if (!personalQPanel) {
    startStage2();
    return;
  }

  personalQPanel.classList.remove("hidden");
  pqIntroBox.classList.remove("hidden");
  pqQuestionBox.classList.add("hidden");
  renderHotnessUI();

  if (pqStartBtn) {
    pqStartBtn.onclick = () => {
      const pq = pickNextPersonalQuestion();
      if (!pq) {
        personalQPanel.classList.add("hidden");
        startStage2();
        return;
      }
      renderPersonalQuestion(pq);
    };
  }
}

function renderPersonalQuestion(pq) {
  pqIntroBox.classList.add("hidden");
  pqQuestionBox.classList.remove("hidden");
  pqQuestionText.textContent = pq.question;
  pqOptions.innerHTML = "";
  pqRankOptions.innerHTML = "";

  if (pq.type === "rank" && Array.isArray(pq.items)) {
    pqOptions.classList.add("hidden");
    pqRankBox.classList.remove("hidden");
    pqRankSubmitBtn.classList.add("hidden");

    let rankedOrder = [];

    const renderRankList = () => {
      pqRankOptions.innerHTML = "";
      pq.items.forEach((item) => {
        const rankIdx = rankedOrder.indexOf(item);
        const btn = document.createElement("button");
        btn.className = "option-btn" + (rankIdx >= 0 ? " selected" : "");
        btn.type = "button";
        btn.innerHTML = rankIdx >= 0
          ? `<span>${item}</span> <span class="rank-badge-num">#${rankIdx + 1}</span>`
          : `<span>${item}</span> <span>👆</span>`;
        btn.onclick = () => {
          if (rankIdx >= 0) return;
          rankedOrder.push(item);
          renderRankList();
          if (rankedOrder.length === pq.items.length) {
            pqRankSubmitBtn.classList.remove("hidden");
          }
        };
        pqRankOptions.appendChild(btn);
      });
    };

    renderRankList();

    pqRankResetBtn.onclick = () => {
      rankedOrder = [];
      pqRankSubmitBtn.classList.add("hidden");
      renderRankList();
    };

    pqRankSubmitBtn.onclick = () => {
      const formatted = rankedOrder.map((x, idx) => `#${idx + 1} ${x}`).join(" > ");
      todaysPersonalCategory = pq.category || "intimacy";
      logHerReply(
        "Personal Secret Question (Ranking)",
        pq.question,
        formatted,
        { question_id: pq.id, category: todaysPersonalCategory, ranked_order: rankedOrder }
      );
      const rect = pqRankSubmitBtn.getBoundingClientRect();
      triggerBurstAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
      personalQPanel.classList.add("hidden");
      startStage2();
    };
  } else {
    pqRankBox.classList.add("hidden");
    pqOptions.classList.remove("hidden");
    (pq.options || []).forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.type = "button";
      btn.innerHTML = `<span>${opt}</span> <span>🔥</span>`;
      btn.onclick = () => {
        todaysPersonalCategory = pq.category || "care";
        logHerReply(
          "Personal Secret Question",
          pq.question,
          opt,
          { question_id: pq.id, category: todaysPersonalCategory }
        );
        const rect = btn.getBoundingClientRect();
        triggerBurstAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
        personalQPanel.classList.add("hidden");
        startStage2();
      };
      pqOptions.appendChild(btn);
    });
  }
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
  brailleLogoutBtn.addEventListener("click", openPostSketchQuoteForSaad);
}

logoutBtn.addEventListener("click", exitSanctuary);

reopenPortalBtn.addEventListener("click", () => {
  goodbyeCard.classList.add("hidden");
  openingCard.classList.remove("hidden");
  initOpeningScreen();
  renderHotnessUI();
  check24HourLock();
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

if (reset24hBtn) {
  reset24hBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_LAST_COMPLETED_AT);
    check24HourLock();
    alert("24-hour lock reset ho gaya! Ab app dubara test ki ja sakti hai.");
  });
}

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
