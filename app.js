const data = window.studyContent;

const INITIAL_BATCH = 6;
const BATCH_SIZE = 6;
const SKELETON_COUNT = 6;
const LOAD_DELAY_MS = 550;

const state = {
  mode: "All",
  category: "All",
  difficulty: "All",
  search: "",
  filteredItems: [],
  visibleCount: 0,
  isLoading: true,
};

const filters = {
  mode: ["All", ...new Set(data.map((item) => item.mode))],
  category: ["All", ...new Set(data.map((item) => item.category))],
  difficulty: ["All", ...new Set(data.map((item) => item.difficulty))],
};

const modeContainer = document.querySelector("#modeFilters");
const categoryContainer = document.querySelector("#categoryFilters");
const difficultyContainer = document.querySelector("#difficultyFilters");
const searchInput = document.querySelector("#searchInput");
const resultsGrid = document.querySelector("#resultsGrid");
const resultsTitle = document.querySelector("#resultsTitle");
const resultsMeta = document.querySelector("#resultsMeta");
const resultsSentinel = document.querySelector("#resultsSentinel");
const template = document.querySelector("#cardTemplate");
const scrollToggle = document.querySelector("#scrollToggle");

let lazyObserver;

document.querySelector("#conceptCount").textContent = data.filter(
  (item) => item.mode === "Concept"
).length;
document.querySelector("#questionCount").textContent = data.filter(
  (item) => item.mode === "Question"
).length;
document.querySelector("#exerciseCount").textContent = data.filter(
  (item) => item.mode === "Practice"
).length;

function buildChips(container, values, key) {
  container.innerHTML = "";

  values.forEach((value) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `chip ${state[key] === value ? "active" : ""}`;
    button.textContent = value;
    button.addEventListener("click", () => {
      state[key] = value;
      buildAllFilters();
      startLoadingCycle();
    });
    container.appendChild(button);
  });
}

function buildAllFilters() {
  buildChips(modeContainer, filters.mode, "mode");
  buildChips(categoryContainer, filters.category, "category");
  buildChips(difficultyContainer, filters.difficulty, "difficulty");
}

function matches(item) {
  const haystack = [
    item.title,
    item.summary,
    item.category,
    item.whyItMatters,
    item.interviewQuestion,
    ...item.fundamentals,
    ...item.solution,
    ...item.prompts,
  ]
    .join(" ")
    .toLowerCase();

  return (
    (state.mode === "All" || item.mode === state.mode) &&
    (state.category === "All" || item.category === state.category) &&
    (state.difficulty === "All" || item.difficulty === state.difficulty) &&
    haystack.includes(state.search.toLowerCase())
  );
}

function populateList(listNode, values) {
  listNode.innerHTML = "";
  values.forEach((value) => {
    const item = document.createElement("li");
    item.textContent = value;
    listNode.appendChild(item);
  });
}

function updateResultsHeader(count) {
  resultsTitle.textContent =
    state.mode === "All" ? "All learning cards" : `${state.mode} cards`;
  resultsMeta.textContent = `${count} result${count === 1 ? "" : "s"}`;
}

function renderSkeletons() {
  resultsGrid.innerHTML = "";
  updateResultsHeader(data.filter(matches).length);

  for (let index = 0; index < SKELETON_COUNT; index += 1) {
    const skeleton = document.createElement("article");
    skeleton.className = "study-card skeleton-card";
    skeleton.innerHTML = `
      <div class="skeleton-row skeleton-row-short"></div>
      <div class="skeleton-row skeleton-row-title"></div>
      <div class="skeleton-row"></div>
      <div class="skeleton-row skeleton-row-medium"></div>
      <div class="detail-block">
        <div class="skeleton-row skeleton-row-short"></div>
        <div class="skeleton-row"></div>
        <div class="skeleton-row skeleton-row-medium"></div>
      </div>
      <div class="detail-block">
        <div class="skeleton-row skeleton-row-short"></div>
        <div class="skeleton-row"></div>
        <div class="skeleton-row"></div>
        <div class="skeleton-row skeleton-row-medium"></div>
      </div>
    `;
    resultsGrid.appendChild(skeleton);
  }
}

function createEmptyState() {
  const empty = document.createElement("article");
  empty.className = "empty-state";
  empty.innerHTML = `
    <p class="eyebrow">No matches</p>
    <h4>Try widening the filters.</h4>
    <p>Search by concept name, category, or remove one of the active chips.</p>
  `;
  resultsGrid.appendChild(empty);
}

function renderVisibleCards(reset = false) {
  if (reset) {
    resultsGrid.innerHTML = "";
  }

  updateResultsHeader(state.filteredItems.length);

  if (!state.filteredItems.length) {
    createEmptyState();
    resultsSentinel.hidden = true;
    return;
  }

  const currentCount = resultsGrid.querySelectorAll(".study-card").length;
  const nextItems = state.filteredItems.slice(currentCount, state.visibleCount);

  nextItems.forEach((item, index) => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.classList.add("card-enter");
    card.style.animationDelay = `${index * 60}ms`;
    card.querySelector(".mode-badge").textContent = item.mode;
    card.querySelector(".category-pill").textContent = item.category;
    card.querySelector(".difficulty-pill").textContent = item.difficulty;
    card.querySelector(".card-title").textContent = item.title;
    card.querySelector(".card-summary").textContent = item.summary;
    card.querySelector(".card-why").textContent = item.whyItMatters;
    card.querySelector(".card-question").textContent = item.interviewQuestion;

    populateList(card.querySelector(".fundamentals-list"), item.fundamentals);
    populateList(card.querySelector(".solution-list"), item.solution);
    populateList(card.querySelector(".prompts-list"), item.prompts);

    resultsGrid.appendChild(card);
  });

  resultsSentinel.hidden = state.visibleCount >= state.filteredItems.length;
}

function loadNextBatch() {
  if (state.isLoading || state.visibleCount >= state.filteredItems.length) {
    return;
  }

  state.visibleCount = Math.min(
    state.visibleCount + BATCH_SIZE,
    state.filteredItems.length
  );
  renderVisibleCards();
}

function setupLazyObserver() {
  if (lazyObserver) {
    lazyObserver.disconnect();
  }

  lazyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          loadNextBatch();
        }
      });
    },
    {
      rootMargin: "320px 0px",
      threshold: 0.01,
    }
  );

  lazyObserver.observe(resultsSentinel);
}

function startLoadingCycle() {
  state.isLoading = true;
  resultsSentinel.hidden = true;
  renderSkeletons();

  window.setTimeout(() => {
    state.filteredItems = data.filter(matches);
    state.visibleCount = Math.min(INITIAL_BATCH, state.filteredItems.length);
    state.isLoading = false;
    renderVisibleCards(true);
    updateScrollToggle();
  }, LOAD_DELAY_MS);
}

function updateScrollToggle() {
  const scrollTop = window.scrollY;
  const viewportHeight = window.innerHeight;
  const fullHeight = document.documentElement.scrollHeight;
  const nearBottom = scrollTop + viewportHeight >= fullHeight - 120;

  scrollToggle.textContent = nearBottom ? "↑" : "↓";
  scrollToggle.setAttribute(
    "aria-label",
    nearBottom ? "Scroll to top" : "Scroll to bottom"
  );
  scrollToggle.title = nearBottom ? "Scroll to top" : "Scroll to bottom";
  scrollToggle.classList.toggle("scroll-toggle-up", nearBottom);
}

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value.trim();
  startLoadingCycle();
});

scrollToggle.addEventListener("click", () => {
  const goingUp = scrollToggle.textContent === "↑";
  window.scrollTo({
    top: goingUp ? 0 : document.documentElement.scrollHeight,
    behavior: "smooth",
  });
});

window.addEventListener("scroll", updateScrollToggle, { passive: true });
window.addEventListener("resize", updateScrollToggle);

buildAllFilters();
setupLazyObserver();
startLoadingCycle();
