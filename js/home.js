const grid = document.getElementById("grid");
const cards = [...grid.querySelectorAll(".card")];
const query = document.getElementById("q");
const model = document.getElementById("model");
const difficulty = document.getElementById("difficulty");
const time = document.getElementById("time");
const count = document.getElementById("count");
const empty = document.getElementById("empty");
const chips = [...document.querySelectorAll("[data-filter-category]")];
const form = document.getElementById("filters");
const modelRules = JSON.parse(document.getElementById("model-rules").textContent);

const easy = document.getElementById("easy");

let category = "";

function matchesModel(models, selected) {
  if (!selected) return true;
  if (selected === "אחר") {
    const covered = new Set(Object.entries(modelRules).filter(([key]) => key !== "אחר").flatMap(([, aliases]) => aliases));
    return !models.some((item) => covered.has(item));
  }
  return (modelRules[selected] || [selected]).some((alias) => models.includes(alias));
}

function apply() {
  const needle = query.value.trim().toLowerCase();
  let visible = 0;
  for (const card of cards) {
    const models = JSON.parse(card.dataset.models || "[]");
    const haystack = card.dataset.text || "";
    const ok =
      (!needle || haystack.includes(needle)) &&
      (!category || card.dataset.category === category) &&
      matchesModel(models, model.value) &&
      (!difficulty.value || card.dataset.difficulty === difficulty.value) &&
      (!time.value || card.dataset.time === time.value);
    card.hidden = !ok;
    if (ok) visible += 1;
  }
  easy.setAttribute("aria-pressed", String(difficulty.value === "קל" && time.value === "עד שעה"));
  const filtering = Boolean(needle || category || model.value || difficulty.value || time.value);
  grid.classList.toggle("is-filtering", filtering);
  count.textContent = filtering ? `מוצגים ${visible} מתוך ${cards.length}` : count.dataset.base;
  empty.hidden = visible !== 0;
}

count.dataset.base = count.textContent;
form.addEventListener("submit", (event) => event.preventDefault());
query.addEventListener("input", apply);
model.addEventListener("change", apply);
difficulty.addEventListener("change", apply);
time.addEventListener("change", apply);
easy.addEventListener("click", () => {
  const on = easy.getAttribute("aria-pressed") !== "true";
  difficulty.value = on ? "קל" : "";
  time.value = on ? "עד שעה" : "";
  apply();
});
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    category = chip.dataset.filterCategory || "";
    chips.forEach((item) => item.setAttribute("aria-pressed", item === chip ? "true" : "false"));
    apply();
  });
});
