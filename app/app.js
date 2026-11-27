// NusaLens app: a hash-router single-page site. Every page is rendered
// from data.js, so every link works and every control does what it says.
// Routes: #/ (overview) · #/topic/<id> · #/indicators (search, filter,
// sort) · #/indicator/<id> (detail) · #/sources.

import { SITE, TOPICS, INDICATORS, topicOf, indicatorById, indicatorsOf } from "./data.js";
import { renderTrend } from "./charts.js";

const root = document.getElementById("app");

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function topicLink(t) {
  return `<a class="topic-chip" href="#/topic/${t.id}"><span class="dot" style="background:${t.accent}"></span>${esc(t.title)}</a>`;
}

function indicatorCard(x) {
  const t = topicOf(x.topic);
  return `<a class="card" href="#/indicator/${x.id}">
    <span class="card-topic" style="color:${t.accent}">${esc(t.title)} · ${x.year}</span>
    <span class="card-name">${esc(x.name)}</span>
    <span class="card-value">${esc(x.value)}</span>
    <span class="card-unit">${esc(x.unit)}</span>
    <span class="card-note">${esc(x.note || "")}</span>
  </a>`;
}

function sourceLine(x) {
  return `<p class="source">Source: ${esc(x.source)} · ${x.year}</p>`;
}

function sectionHead(title, sub) {
  return `<div class="section-head"><h2>${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ""}</div>`;
}

// ---- Overview ----
function renderHome() {
  const headline = [
    "population-2024",
    "gdp-nominal-2024",
    "gdp-growth-2024",
    "inflation-dec-2024",
    "unemployment-aug-2024",
    "poverty-mar-2024",
    "hdi-2024",
    "gini-mar-2024",
  ]
    .map((id) => indicatorById(id))
    .filter(Boolean);
  const gdp = indicatorById("gdp-nominal-2024");
  const poverty = indicatorById("poverty-mar-2024");
  const hdi = indicatorById("hdi-2024");
  return `
  <section class="hero">
    <p class="eyebrow">BPS — Statistics Indonesia · Updated ${esc(SITE.updated)}</p>
    <h1>Indonesia in numbers,<br>plainly told.</h1>
    <p class="lede">The country's population, economy, prices, jobs, poverty and human
    development — 24 real indicators, each with its source and year, free to
    explore. No account, no tracking, no network calls: everything on this
    page lives in the site itself.</p>
    <div class="hero-actions">
      <a class="btn primary" href="#/indicators">Browse all 24 indicators</a>
      <a class="btn" href="#/topic/economy">See the economy</a>
    </div>
  </section>

  <section>
    ${sectionHead("Headline indicators", "The eight numbers that sum up Indonesia today. Tap any card for its definition, trend and source.")}
    <div class="card-grid">${headline.map(indicatorCard).join("")}</div>
  </section>

  <section>
    ${sectionHead("Explore by topic", "Six topics, each with its own page, charts and figures.")}
    <div class="topic-grid">
      ${TOPICS.map(
        (t) => `<a class="topic-card" href="#/topic/${t.id}">
          <span class="topic-bar" style="background:${t.accent}"></span>
          <span class="topic-title">${esc(t.title)}</span>
          <span class="topic-blurb">${esc(t.blurb)}</span>
          <span class="topic-count">${indicatorsOf(t.id).length} indicators →</span>
        </a>`,
      ).join("")}
    </div>
  </section>

  <section>
    ${sectionHead("Three stories in the data", "What the newest releases actually say.")}
    <div class="story-grid">
      <article class="story">
        <h3>The economy keeps growing past 5%</h3>
        <div class="chart-wrap">${renderTrend(gdp.trend, topicOf("economy").accent)}</div>
        <p>Nominal GDP rose from Rp19,588.5 trillion in 2022 to Rp22,139.0 trillion
        in 2024, and Rp23,821.1 trillion in 2025 — real growth of 5.03% in 2024
        and 5.11% in 2025. ${sourceLine(gdp)}</p>
        <a href="#/topic/economy">Economy in full →</a>
      </article>
      <article class="story">
        <h3>Poverty falls to a five-year low</h3>
        <div class="chart-wrap">${renderTrend(poverty.trend, topicOf("poverty").accent)}</div>
        <p>The poverty rate fell to 9.03% in March 2024 — 25.22 million people — down
        from 10.14% in the pandemic year of 2021. The urban rate is lower still,
        at 7.09%. ${sourceLine(poverty)}</p>
        <a href="#/topic/poverty">Poverty &amp; inequality in full →</a>
      </article>
      <article class="story">
        <h3>Human development reaches 75.02</h3>
        <div class="chart-wrap">${renderTrend(hdi.trend, topicOf("human").accent)}</div>
        <p>Life expectancy is 74.15 years, expected schooling 13.21 years, mean
        schooling 8.85 years. Together they lift the Human Development Index to
        75.02 in 2024 — and 75.90 in 2025. ${sourceLine(hdi)}</p>
        <a href="#/topic/human">Human development in full →</a>
      </article>
    </div>
  </section>

  <section class="sources-strip">
    <p><strong>Where the numbers come from.</strong> Every figure on this site is
    from BPS — Statistics Indonesia (with the Dukcapil civil registry for one
    population count), and every page names its source and year.
    <a href="#/sources">See all sources and methods →</a></p>
  </section>`;
}

// ---- Topic page ----
function renderTopic(id) {
  const t = topicOf(id);
  if (!t) return renderNotFound();
  const items = indicatorsOf(id);
  const withTrend = items.filter((x) => x.trend);
  const charts = withTrend
    .map(
      (x) => `<article class="story">
        <h3>${esc(x.name)} — ${esc(x.value)}</h3>
        <div class="chart-wrap">${renderTrend(x.trend, t.accent)}</div>
        <p>${esc(x.trend.note)}</p>
        <a href="#/indicator/${x.id}">About this indicator →</a>
      </article>`,
    )
    .join("");
  return `
  <nav class="crumbs"><a href="#/">Home</a> › ${esc(t.title)}</nav>
  <section class="topic-hero" style="border-top-color:${t.accent}">
    <h1>${esc(t.title)}</h1>
    <p class="lede">${esc(t.blurb)}</p>
    <p class="meta">${items.length} indicators · Sources: BPS — Statistics Indonesia</p>
  </section>
  <section>
    ${sectionHead("Key figures", "Every figure with its year. Tap a card for the full story.")}
    <div class="card-grid">${items.map(indicatorCard).join("")}</div>
  </section>
  ${charts ? `<section>${sectionHead("Trends", "The series behind the headlines.")}<div class="story-grid">${charts}</div></section>` : ""}
  <section class="sources-strip">
    <p><strong>Next:</strong> ${TOPICS.map((x) => `<a href="#/topic/${x.id}">${esc(x.title)}</a>`).join(" · ")}</p>
  </section>`;
}

// ---- Browse all indicators: search, filter by topic, sort ----
let browseState = { q: "", topic: "all", sort: "name" };

function renderIndicators() {
  const q = browseState.q.trim().toLowerCase();
  let list = INDICATORS.filter((x) => {
    if (browseState.topic !== "all" && x.topic !== browseState.topic) return false;
    if (!q) return true;
    return (
      x.name.toLowerCase().includes(q) ||
      x.value.toLowerCase().includes(q) ||
      x.definition.toLowerCase().includes(q) ||
      topicOf(x.topic).title.toLowerCase().includes(q)
    );
  });
  const sorts = {
    name: (a, b) => a.name.localeCompare(b.name),
    value: (a, b) => b.num - a.num,
    year: (a, b) => b.year - a.year || a.name.localeCompare(b.name),
  };
  list = list.slice().sort(sorts[browseState.sort] || sorts.name);
  const chips = [{ id: "all", title: "All topics" }, ...TOPICS]
    .map(
      (t) =>
        `<button class="chip${browseState.topic === t.id ? " active" : ""}" data-topic="${t.id}">${esc(t.title)}</button>`,
    )
    .join("");
  const rows = list
    .map(
      (x) => `<tr>
        <td><a href="#/indicator/${x.id}">${esc(x.name)}</a></td>
        <td><strong>${esc(x.value)}</strong></td>
        <td>${esc(x.unit)}</td>
        <td>${esc(topicOf(x.topic).title)}</td>
        <td>${x.year}</td>
      </tr>`,
    )
    .join("");
  return `
  <nav class="crumbs"><a href="#/">Home</a> › All indicators</nav>
  <h1>All indicators</h1>
  <p class="lede">${INDICATORS.length} figures, each with its source and year. Search by name or
  value, filter by topic, sort by name, value or year.</p>
  <div class="browse-bar">
    <input id="q" type="search" placeholder="Search indicators — try “poverty”, “GDP”, “schooling”…" value="${esc(browseState.q)}" aria-label="Search indicators">
    <select id="sort" aria-label="Sort indicators">
      <option value="name"${browseState.sort === "name" ? " selected" : ""}>Sort: name A–Z</option>
      <option value="value"${browseState.sort === "value" ? " selected" : ""}>Sort: largest value first</option>
      <option value="year"${browseState.sort === "year" ? " selected" : ""}>Sort: newest year first</option>
    </select>
  </div>
  <div class="chips">${chips}</div>
  <p class="meta" id="count">${list.length} of ${INDICATORS.length} indicators shown</p>
  <div class="table-wrap"><table class="data-table">
    <thead><tr><th>Indicator</th><th>Value</th><th>Unit</th><th>Topic</th><th>Year</th></tr></thead>
    <tbody>${rows || `<tr><td colspan="5">No indicator matches “${esc(browseState.q)}”. Try another word.</td></tr>`}</tbody>
  </table></div>
  <p class="source">Sources: BPS — Statistics Indonesia (one population count: Dukcapil). See <a href="#/sources">sources and methods</a>.</p>`;
}

function bindIndicators() {
  const q = document.getElementById("q");
  const sort = document.getElementById("sort");
  if (q) {
    q.addEventListener("input", () => {
      browseState.q = q.value;
      rerender(true);
      const nq = document.getElementById("q");
      if (nq) {
        nq.focus();
        nq.setSelectionRange(nq.value.length, nq.value.length);
      }
    });
  }
  if (sort) sort.addEventListener("change", () => {
    browseState.sort = sort.value;
    rerender(false);
  });
  document.querySelectorAll("[data-topic]").forEach((b) =>
    b.addEventListener("click", () => {
      browseState.topic = b.dataset.topic;
      rerender(false);
    }),
  );
}

// ---- Indicator detail ----
function renderDetail(id) {
  const x = indicatorById(id);
  if (!x) return renderNotFound();
  const t = topicOf(x.topic);
  const related = indicatorsOf(x.topic)
    .filter((y) => y.id !== x.id)
    .slice(0, 4);
  return `
  <nav class="crumbs"><a href="#/">Home</a> › <a href="#/topic/${t.id}">${esc(t.title)}</a> › ${esc(x.name)}</nav>
  <section class="detail-hero" style="border-top-color:${t.accent}">
    <p class="eyebrow">${esc(t.title)} · ${x.year}</p>
    <h1>${esc(x.name)}</h1>
    <p class="big-value">${esc(x.value)}</p>
    <p class="big-unit">${esc(x.unit)}</p>
    <p class="lede">${esc(x.definition)}</p>
    ${x.note ? `<p class="note-line">${esc(x.note)}</p>` : ""}
    ${sourceLine(x)}
  </section>
  ${x.trend ? `<section>${sectionHead("Trend", x.trend.note)}<div class="chart-wrap wide">${renderTrend(x.trend, t.accent)}</div></section>` : ""}
  <section>
    ${sectionHead("More from " + t.title, "Other figures in the same topic.")}
    <div class="card-grid">${related.map(indicatorCard).join("")}</div>
    <p><a href="#/topic/${t.id}">All ${esc(t.title)} indicators →</a> · <a href="#/indicators">Browse all indicators →</a></p>
  </section>`;
}

// ---- Sources & methods ----
function renderSources() {
  const rows = INDICATORS.map(
    (x) => `<tr><td><a href="#/indicator/${x.id}">${esc(x.name)}</a></td><td>${esc(x.value)}</td><td>${x.year}</td><td>${esc(x.source)}</td></tr>`,
  ).join("");
  return `
  <nav class="crumbs"><a href="#/">Home</a> › Sources &amp; methods</nav>
  <h1>Sources &amp; methods</h1>
  <p class="lede">Every figure on NusaLens comes from BPS — Statistics Indonesia, the
  country's official statistics office, with one population count from the
  Dukcapil civil registry. Figures are shown exactly as published; nothing is
  estimated, modelled or rounded beyond the source's own rounding.</p>
  <section>
    ${sectionHead("How to read the figures", "A few notes so no number is misread.")}
    <ul class="notes">
      <li><strong>Years are the reference year</strong> of each figure, not the publication year: “2024” means the figure describes 2024.</li>
      <li><strong>Growth rates</strong> are year-on-year changes unless the label says otherwise.</li>
      <li><strong>The poverty line</strong> is the monthly amount per person below which someone counts as poor; it differs between cities and villages.</li>
      <li><strong>The Gini ratio</strong> runs from 0 (perfectly equal) to 1 (one person holds everything).</li>
      <li><strong>SUPAS</strong> is the Intercensal Population Survey, run between censuses.</li>
      <li><strong>TPT</strong> is the open unemployment rate: unemployed people as a share of the labour force.</li>
    </ul>
  </section>
  <section>
    ${sectionHead("Every figure and its source", "The full audit trail, indicator by indicator.")}
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
  </section>
  <p class="source">BPS — Statistics Indonesia: bps.go.id (figures as published; this site is an independent presentation of public statistics, not affiliated with BPS).</p>`;
}

function renderNotFound() {
  return `<h1>Page not found</h1>
  <p class="lede">That page does not exist on NusaLens. The site has six topic pages, 24
  indicators and a sources page — start from the beginning.</p>
  <p><a class="btn primary" href="#/">Back to the overview</a></p>`;
}

// ---- Router ----
function route() {
  const hash = location.hash.replace(/^#\/?/, "");
  const [page, arg] = hash.split("/");
  if (page === "" || page === undefined) return renderHome();
  if (page === "topic") return renderTopic(arg);
  if (page === "indicators") return renderIndicators();
  if (page === "indicator") return renderDetail(arg);
  if (page === "sources") return renderSources();
  return renderNotFound();
}

let lastPage = "";
function rerender(keepFocus) {
  const html = route();
  root.innerHTML = html;
  const hash = location.hash.replace(/^#\/?/, "");
  const page = hash.split("/")[0] || "";
  if (page === "indicators") bindIndicators();
  const current = location.hash || "#/";
  document.querySelectorAll("nav.top a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === current);
  });
  if (!keepFocus) window.scrollTo(0, 0);
  lastPage = page;
}

window.addEventListener("hashchange", () => rerender(false));
rerender(false);
