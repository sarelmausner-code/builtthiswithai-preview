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
    gtag("event", "select_project", {
      project_slug: getProjectSlug(href),
      link_url: href,
      page_path: window.location.pathname,
    });
    return;
  }

  const filterBtn = target.closest("[data-category], [data-filter]");
  if (filterBtn) {
    const category =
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
