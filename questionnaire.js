// -------------------- ITEMS --------------------
const CLOSED_ITEMS = [
  { itemId: "C01_1", notation: "Condition01", image: "images/condition_01.svg", statement: "Before \"Heat piece OJX\" can be done  \"Fix piece TQS\" should have been done at least once in the past." },
  { itemId: "C01_2", notation: "Condition01", image: "images/Condition_01_False.svg", statement: "Before \"Assemble piece QDB\" can be done  \"Install piece OSG\" should have been done at least once in the past." },
  
  { itemId: "C02_1", notation: "Condition02", image: "images/condition_02.svg", statement: "Before \"Heat piece OJX\" can be done  \"Fix piece TQS\" should have been done at least once in the past." },
  { itemId: "C02_2", notation: "Condition02", image: "images/Condition_02_False.svg", statement: "Before \"Assemble piece QDB\" can be done  \"Install piece OSG\" should have been done at least once in the past." },
 

  { itemId: "C03_1", notation: "Condition03", image: "images/condition_03.svg", statement: "Before \"Heat piece OJX\" can be done  \"Fix piece TQS\" should have been done at least once in the past." },
  { itemId: "C03_2", notation: "Condition03", image: "images/Condition_03_False.svg", statement: "Before \"Assemble piece QDB\" can be done  \"Install piece OSG\" should have been done at least once in the past." },
 

  { itemId: "R01_1", notation: "Response01", image: "images/response_01.svg", statement: "After \"Lift piece AVT\" is done, \"Bend piece ICL\" becomes required (i.e., pending) and must be done before the process can finish." },
  { itemId: "R01_2", notation: "Response01", image: "images/Response_01_False.svg", statement: "After \"Design piece PKQ\" is done, \"Build piece RMY\" becomes required (i.e., pending) and must be done before the process can finish." },


  { itemId: "R02_1", notation: "Response02", image: "images/response_02.svg", statement: "After \"Lift piece AVT\" is done, \"Bend piece ICL\" becomes required (i.e., pending) and must be done before the process can finish." },
  { itemId: "R02_2", notation: "Response02", image: "images/Response_02_False.svg", statement: "After \"Design piece PKQ\" is done, \"Build piece RMY\" becomes required (i.e., pending) and must be done before the process can finish." },


  { itemId: "R03_1", notation: "Response03", image: "images/response_03.svg", statement: "After \"Lift piece AVT\" is done, \"Bend piece ICL\" becomes required (i.e., pending) and must be done before the process can finish." },
  { itemId: "R03_2", notation: "Response03", image: "images/Response_03_False.svg", statement: "After \"Design piece PKQ\" is done, \"Build piece RMY\" becomes required (i.e., pending) and must be done before the process can finish." },


  { itemId: "I01_1", notation: "Include01", image: "images/Include_01.svg", statement: "When \"Test piece DCA\" is done, \"Cut piece LVO\" is added to the process." },
  { itemId: "I01_2", notation: "Include01", image: "images/Include_01_False.svg", statement: "When \"Inspect piece VLD\" is done, \"Upgrade piece YPB\" is added to the process." },


  { itemId: "I02_1", notation: "Include02", image: "images/Include_02.svg", statement: "When \"Test piece DCA\" is done, \"Cut piece LVO\" is added to the process." },
  { itemId: "I02_2", notation: "Include02", image: "images/Include_02_False.svg", statement: "When \"Inspect piece VLD\" is done, \"Upgrade piece YPB\" is added to the process." },


  { itemId: "I03_1", notation: "Include03", image: "images/Include_03.svg", statement: "When \"Test piece DCA\" is done, \"Cut piece LVO\" is added to the process." },
  { itemId: "I03_2", notation: "Include03", image: "images/Include_03_False.svg", statement: "When \"Inspect piece VLD\" is done, \"Upgrade piece YPB\" is added to the process." },


  { itemId: "E01_1", notation: "Exclude01", image: "images/Exclude_01.svg", statement: "When \"Paint piece JMF\" is done, \"Move piece KBI\" is removed from the process." },
  { itemId: "E01_2", notation: "Exclude01", image: "images/Exclude_01_False.svg", statement: "When \"Measure piece HLK\" is done, \"Break piece ADE\" is removed from the process." },


  { itemId: "E02_1", notation: "Exclude02", image: "images/Exclude_02.svg", statement: "When \"Paint piece JMF\" is done, \"Move piece KBI\" is removed from the process." },
  { itemId: "E02_2", notation: "Exclude02", image: "images/Exclude_02_False.svg", statement: "When \"Measure piece HLK\" is done, \"Break piece ADE\" is removed from the process." },


  { itemId: "E03_1", notation: "Exclude03", image: "images/Exclude_03.svg", statement: "When \"Paint piece JMF\" is done, \"Move piece KBI\" is removed from the process." },
  { itemId: "E03_2", notation: "Exclude03", image: "images/Exclude_03_False.svg", statement: "When \"Measure piece HLK\" is done, \"Break piece ADE\" is removed from the process." },
  

  { itemId: "M01_1", notation: "Milestone01", image: "images/milestone_01.svg", statement: "While \"Fold piece NVC\" is required to be done (i.e., pending), \"Cool piece XSJ\" is blocked from execution." },
  { itemId: "M01_2", notation: "Milestone01", image: "images/Milestone_01_False.svg", statement: "While \"Connect piece ZCR\" is required to be done (i.e., pending), \"Analyze piece TXE\" is blocked from execution." },
  
  { itemId: "M02_1", notation: "Milestone02", image: "images/milestone_02.svg", statement: "While \"Fold piece NVC\" is required to be done (i.e., pending), \"Cool piece XSJ\" is blocked from execution." },
  { itemId: "M02_2", notation: "Milestone02", image: "images/Milestone_02_False.svg", statement: "While \"Connect piece ZCR\" is required to be done (i.e., pending), \"Analyze piece TXE\" is blocked from execution." },
  

  { itemId: "M03_1", notation: "Milestone03", image: "images/milestone_03.svg", statement: "While \"Fold piece NVC\" is required to be done (i.e., pending), \"Cool piece XSJ\" is blocked from execution." },
  { itemId: "M03_2", notation: "Milestone03", image: "images/Milestone_03_False.svg", statement: "While \"Connect piece ZCR\" is required to be done (i.e., pending), \"Analyze piece TXE\" is blocked from execution." },
];



/* =========================
   2) STATE + CONFIG
========================= */

let shuffledItems  = [];
let idx            = 0;
let t0             = performance.now();
let currentAnswer  = null;
let answeredCount  = 0;
let currentScreen  = "screen1";

const BREAK_AFTER_ANSWERED = 15;
const BREAK_MS             = 5 * 60 * 1000;

let breakDone    = false;
let isInBreak    = false;
let breakTimerId = null;
let breakEndAt   = null;

const PARTICIPANTID =
  window.PARTICIPANTID ??
  window.PARTICIPANT_ID ??
  window.participantid ??
  null;

const MARKER_BASE = "http://127.0.0.1:8008/mark";

function sendMarker(eventName, item, extra = {}) {
  const qid = item?.itemId ?? `idx_${idx}`;
  const url =
    `${MARKER_BASE}?event=${encodeURIComponent(eventName)}` +
    `&qid=${encodeURIComponent(qid)}` +
    `&pid=${encodeURIComponent(PARTICIPANTID ?? "")}` +
    `&idx=${encodeURIComponent(idx)}` +
    `&answeredCount=${encodeURIComponent(answeredCount)}`;
  fetch(url, { mode: "no-cors" }).catch(() => {});
}

/* =========================
   3) ELEMENTS
========================= */

const elProgress       = document.getElementById("progress");
const elScreen1        = document.getElementById("screen1");
const elScreen2        = document.getElementById("screen2");
const elImg            = document.getElementById("graphImg");
const elImg2           = document.getElementById("graphImg2");
const elStatement      = document.getElementById("statement");
const elClosedButtons  = document.getElementById("closedButtons");
const elContinueBtn2   = document.getElementById("continueToGraphBtn");
const elDifficultyWrap = document.getElementById("difficultyWrap");
const elNextBtn        = document.getElementById("nextBtn");
const elStatus         = document.getElementById("status");

let elBreakWrap        = document.getElementById("breakWrap");
let elBreakText        = document.getElementById("breakText");
let elContinueBreakBtn = document.getElementById("continueBtn");
let t0_screen2 = 0; // timestamp when participant moves to screen 2


/* =========================
   4) HELPERS
========================= */

function shuffleArray(array) {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function setProgress() {
  if (elProgress) elProgress.textContent = `${idx + 1} / ${shuffledItems.length}`;
}

function getDifficultyValue() {
  const checked = document.querySelector('input[name="difficulty"]:checked');
  return checked ? parseInt(checked.value, 10) : null;
}

function resetInputsForNewQuestion() {
  currentAnswer = null;
  currentScreen = "screen1";

  document.querySelectorAll('input[name="difficulty"]').forEach(r => (r.checked = false));
  document.querySelectorAll("#closedButtons .btn").forEach(b => b.classList.remove("selected"));

  if (elNextBtn)      elNextBtn.disabled      = true;
  if (elContinueBtn2) elContinueBtn2.disabled = true;
  if (elStatus)       elStatus.textContent    = "";
}

/* =========================
   5) SCREEN SWITCHING
========================= */

function showScreen1(item) {
  currentScreen = "screen1";

  if (elScreen1) elScreen1.style.display = "";
  if (elScreen2) elScreen2.style.display = "none";

  if (elImg)       elImg.src               = item.image;
  if (elStatement) elStatement.textContent = item.statement;

  if (elContinueBtn2) elContinueBtn2.disabled = true;
  if (elNextBtn)      elNextBtn.disabled      = true;

  sendMarker("screen1_start", item);
}

function showScreen2(item) {
  currentScreen = "screen2";
  t0_screen2 = performance.now();

  if (elScreen1) elScreen1.style.display = "none";
  if (elScreen2) elScreen2.style.display = "";

  if (elImg2) elImg2.src = item.image;

  if (elNextBtn) elNextBtn.disabled = true;

  sendMarker("screen2_start", item);
}

/* =========================
   6) BREAK UI
========================= */

function ensureBreakUI() {
  elBreakWrap        = document.getElementById("breakWrap");
  elBreakText        = document.getElementById("breakText");
  elContinueBreakBtn = document.getElementById("continueBtn");

  if (elContinueBreakBtn && elContinueBreakBtn.dataset.bound !== "1") {
    elContinueBreakBtn.dataset.bound = "1";
    elContinueBreakBtn.type = "button";
    elContinueBreakBtn.addEventListener("click", e => {
      e.preventDefault();
      endBreakAndResume();
    });
  }
}

function setBreakUIVisible(visible) {
  ensureBreakUI();
  if (elBreakWrap) elBreakWrap.style.display = visible ? "block" : "none";
}

function hideAllScreens() {
  if (elScreen1) elScreen1.style.display = "none";
  if (elScreen2) elScreen2.style.display = "none";
}

function clearBreakTimers() {
  if (breakTimerId) clearInterval(breakTimerId);
  breakTimerId = null;
}

/* =========================
   7) FLOW
========================= */

function showItem() {
  const item = shuffledItems[idx];

  if (!item) {
    window.location.href = PARTICIPANTID
      ? `finish.php?participantid=${encodeURIComponent(PARTICIPANTID)}`
      : "finish.php";
    return;
  }

  setBreakUIVisible(false);
  setProgress();
  t0 = performance.now();
  resetInputsForNewQuestion();
  sendMarker("question_start", item, { notation: item.notation });
  showScreen1(item);
}

function showBreak() {
  ensureBreakUI();
  isInBreak = true;
  breakDone = true;
  hideAllScreens();
  setBreakUIVisible(true);
  clearBreakTimers();
  if (elBreakText)        elBreakText.textContent        = "You can take a short break. Click Continue when ready.";
  if (elContinueBreakBtn) elContinueBreakBtn.disabled    = false;
}

function endBreakAndResume() {
  isInBreak = false;
  clearBreakTimers();
  setBreakUIVisible(false);
  showItem();
}

/* =========================
   8) SERVER SAVE
========================= */

async function save(payload) {
  const res = await fetch("save_response.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.ok) throw new Error(json.error || "Save failed");
  return json;
}

/* =========================
   9) EVENTS
========================= */

// True / False / IDK — enables Continue button
document.querySelectorAll("#closedButtons .btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (isInBreak) return;
    currentAnswer = btn.dataset.answer;
    document.querySelectorAll("#closedButtons .btn").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    if (elContinueBtn2) elContinueBtn2.disabled = false;
  });
});

// Continue → go to screen 2
if (elContinueBtn2) {
  elContinueBtn2.addEventListener("click", () => {
    if (elContinueBtn2.disabled || isInBreak) return;
    showScreen2(shuffledItems[idx]);
  });
}

// Difficulty radios — enables Next Question button
document.querySelectorAll('input[name="difficulty"]').forEach(r => {
  r.addEventListener("change", () => {
    if (elNextBtn) elNextBtn.disabled = false;
  });
});

// Next Question — save + advance
if (elNextBtn) {
  elNextBtn.addEventListener("click", async () => {
    if (elNextBtn.disabled || isInBreak) return;

    const item       = shuffledItems[idx];
    sendMarker("question_end", item);
    const rt         = Math.round(performance.now() - t0);
    const difficulty = getDifficultyValue();

    const payload = {
  type:          "closed",
  participantid: PARTICIPANTID,
  itemid:        item.itemId,
  notation:      item.notation,
  imagepath:     item.image,
  statementtext: item.statement,
  answer:        currentAnswer,
  difficulty,
  rtms:          rt,
  rt_screen1_ms: Math.round(t0_screen2 - t0),        // ← time on screen 1
  rt_screen2_ms: Math.round(performance.now() - t0_screen2), // ← time on screen 2
};


    if (elStatus) elStatus.textContent = "Saving...";

    try {
      await save(payload);
      answeredCount += 1;
      idx           += 1;
      if (elStatus) elStatus.textContent = "";

      const moreItemsLeft = idx < shuffledItems.length;
      if (!breakDone && moreItemsLeft && answeredCount >= BREAK_AFTER_ANSWERED) {
        showBreak();
      } else {
        showItem();
      }
    } catch (e) {
      if (elStatus) elStatus.textContent = "Server save failed.";
    }
  });
}

/* =========================
   10) INIT
========================= */

(function init() {
  if (!Array.isArray(CLOSED_ITEMS) || CLOSED_ITEMS.length === 0) {
    if (elStatus) elStatus.textContent = "No items loaded.";
    return;
  }

  ensureBreakUI();
  setBreakUIVisible(false);

  shuffledItems = shuffleArray(CLOSED_ITEMS);
  idx           = 0;
  answeredCount = 0;
  breakDone     = false;
  isInBreak     = false;

  showItem();
})();
