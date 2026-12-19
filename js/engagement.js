// Likes and comments backed by Supabase (PostgREST). No dependencies.
const SUPABASE_URL = "https://todsdhnodpjtldtkwztj.supabase.co";
const SUPABASE_KEY = "sb_publishable_atgP-Sumiq0lXdBum0ji0w_oxAb5SPI";
const VISITOR_KEY = "btwai_visitor_id";
const LIKED_KEY = "btwai_liked_slugs";
const LAST_POST_KEY = "btwai_last_comment_at";
const COOLDOWN_MS = 15000;

function store() {
  try {
    const s = window.localStorage;
    s.getItem(VISITOR_KEY);
    return s;
  } catch {
    return null;
  }
}

function readJson(key, fallback) {
  const s = store();
  if (!s) return fallback;
  try {
    const v = JSON.parse(s.getItem(key) || "null");
    return v == null ? fallback : v;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  const s = store();
  if (!s) return;
  try { s.setItem(key, JSON.stringify(value)); } catch { /* storage full or blocked */ }
}

function visitorId() {
  const s = store();
  let id = s ? s.getItem(VISITOR_KEY) : null;
  if (!id || !/^[A-Za-z0-9_-]{16,64}$/.test(id)) {
    id = (crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join(""));
    if (s) { try { s.setItem(VISITOR_KEY, id); } catch { /* ignore */ } }
  }
  return id;
}

function likedSlugs() {
  const v = readJson(LIKED_KEY, []);
  return Array.isArray(v) ? v : [];
}

async function api(path, options = {}) {
  const res = await fetch(SUPABASE_URL + path, {
    ...options,
    headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json", ...(options.headers || {}) },
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

const rpc = (name, body = {}) => api("/rest/v1/rpc/" + name, { method: "POST", body: JSON.stringify(body) });

function countsMap(rows, key) {
  const map = new Map();
  for (const row of Array.isArray(rows) ? rows : []) map.set(row.project_slug, Number(row[key]) || 0);
  return map;
}

const dateFmt = new Intl.DateTimeFormat("he-IL", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

function formatDate(value) {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "" : dateFmt.format(d);
}

/* ---------- Home page counters ---------- */
async function initHome() {
  const cards = [...document.querySelectorAll("[data-card-slug]")];
  if (!cards.length) return;
  let likes = new Map(), comments = new Map();
  try {
    const [l, c] = await Promise.all([rpc("get_like_counts"), rpc("get_comment_counts")]);
    likes = countsMap(l, "likes_count");
    comments = countsMap(c, "comments_count");
  } catch {
    return; // keep cards clean if counts are unavailable
  }
  for (const card of cards) {
    const slug = card.dataset.cardSlug;
    const body = card.querySelector(".card-body");
    if (!body) continue;
    const row = document.createElement("p");
    row.className = "card-stats";
    const like = document.createElement("span");
    like.className = "card-stat";
    const lh = document.createElement("span");
    lh.setAttribute("aria-hidden", "true");
    lh.textContent = "♥";
    const ln = document.createElement("span");
    ln.textContent = String(likes.get(slug) || 0);
    const ll = document.createElement("span");
    ll.className = "sr-only";
    ll.textContent = " לייקים";
    like.append(lh, ln, ll);
    const com = document.createElement("span");
    com.className = "card-stat";
    const ch = document.createElement("span");
    ch.setAttribute("aria-hidden", "true");
    ch.textContent = "💬";
    const cn = document.createElement("span");
    cn.textContent = String(comments.get(slug) || 0);
    const cl = document.createElement("span");
    cl.className = "sr-only";
    cl.textContent = " תגובות";
    com.append(ch, cn, cl);
    row.append(like, com);
    body.append(row);
  }
}

/* ---------- Project page ---------- */
function renderLike(btn, liked, count) {
  btn.setAttribute("aria-pressed", liked ? "true" : "false");
  btn.classList.toggle("is-liked", liked);
  btn.querySelector(".like-heart").textContent = liked ? "♥" : "♡";
  btn.querySelector(".like-label").textContent = liked ? "אהבתי" : "לייק";
  if (count != null) btn.querySelector(".like-count").textContent = String(count);
}

async function initLike(slug) {
  const btn = document.querySelector("[data-like-button]");
  if (!btn) return;
  let liked = likedSlugs().includes(slug);
  renderLike(btn, liked, null);
  try {
    const counts = countsMap(await rpc("get_like_counts"), "likes_count");
    renderLike(btn, liked, counts.get(slug) || 0);
  } catch {
    renderLike(btn, liked, 0);
  }
  btn.disabled = false;
  let busy = false;
  btn.addEventListener("click", async () => {
    if (busy) return;
    busy = true;
    btn.classList.add("is-busy");
    try {
      const result = await rpc("toggle_project_like", { p_slug: slug, p_visitor_id: visitorId() });
      const r = Array.isArray(result) ? result[0] : result;
      liked = Boolean(r && r.liked);
      const set = new Set(likedSlugs());
      if (liked) set.add(slug); else set.delete(slug);
      writeJson(LIKED_KEY, [...set]);
      renderLike(btn, liked, r && r.count != null ? Number(r.count) : null);
    } catch {
      btn.classList.add("has-error");
      setTimeout(() => btn.classList.remove("has-error"), 1500);
    } finally {
      busy = false;
      btn.classList.remove("is-busy");
    }
  });
}

function commentNode(c) {
  const li = document.createElement("li");
  li.className = "comment";
  const head = document.createElement("p");
  head.className = "comment-head";
  const author = document.createElement("span");
  author.className = "comment-author";
  author.textContent = c.author_name || "אורח";
  const time = document.createElement("time");
  time.className = "comment-date";
  if (c.created_at) time.dateTime = c.created_at;
  time.textContent = formatDate(c.created_at);
  head.append(author, time);
  const body = document.createElement("p");
  body.className = "comment-body";
  body.textContent = c.body || "";
  li.append(head, body);
  return li;
}

async function initComments(slug) {
  const section = document.querySelector("[data-comments]");
  if (!section) return;
  const list = section.querySelector(".comment-list");
  const empty = section.querySelector(".comments-empty");
  const countEl = section.querySelector("[data-comment-count]");
  const form = section.querySelector(".comment-form");
  const status = section.querySelector(".comment-status");
  let count = 0;

  const setCount = (n) => { count = n; if (countEl) countEl.textContent = String(n); };
  const syncEmpty = () => { empty.hidden = list.children.length > 0; };

  try {
    const rows = await api("/rest/v1/project_comments?project_slug=eq." + encodeURIComponent(slug) + "&select=id,author_name,body,created_at&order=created_at.desc");
    for (const c of Array.isArray(rows) ? rows : []) list.append(commentNode(c));
    setCount(Array.isArray(rows) ? rows.length : 0);
  } catch {
    empty.textContent = "לא הצלחנו לטעון את ההערות כרגע. אפשר לנסות שוב מאוחר יותר.";
  }
  syncEmpty();

  if (!form) return;
  const submit = form.querySelector("button[type=submit]");
  const setStatus = (text, kind) => {
    status.textContent = text;
    status.className = "comment-status" + (kind ? " is-" + kind : "");
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const nameInput = form.elements.author_name;
    const bodyInput = form.elements.body;
    const honeypot = form.elements.website;
    if (honeypot && honeypot.value.trim()) {
      setStatus("ההערה נשמרה. תודה!", "ok");
      return;
    }
    const author = nameInput.value.trim();
    const body = bodyInput.value.trim();
    if (!author || !body) {
      setStatus("צריך למלא שם והערה.", "error");
      (!author ? nameInput : bodyInput).focus();
      return;
    }
    const last = Number(readJson(LAST_POST_KEY, 0)) || 0;
    const wait = COOLDOWN_MS - (Date.now() - last);
    if (wait > 0) {
      setStatus("אפשר לשלוח הערה נוספת בעוד " + Math.ceil(wait / 1000) + " שניות.", "error");
      return;
    }
    submit.disabled = true;
    setStatus("שולחים…", "loading");
    try {
      const rows = await api("/rest/v1/project_comments", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify({ project_slug: slug, author_name: author.slice(0, 60), body: body.slice(0, 1200) }),
      });
      const created = Array.isArray(rows) ? rows[0] : rows;
      const node = commentNode(created && created.body != null ? created : { author_name: author, body, created_at: new Date().toISOString() });
      list.prepend(node);
      syncEmpty();
      setCount(count + 1);
      bodyInput.value = "";
      writeJson(LAST_POST_KEY, Date.now());
      setStatus("ההערה נשמרה. תודה!", "ok");
    } catch {
      setStatus("השליחה לא הצליחה. אפשר לנסות שוב בעוד רגע.", "error");
    } finally {
      submit.disabled = false;
    }
  });
}

function initProject() {
  const holder = document.querySelector("[data-project-slug]");
  if (!holder) return;
  const slug = holder.dataset.projectSlug;
  if (!slug) return;
  initLike(slug);
  initComments(slug);
}

if (document.getElementById("grid")) initHome();
else initProject();
