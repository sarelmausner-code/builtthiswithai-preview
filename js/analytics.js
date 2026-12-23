window.dataLayer = window.dataLayer || [];
function gtag() {
  window.dataLayer.push(arguments);
}
window.gtag = gtag;

gtag("js", new Date());
gtag("config", "G-G4M4C44QY7");

function getProjectSlug(pathname) {
  const match = /^\/projects\/([^/]+)/.exec(pathname || window.location.pathname);
  return match ? match[1] : "";
}

const PENDING_KEY = "btwai_pending_events";

function savePendingEvent(name, params) {
  try {
    const list = JSON.parse(sessionStorage.getItem(PENDING_KEY) || "[]");
    list.push({ name, params, ts: Date.now() });
    sessionStorage.setItem(PENDING_KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

function flushPendingEvents() {
  let list = [];
  try {
    list = JSON.parse(sessionStorage.getItem(PENDING_KEY) || "[]");
    sessionStorage.removeItem(PENDING_KEY);
  } catch {
    return;
  }
  if (!Array.isArray(list)) return;
  for (const item of list) {
    if (!item || typeof item.name !== "string") continue;
    if (Date.now() - (item.ts || 0) > 60000) continue;
    gtag("event", item.name, item.params || {});
  }
}

flushPendingEvents();

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  const copyBtn = target.closest("[data-copy-target]");
  if (copyBtn) {
    const copyTarget = copyBtn.getAttribute("data-copy-target") || "";
    gtag("event", "copy_prompt", {
      prompt_target: copyTarget,
      project_slug: getProjectSlug(window.location.pathname) || "submit",
      page_path: window.location.pathname,
    });
    return;
  }

  const cardLink = target.closest('a[href^="/projects/"]');
  if (cardLink) {
    const href = cardLink.getAttribute("href") || "";
    const params = {
      project_slug: getProjectSlug(href),
      link_url: href,
      page_path: window.location.pathname,
    };
    const opensNewTab =
      event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      (cardLink.target && cardLink.target !== "_self") || cardLink.hasAttribute("download");
    if (opensNewTab || event.defaultPrevented) {
      // Current page stays open, so the hit can be sent normally.
      gtag("event", "select_project", params);
      return;
    }
    // Same-tab navigation unloads this page before GA4 sends the queued hit,
    // so remember the event and send it from the next page.
    if (!savePendingEvent("select_project", params)) {
      gtag("event", "select_project", params);
    }
    return;
  }

  const filterBtn = target.closest("[data-filter-category], [data-category].chip, [data-filter]");
  if (filterBtn) {
    const category =
      filterBtn.getAttribute("data-filter-category") ||
      filterBtn.getAttribute("data-category") ||
      filterBtn.getAttribute("data-filter") ||
      filterBtn.textContent.trim();
    gtag("event", "filter_category", {
      category,
      page_path: window.location.pathname,
    });
  }
});

document.addEventListener(
  "toggle",
  (event) => {
    const el = event.target;
    if (el instanceof HTMLDetailsElement && el.classList.contains("prompt-fold") && el.open) {
      gtag("event", "open_prompt", {
        project_slug: getProjectSlug(window.location.pathname),
        page_path: window.location.pathname,
      });
    }
  },
  true
);

async function copyShareUrl(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

const shareTimers = new WeakMap();
const shareLabels = new WeakMap();

async function handleShareCopy(button) {
  const url = button.getAttribute("data-share-url") || "";
  if (!url) return;
  const ok = await copyShareUrl(url);
  if (!shareLabels.has(button)) shareLabels.set(button, button.textContent);
  const original = shareLabels.get(button);
  button.textContent = ok ? "הקישור הועתק" : "לא הצלחנו להעתיק";
  button.classList.toggle("is-copied", ok);
  window.clearTimeout(shareTimers.get(button));
  shareTimers.set(
    button,
    window.setTimeout(() => {
      button.textContent = original;
      button.classList.remove("is-copied");
    }, 1800)
  );
}

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  const shareEl = target.closest("[data-share-method]");
  if (!shareEl) return;
  const method = shareEl.getAttribute("data-share-method") || "";
  if (method === "copy") handleShareCopy(shareEl);
  gtag("event", "share_project", {
    method,
    project_slug: getProjectSlug(window.location.pathname),
    page_path: window.location.pathname,
  });
});
