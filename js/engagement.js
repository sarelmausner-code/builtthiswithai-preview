// Likes, 1-5 star ratings, and comments backed by Supabase (PostgREST). No dependencies.
const SUPABASE_URL = "https://todsdhnodpjtldtkwztj.supabase.co";
const SUPABASE_KEY = "sb_publishable_atgP-Sumiq0lXdBum0ji0w_oxAb5SPI";
const VISITOR_KEY = "btwai_visitor_id";
const LIKED_KEY = "btwai_liked_slugs";
const RATINGS_KEY = "btwai_user_ratings";
const LAST_POST_KEY = "btwai_last_comment_at";
const COOLDOWN_MS = 15000;
const MIN_SHOWN = 3;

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

function userRatings() {
  const v = readJson(RATINGS_KEY, {});
  return v && typeof v === "object" && !Array.isArray(v) ? v : {};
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

function ratingsMap(rows) {
  const map = new Map();
  for (const row of Array.isArray(rows) ? rows : []) {
    const count = Number(row.ratings_count) || 0;
    const avg = count > 0 ? Number(row.avg_rating) : 0;
    map.set(row.project_slug, { avg, count });
  }
  return map;
}

function formatAvg(avg) {
  const n = Number(avg);
  if (!Number.isFinite(n) || n <= 0) return "";
  return n.toFixed(1);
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
  const [lRes, cRes, rRes] = await Promise.allSettled([
    rpc("get_like_counts"),
    rpc("get_comment_counts"),
    rpc("get_rating_stats"),
  ]);
  if (lRes.status !== "fulfilled" && cRes.status !== "fulfilled" && rRes.status !== "fulfilled") return;
  const likes = lRes.status === "fulfilled" ? countsMap(lRes.value, "likes_count") : new Map();
  const comments = cRes.status === "fulfilled" ? countsMap(cRes.value, "comments_count") : new Map();
  const ratings = rRes.status === "fulfilled" ? ratingsMap(rRes.value) : new Map();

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

    const r = ratings.get(slug) || { avg: 0, count: 0 };
    const rate = document.createElement("span");
    rate.className = "card-stat card-stat-rating";
    const rs = document.createElement("span");
    rs.className = "card-stat-star";
    rs.setAttribute("aria-hidden", "true");
    rs.textContent = "★";
    const rn = document.createElement("span");
    rn.textContent = r.count > 0 ? `${formatAvg(r.avg)} (${r.count})` : "—";
    const rl = document.createElement("span");
    rl.className = "sr-only";
    rl.textContent = r.count > 0 ? ` דירוג ממוצע ${formatAvg(r.avg)} מתוך 5 מ-${r.count} מדרגים` : " עדיין ללא דירוגים";
    rate.append(rs, rn, rl);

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

    // Low numbers make a young site look empty, so each counter appears only from MIN_SHOWN up.
    if ((likes.get(slug) || 0) >= MIN_SHOWN) row.append(like);
    if (r.count >= MIN_SHOWN) row.append(rate);
    if ((comments.get(slug) || 0) >= MIN_SHOWN) row.append(com);
    if (row.children.length) body.append(row);
  }
}

/* ---------- Project page: Likes ---------- */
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

/* ---------- Project page: 1-5 Star Ratings ---------- */
async function initRating(holder, slug) {
  const box = document.createElement("div");
  box.className = "rating-box";
  box.dataset.ratingBox = "";

  const label = document.createElement("span");
  label.className = "rating-label";
  label.textContent = "דירוג:";

  const group = document.createElement("div");
  group.className = "rating-stars";
  group.setAttribute("role", "radiogroup");
  group.setAttribute("aria-label", "דירוג הפרויקט מ-1 עד 5 כוכבים");

  const buttons = [];
  for (let star = 1; star <= 5; star += 1) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "star-btn";
    btn.dataset.star = String(star);
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", "false");
    btn.setAttribute("aria-label", `דירוג ${star} מתוך 5 כוכבים`);
    btn.textContent = "★";
    btn.disabled = true;
    buttons.push(btn);
    group.append(btn);
  }

  const summary = document.createElement("span");
  summary.className = "rating-summary";
  summary.setAttribute("aria-live", "polite");
  summary.textContent = "טוען…";

  box.append(label, group, summary);
  holder.append(box);

  let myRating = Number(userRatings()[slug]) || 0;
  let avg = 0;
  let count = 0;
  let hoverStar = 0;
  let busy = false;

  const paintStars = () => {
    const active = hoverStar || myRating || Math.round(avg);
    const isUserPreview = hoverStar > 0 || myRating > 0;
    buttons.forEach((btn, idx) => {
      const value = idx + 1;
      btn.classList.toggle("is-filled", value <= active);
      btn.classList.toggle("is-mine", isUserPreview && value <= active);
      btn.setAttribute("aria-checked", value === myRating ? "true" : "false");
    });
  };

  const paintSummary = () => {
    if (count > 0) {
      const base = `${formatAvg(avg)} (${count === 1 ? "דירוג אחד" : `${count} דירוגים`})`;
      summary.textContent = myRating ? `${base} · דירגת ${myRating}★` : base;
    } else {
      summary.textContent = "עדיין ללא דירוגים";
    }
    paintStars();
  };

  try {
    const stats = ratingsMap(await rpc("get_rating_stats"));
    const cur = stats.get(slug);
    if (cur) {
      avg = cur.avg;
      count = cur.count;
    }
  } catch {
    // keep defaults if unavailable
  }

  paintSummary();
  buttons.forEach((btn) => { btn.disabled = false; });

  group.addEventListener("mouseleave", () => {
    hoverStar = 0;
    paintStars();
  });

  buttons.forEach((btn) => {
    const star = Number(btn.dataset.star);
    btn.addEventListener("mouseenter", () => {
      hoverStar = star;
      paintStars();
    });
    btn.addEventListener("focus", () => {
      hoverStar = star;
      paintStars();
    });
    btn.addEventListener("blur", () => {
      hoverStar = 0;
      paintStars();
    });
    btn.addEventListener("click", async () => {
      if (busy) return;
      busy = true;
      box.classList.add("is-busy");
      try {
        const result = await rpc("set_project_rating", {
          p_slug: slug,
          p_visitor_id: visitorId(),
          p_rating: star,
        });
        const r = Array.isArray(result) ? result[0] : result;
        myRating = r && r.rating != null ? Number(r.rating) : star;
        if (r && r.avg_rating != null) avg = Number(r.avg_rating);
        if (r && r.count != null) count = Number(r.count);
        const saved = userRatings();
        saved[slug] = myRating;
        writeJson(RATINGS_KEY, saved);
        hoverStar = 0;
        paintSummary();
      } catch {
        box.classList.add("has-error");
        setTimeout(() => box.classList.remove("has-error"), 1500);
      } finally {
        busy = false;
        box.classList.remove("is-busy");
      }
    });
  });
}

/* ---------- Project page: Comments ---------- */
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
  initRating(holder, slug);
  initComments(slug);
}

if (document.getElementById("grid")) initHome();
else initProject();
