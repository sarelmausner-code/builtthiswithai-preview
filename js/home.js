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

let category = "";

function apply() {
  const needle = query.value.trim().toLowerCase();
  let visible = 0;
  for (const card of cards) {
    const models = JSON.parse(card.dataset.models || "[]");
    const haystack = card.dataset.text || "";
    const ok =
      (!needle || haystack.includes(needle)) &&
      (!category || card.dataset.category === category) &&
      (!model.value || models.includes(model.value)) &&
      (!difficulty.value || card.dataset.difficulty === difficulty.value) &&
      (!time.value || card.dataset.time === time.value);
    card.hidden = !ok;
    if (ok) visible += 1;
  }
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
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    category = chip.dataset.filterCategory || "";
    chips.forEach((item) => item.setAttribute("aria-pressed", item === chip ? "true" : "false"));
    apply();
  });
});
