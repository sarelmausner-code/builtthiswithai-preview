async function copyText(text) {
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

document.querySelectorAll("[data-copy-target]").forEach((button) => {
  button.addEventListener("click", async () => {
    const node = document.getElementById(button.dataset.copyTarget);
    if (!node) return;
    const text = node.tagName === "SCRIPT" ? JSON.parse(node.textContent) : node.value || node.textContent;
    const ok = await copyText(text);
    const previous = button.textContent;
    button.textContent = ok ? "הועתק" : "לא הצלחנו להעתיק";
    window.setTimeout(() => {
      button.textContent = previous;
    }, 1800);
  });
});

export { copyText };
