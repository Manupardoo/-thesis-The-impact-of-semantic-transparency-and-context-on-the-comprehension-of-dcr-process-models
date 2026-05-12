const PARTICIPANTID = window.PARTICIPANTID ?? null;

// 1 image per notation (ex2/ex3 will be hidden automatically)
const NOTATIONS = [
  { id: 1, name: "Notation 1", examples: ["images/notation1.png"] },
  { id: 2, name: "Notation 2", examples: ["images/notation2.png"] },
  { id: 3, name: "Notation 3", examples: ["images/notation3.png"] },
];

const elProgress = document.getElementById("progress");
const elNotationName = document.getElementById("notationName");
const elErr = document.getElementById("err");
const elNextBtn = document.getElementById("nextBtn");

const elNotationId = document.getElementById("notationid");
const elPid = document.getElementById("participantid");

const img1 = document.getElementById("ex1");
//const img2 = document.getElementById("ex2"); solo es necesario si pongo mas de 1 ejemplo por notación
//const img3 = document.getElementById("ex3");

let idx = 0;

function setExample(imgEl, url) {
  if (!imgEl) return;
  if (url) {
    imgEl.src = url;
    imgEl.style.display = "block";
  } else {
    imgEl.removeAttribute("src");
    imgEl.style.display = "none";
  }
}

function renderScales() {
  document.querySelectorAll(".scale").forEach((scaleEl) => {
    const name = scaleEl.dataset.name;
    scaleEl.innerHTML = "";

    for (let i = 0; i <= 7; i++) {
      const id = `${name}_${i}`;

      const label = document.createElement("label");
      label.className = "opt";
      label.htmlFor = id;

      const input = document.createElement("input");
      input.id = id;
      input.type = "radio";
      input.name = name;
      input.value = String(i);
      input.required = true;

      const span = document.createElement("span");
      span.textContent = String(i);

      label.appendChild(input);
      label.appendChild(span);
      scaleEl.appendChild(label);
    }
  });
}

function loadNotation() {
  const n = NOTATIONS[idx];
  if (!n) return;

  if (elProgress) elProgress.textContent = `Notation ${idx + 1} / ${NOTATIONS.length}`;
  if (elNotationName) elNotationName.textContent = n.name;
  if (elNotationId) elNotationId.value = String(n.id);

  setExample(img1, n.examples?.[0]);
  //setExample(img2, n.examples?.[1]); solo es necesario si pongo mas de 1 ejemplo por notación
  //setExample(img3, n.examples?.[2]);

  const form = document.getElementById("tlxForm");
  if (form) form.reset();
  if (elErr) elErr.textContent = "";
}

function getRadioInt(name) {
  const checked = document.querySelector(`input[name="${name}"]:checked`);
  if (!checked) return null;
  const v = parseInt(checked.value, 10);
  return Number.isNaN(v) ? null : v;
}

async function saveTLX(payload) {
  const res = await fetch("save_response.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.ok) throw new Error(json.error || `Save failed (HTTP ${res.status})`);
  return json;
}

const form = document.getElementById("tlxForm");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (elErr) elErr.textContent = "";

    const payload = {
      participantid: parseInt(elPid?.value ?? "", 10),
      type: "tlx",
      notationid: parseInt(elNotationId?.value ?? "", 10),
      mentaldemand: getRadioInt("mentaldemand"),
      physicaldemand: getRadioInt("physicaldemand"),
      temporaldemand: getRadioInt("temporaldemand"),
      performance: getRadioInt("performance"),
      effort: getRadioInt("effort"),
      frustration: getRadioInt("frustration"),
    };

    for (const k of ["participantid", "notationid"]) {
      if (!Number.isFinite(payload[k])) {
        if (elErr) elErr.textContent = `Missing ${k}.`;
        return;
      }
    }

    for (const k of ["mentaldemand", "physicaldemand", "temporaldemand", "performance", "effort", "frustration"]) {
      if (payload[k] === null) {
        if (elErr) elErr.textContent = "Please answer all TLX questions (0–7).";
        return;
      }
    }

    if (elNextBtn) {
      elNextBtn.disabled = true;
      elNextBtn.textContent = "Saving...";
    }

    try {
      await saveTLX(payload);

      idx += 1;
      if (idx >= NOTATIONS.length) {
        const pid = PARTICIPANTID ?? payload.participantid;
        window.location.href = `finish.php?participantid=${pid}`;
        return;
      }

      loadNotation();
    } catch (err) {
      if (elErr) elErr.textContent = err?.message || "Save failed.";
    } finally {
      if (elNextBtn) {
        elNextBtn.disabled = false;
        elNextBtn.textContent = "Save & Next";
      }
    }
  });
}

renderScales();
loadNotation();
