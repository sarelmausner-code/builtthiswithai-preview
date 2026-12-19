import { parseProjectFile, ParseError } from "./lib/front-matter.js";
import { copyText } from "./copy.js";
import {
  unknownKeys,
  splitList,
  validateSubmission,
  buildPayload,
  normalizeHttpUrl,
} from "./lib/submission.js";
import { categories, difficulties, buildTimes, linkFields } from "./lib/vocab.js";

const config = JSON.parse(document.getElementById("site-client").textContent);
const source = document.getElementById("source");
const sourceFile = document.getElementById("source-file");
const parseButton = document.getElementById("parse-button");
const parseError = document.getElementById("parse-error");
const parseWarnings = document.getElementById("parse-warnings");
const editor = document.getElementById("editor");
const preview = document.getElementById("preview");
const shotInput = document.getElementById("shot-input");
const shotList = document.getElementById("shot-list");
const missing = document.getElementById("missing");
const approve = document.getElementById("approve");
const result = document.getElementById("result");
const payloadView = document.getElementById("payload");
const nameLabel = document.getElementById("name-label");
const linkWrap = document.getElementById("link-fields");

const state = {
  body: "",
  captions: [],
  shots: [],
  payload: null,
};

function value(id) {
  return document.getElementById(id).value;
}

function setList(id, items) {
  document.getElementById(id).value = (items || []).join("\n");
}

function selectedMode() {
  return document.querySelector('input[name="credit_mode"]:checked')?.value || "display_name";
}

function readCard() {
  const card = {
    name: value("f-name").trim(),
    one_liner: value("f-one").trim(),
    what_it_does: value("f-does").trim(),
    problem: value("f-problem").trim(),
    models: splitList(value("f-models")),
    tools: splitList(value("f-tools")),
    category: value("f-category"),
    difficulty: value("f-difficulty"),
    build_time: value("f-time"),
    needs_paid_services: value("f-paid").trim(),
    credit_mode: selectedMode(),
    creator_name: value("f-creator").trim(),
  };
  for (const field of linkFields) {
    const rawVal = document.querySelector(`[data-link="${field.key}"]`).value.trim();
    card[field.key] = field.key === "link_email" ? rawVal : normalizeHttpUrl(rawVal);
    card[`${field.key}_show`] = document.querySelector(`[data-show="${field.key}"]`).checked;
  }
  return card;
}

function consent() {
  return {
    ownership: document.getElementById("c-own").checked,
    publication: document.getElementById("c-pub").checked,
    noSecrets: document.getElementById("c-clean").checked,
  };
}

function shotPayload() {
  return state.shots.map((shot) => ({
    filename: shot.file.name,
    type: shot.file.type || "application/octet-stream",
    bytes: shot.file.size,
    caption: shot.caption,
  }));
}

function syncCreditUi() {
  const anonymous = selectedMode() === "anonymous";
  nameLabel.hidden = anonymous;
  linkWrap.hidden = anonymous;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function drawPreview() {
  const card = readCard();
  preview.replaceChildren();
  const shot = state.shots[0];
  if (shot) {
    const image = document.createElement("img");
    image.src = shot.url;
    image.alt = shot.caption || "";
    preview.append(image);
  } else {
    preview.append(el("div", "no-shot", "התמונה תופיע כאן"));
  }
  const body = el("div", "card-body");
  body.append(el("h2", "", card.name || "שם הפרויקט"));
  body.append(el("p", "", card.one_liner || "משפט הפתיחה"));
  const credit = el("p", "credit");
  if (card.credit_mode === "anonymous") {
    credit.classList.add("credit-anon");
    credit.textContent = "יוצר אנונימי";
  } else if (!card.creator_name) {
    credit.classList.add("credit-pending");
    credit.textContent = "השם שתבחרו";
  } else {
    credit.textContent = card.creator_name;
  }
  if (card.credit_mode !== "anonymous") {
    const links = el("span", "credit-links");
    for (const field of linkFields) {
      if (!card[`${field.key}_show`] || !card[field.key]) continue;
      const anchor = document.createElement("a");
      const rawHref = card[field.key];
      if (field.key === "link_email") {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawHref)) continue;
        anchor.href = `mailto:${rawHref}`;
      } else {
        if (!/^https?:\/\//i.test(rawHref)) continue;
        anchor.href = rawHref;
      }
      anchor.textContent = field.label;
      anchor.rel = "noopener noreferrer";
      anchor.target = "_blank";
      links.append(anchor);
    }
    if (links.childNodes.length) credit.append(links);
  }
  body.append(credit);
  preview.append(body);
  const one = value("f-one");
  document.getElementById("one-count").textContent = `${[...one].length} / 140`;
}

function refreshValidity() {
  const errors = editor.hidden
    ? []
    : validateSubmission({
        card: readCard(),
        body: state.body,
        screenshots: shotPayload(),
        consent: consent(),
      });
  missing.replaceChildren();
  for (const error of errors) {
    missing.append(el("li", "", error));
  }
  approve.disabled = errors.length > 0;
  drawPreview();
}

function renderShots() {
  shotList.replaceChildren();
  state.shots.forEach((shot, index) => {
    const row = el("div", "shot-item");
    const image = document.createElement("img");
    image.src = shot.url;
    image.alt = "";
    const caption = document.createElement("input");
    caption.value = shot.caption;
    caption.maxLength = 140;
    caption.setAttribute("aria-label", `כיתוב לתמונה ${index + 1}`);
    caption.addEventListener("input", () => {
      shot.caption = caption.value;
      refreshValidity();
    });
    const remove = el("button", "btn secondary btn-small", "הסרה");
    remove.type = "button";
    remove.addEventListener("click", () => {
      URL.revokeObjectURL(shot.url);
      state.shots.splice(index, 1);
      renderShots();
      refreshValidity();
    });
    const fields = el("div");
    fields.append(caption, remove);
    row.append(image, fields);
    shotList.append(row);
  });
}

function showWarnings(items) {
  parseWarnings.replaceChildren();
  parseWarnings.hidden = items.length === 0;
  for (const item of items) parseWarnings.append(el("li", "", item));
}

function assignSelect(id, allowed, current) {
  const select = document.getElementById(id);
  if (allowed.includes(current)) {
    select.value = current;
    return "";
  }
  return "ערך לא מהרשימה תוקן ידנית: בחרו מהרשימה.";
}

function applyParsed(text) {
  let parsed;
  try {
    parsed = parseProjectFile(text);
  } catch (error) {
    parseError.hidden = false;
    parseError.textContent = error instanceof ParseError ? error.message : "לא הצלחנו לקרוא את הקובץ";
    return;
  }
  parseError.hidden = true;
  const data = parsed.data;
  const warnings = [];
  const extra = unknownKeys(data);
  if (extra.length) warnings.push(`התעלמנו משדות לא מוכרים: ${extra.join(", ")}`);
  if (data.verification_status || data.verification_score) {
    warnings.push("התעלמנו מסטטוס בדיקה שהיה בקובץ. בהגשה הסטטוס הוא לא נבדק.");
  }
  document.getElementById("f-name").value = String(data.name || "");
  document.getElementById("f-one").value = String(data.one_liner || "");
  document.getElementById("f-does").value = String(data.what_it_does || "");
  document.getElementById("f-problem").value = String(data.problem || "");
  setList("f-models", [].concat(data.models || []));
  setList("f-tools", [].concat(data.tools || []));
  document.getElementById("f-paid").value = String(data.needs_paid_services || "");
  document.getElementById("f-body").value = parsed.body.trim();
  state.body = parsed.body.trim();
  state.captions = [].concat(data.screenshot_captions || []).map(String);
  const categoryNote = assignSelect("f-category", categories, String(data.category || ""));
  const difficultyNote = assignSelect("f-difficulty", difficulties, String(data.difficulty || ""));
  const timeNote = assignSelect("f-time", buildTimes, String(data.build_time || ""));
  [categoryNote, difficultyNote, timeNote].filter(Boolean).forEach((note) => warnings.push(note));
  if (data.credit_mode === "anonymous" || data.credit_mode === "display_name" || data.credit_mode === "full_name") {
    const radio = document.querySelector(`input[name="credit_mode"][value="${data.credit_mode}"]`);
    if (radio) radio.checked = true;
  }
  if (data.creator_name) document.getElementById("f-creator").value = String(data.creator_name);
  for (const field of linkFields) {
    if (!data[field.key]) continue;
    document.querySelector(`[data-link="${field.key}"]`).value = String(data[field.key]);
    document.querySelector(`[data-show="${field.key}"]`).checked = true;
  }
  state.shots.forEach((shot, index) => {
    if (!shot.caption && state.captions[index]) shot.caption = state.captions[index];
  });
  editor.hidden = false;
  result.hidden = true;
  showWarnings(warnings);
  renderShots();
  syncCreditUi();
  refreshValidity();
  editor.scrollIntoView({ behavior: "smooth", block: "start" });
}

parseButton.addEventListener("click", () => applyParsed(source.value));
sourceFile.addEventListener("change", async () => {
  const file = sourceFile.files?.[0];
  if (!file) return;
  source.value = await file.text();
  applyParsed(source.value);
});

shotInput.addEventListener("change", () => {
  const all = [...shotInput.files];
  const files = all.filter((file) => ALLOWED_TYPES[file.type]);
  const room = 4 - state.shots.length;
  const accepted = files.slice(0, Math.max(room, 0));
  const warnings = [];
  if (files.length > accepted.length) warnings.push("אפשר לצרף עד 4 תמונות. השאר לא נוסף.");
  if (all.length > files.length) warnings.push("אפשר לצרף רק תמונות PNG, JPG, WebP או GIF.");
  const big = accepted.filter((file) => file.size > MAX_SHOT_BYTES);
  if (big.length) warnings.push("יש תמונה גדולה מ-5MB. הסירו אותה או בחרו תמונה קטנה יותר.");
  accepted.forEach((file, offset) => {
    const index = state.shots.length;
    state.shots.push({
      file,
      url: URL.createObjectURL(file),
      caption: state.captions[index + offset] || "",
    });
  });
  if (warnings.length) showWarnings(warnings);
  shotInput.value = "";
  renderShots();
  refreshValidity();
});

document.getElementById("card-form").addEventListener("input", () => {
  state.body = value("f-body").trim();
  syncCreditUi();
  refreshValidity();
});
document.getElementById("card-form").addEventListener("change", () => {
  state.body = value("f-body").trim();
  syncCreditUi();
  refreshValidity();
});

const SUPABASE_URL = "https://todsdhnodpjtldtkwztj.supabase.co";
const SUPABASE_KEY = "sb_publishable_atgP-Sumiq0lXdBum0ji0w_oxAb5SPI";
const BUCKET = "submission-screenshots";
const MAX_SHOT_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif" };
const COOLDOWN_MS = 30000;
const LAST_SUBMIT_KEY = "btwai_last_submission_at";
const submitStatus = document.getElementById("submit-status");
const successBox = document.getElementById("submit-success");
const failedBox = document.getElementById("submit-failed");
const failedText = document.getElementById("submit-failed-text");
const backup = document.getElementById("backup");
const approveLabel = "שליחת הפרויקט לבדיקה";

const send = {
  busy: false,
  sent: false,
  uuid: null,
  uploaded: new Map(),
};

function setStatus(text, kind) {
  submitStatus.hidden = !text;
  submitStatus.textContent = text || "";
  submitStatus.className = `submit-status${kind ? ` is-${kind}` : ""}`;
}

function lastSubmitAt() {
  try {
    return Number(localStorage.getItem(LAST_SUBMIT_KEY) || 0);
  } catch {
    return 0;
  }
}

function markSubmitted() {
  try {
    localStorage.setItem(LAST_SUBMIT_KEY, String(Date.now()));
  } catch {
    /* ignore */
  }
}

function shotProblems() {
  const problems = [];
  state.shots.forEach((shot, index) => {
    if (!ALLOWED_TYPES[shot.file.type]) problems.push(`תמונה ${index + 1} אינה מסוג נתמך. אפשר PNG, JPG, WebP או GIF.`);
    else if (shot.file.size > MAX_SHOT_BYTES) problems.push(`תמונה ${index + 1} גדולה מ-5MB.`);
  });
  return problems;
}

function buildCurrentPayload() {
  state.payload = buildPayload({
    brand: config.brandName,
    card: readCard(),
    body: state.body,
    screenshots: shotPayload(),
    consent: consent(),
  });
  payloadView.textContent = JSON.stringify(state.payload, null, 2);
  return state.payload;
}

function authHeaders(extra = {}) {
  return { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, ...extra };
}

async function uploadShots(uuid) {
  const paths = [];
  for (let index = 0; index < state.shots.length; index += 1) {
    const shot = state.shots[index];
    if (send.uploaded.has(shot.file)) {
      paths.push(send.uploaded.get(shot.file));
      continue;
    }
    setStatus(`מעלים תמונה ${index + 1} מתוך ${state.shots.length}...`);
    const ext = ALLOWED_TYPES[shot.file.type];
    const path = `${uuid}/${String(index + 1).padStart(2, "0")}-shot.${ext}`;
    let response;
    try {
      response = await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/${path}`, {
        method: "POST",
        headers: authHeaders({ "Content-Type": shot.file.type, "x-upsert": "false" }),
        body: shot.file,
      });
    } catch {
      throw new Error("אין חיבור לשרת. בדקו את החיבור לאינטרנט ונסו שוב.");
    }
    if (!response.ok && response.status !== 409) {
      if (response.status === 413) throw new Error(`תמונה ${index + 1} גדולה מדי לשרת (עד 5MB).`);
      throw new Error(`העלאת תמונה ${index + 1} נכשלה (קוד ${response.status}).`);
    }
    send.uploaded.set(shot.file, path);
    paths.push(path);
  }
  return paths;
}

async function sendSubmission() {
  if (send.busy) return;
  state.body = value("f-body").trim();
  const errors = validateSubmission({
    card: readCard(),
    body: state.body,
    screenshots: shotPayload(),
    consent: consent(),
  }).concat(shotProblems());
  if (errors.length) {
    refreshValidity();
    missing.replaceChildren();
    for (const error of errors) missing.append(el("li", "", error));
    missing.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  if (send.sent) return;

  const payload = buildCurrentPayload();
  result.hidden = false;
  backup.open = false;

  // Honeypot: bots that fill the hidden field get a quiet fake success, nothing is sent.
  const honeypot = document.getElementById("hp-company");
  if (honeypot && honeypot.value.trim()) {
    showSuccess();
    return;
  }

  const wait = COOLDOWN_MS - (Date.now() - lastSubmitAt());
  if (wait > 0) {
    showFailure(`נשלחה הגשה ממש עכשיו. אפשר לשלוח שוב בעוד ${Math.ceil(wait / 1000)} שניות.`);
    return;
  }

  send.busy = true;
  approve.disabled = true;
  approve.textContent = "שולחים...";
  failedBox.hidden = true;
  successBox.hidden = true;
  setStatus(state.shots.length ? "מעלים את התמונות..." : "שולחים את הפרויקט...");

  try {
    if (!send.uuid) send.uuid = crypto.randomUUID();
    const screenshotPaths = await uploadShots(send.uuid);
    setStatus("שולחים את הפרויקט...");
    const card = payload.card;
    const row = {
      status: "pending",
      project_name: card.name,
      one_liner: card.one_liner,
      creator_label: card.creator_label,
      credit_mode: card.credit_mode,
      category: card.category,
      payload: { ...payload, submission_id: send.uuid, screenshot_paths: screenshotPaths },
      replication_markdown: payload.replication_markdown,
      screenshot_urls: screenshotPaths,
    };
    let response;
    try {
      response = await fetch(`${SUPABASE_URL}/rest/v1/project_submissions`, {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json", Prefer: "return=minimal" }),
        body: JSON.stringify(row),
      });
    } catch {
      throw new Error("אין חיבור לשרת. בדקו את החיבור לאינטרנט ונסו שוב.");
    }
    if (response.status !== 201) {
      throw new Error(`השרת לא קיבל את ההגשה (קוד ${response.status}).`);
    }
    markSubmitted();
    showSuccess();
  } catch (error) {
    showFailure(error && error.message ? error.message : "אירעה שגיאה בשליחה.");
  } finally {
    send.busy = false;
    if (!send.sent) {
      approve.textContent = approveLabel;
      refreshValidity();
    }
  }
}

function showSuccess() {
  send.sent = true;
  setStatus("");
  failedBox.hidden = true;
  successBox.hidden = false;
  backup.open = false;
  result.hidden = false;
  approve.disabled = true;
  approve.textContent = "הפרויקט נשלח";
  for (const field of document.querySelectorAll("#card-form input, #card-form textarea, #card-form select, #shot-input")) {
    field.disabled = true;
  }
  result.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showFailure(message) {
  setStatus("");
  successBox.hidden = true;
  failedText.textContent = message;
  failedBox.hidden = false;
  backup.open = true;
  result.hidden = false;
  result.scrollIntoView({ behavior: "smooth", block: "start" });
}

approve.addEventListener("click", () => {
  sendSubmission();
});

document.getElementById("retry-submit").addEventListener("click", () => {
  sendSubmission();
});

document.getElementById("copy-payload").addEventListener("click", async () => {
  if (!state.payload) return;
  const button = document.getElementById("copy-payload");
  const ok = await copyText(JSON.stringify(state.payload, null, 2));
  const previous = button.textContent;
  button.textContent = ok ? "הועתק" : "לא הצלחנו להעתיק";
  window.setTimeout(() => {
    button.textContent = previous;
  }, 1800);
});

function download(filename, text, type) {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

document.getElementById("download-json").addEventListener("click", () => {
  if (!state.payload) return;
  download("submission.json", JSON.stringify(state.payload, null, 2), "application/json");
});
document.getElementById("download-md").addEventListener("click", () => {
  if (!state.payload) return;
  download("REPLICATION.md", state.payload.replication_markdown, "text/markdown");
});

syncCreditUi();
