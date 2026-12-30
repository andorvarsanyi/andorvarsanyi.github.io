/* Builds the page from projects.js. You normally do not need to change this file. */

const PART = {
  powerbi: { name: "Power BI", button: "Open dashboard" },
  paper:   { name: "Research paper", button: "Read the paper" },
  python:  { name: "Python", button: "Open notebook" },
  sql:     { name: "SQL", button: "See the SQL" },
  ml:      { name: "Machine learning", button: "Open notebook" },
  tableau: { name: "Tableau", button: "Open dashboard" }
};
const PART_ORDER = ["powerbi", "tableau", "paper", "python", "ml", "sql"];
const $ = (selector) => document.querySelector(selector);
const main = $("#projects"), topics = $("#topics"), dialog = $("#details");
let current = "all";

/* ---------- links and small pieces ---------- */
function linkOf(id, part) {
  const link = PROJECTS[id].parts[part].link;
  if (link.startsWith("http")) return link;
  return GITHUB + id + (link.includes(".") ? "/blob/main/" : "/tree/main/") + link;
}
const isBoard = (part) => part === "powerbi" || part === "tableau";
const imageOf = (id, part) => `images/${id}-${isBoard(part) ? "dashboard" : part}.webp`;
const partsOf = (id) => PART_ORDER.filter((p) => PROJECTS[id].parts[p]);
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const levelTag = (level) => `<span class="level ${level.toLowerCase()}">${level}</span>`;
const button = (href, text, extra = "", label = "") =>
  `<a class="btn ${extra}" href="${href}" target="_blank" rel="noopener"${label ? ` aria-label="${label}"` : ""}>${text}</a>`;
const picture = (id, part) => `
  <a class="picture ${isBoard(part) ? "board" : ""}" href="${linkOf(id, part)}" target="_blank" rel="noopener" aria-label="${PART[part].button}: ${PROJECTS[id].title}">
    <img src="${imageOf(id, part)}" alt="" loading="lazy" decoding="async">
  </a>`;

/* ---------- one project ---------- */
function projectCard(id, category) {
  const project = PROJECTS[id], part = project.parts[category.part];
  const others = partsOf(id).filter((p) => p !== category.part).map((p) => `<span class="part-name">${icon(p)}${PART[p].name}</span>`);
  return `
  <article class="project">
    ${picture(id, category.part)}
    <div class="name"><h3>${project.title}</h3></div>
    <p class="text">${part.text}</p>
    <div class="buttons">
      ${button(linkOf(id, category.part), icon(category.part) + PART[category.part].button, "btn-dark", `${PART[category.part].button}: ${project.title}`)}
      ${button(GITHUB + id, icon("github") + "GitHub project", "", `GitHub project: ${project.title}`)}
    </div>
    ${others.length ? `<button class="parts-link" type="button" data-project="${id}"><span>Also includes:</span> ${others.join(" ")}</button>` : ""}
  </article>`;
}

/* ---------- one category: one block per level, each with its own heading ---------- */
function categorySection(category) {
  return ["Advanced", "Intermediate", "Beginner"].map((level) => {
    const list = category.order.filter((id) => PROJECTS[id].parts[category.part].level === level);
    if (!list.length) return "";
    return `
    <section class="category">
      <header><h2>${icon(category.part)}${category.name} ${levelTag(level)}</h2><p>${category.intro[level]}</p></header>
      <div class="grid">${list.map((id) => projectCard(id, category)).join("")}</div>
    </section>`;
  }).join("");
}

/* ---------- topic bar ---------- */
topics.innerHTML = `<span class="marker" aria-hidden="true"></span><a href="#all">${icon("all")}All projects</a>` +
  CATEGORIES.map((c) => `<a href="#${c.id}">${icon(c.part)}${c.name}</a>`).join("");

function moveMarker(smooth) {
  const link = topics.querySelector("[aria-current]"), marker = topics.querySelector(".marker");
  if (!smooth) marker.style.transition = "none";
  marker.style.width = link.offsetWidth + "px";
  marker.style.transform = `translateX(${link.offsetLeft}px)`;
  if (!smooth) { marker.offsetWidth; marker.style.transition = ""; }
  topics.scrollTo({ left: link.offsetLeft - 40, behavior: smooth ? "smooth" : "auto" });
}

function show(id, first) {
  current = id;
  topics.querySelectorAll("a").forEach((a) =>
    a.getAttribute("href") === "#" + id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  moveMarker(!first);
  const draw = () => {
    const chosen = CATEGORIES.filter((c) => c.id === id);
    main.innerHTML = (chosen.length ? chosen : CATEGORIES).map(categorySection).join("");
    const start = $(".hero").offsetHeight;
    if (!first && scrollY > start) scrollTo({ top: start, behavior: "instant" });
  };
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (first || calm || !document.startViewTransition) draw();
  else document.startViewTransition(draw);
}

/* ---------- window with all parts of one project ---------- */
function openProject(id) {
  const project = PROJECTS[id];
  dialog.innerHTML = `
    <div class="details-head"><h2 id="details-title">${project.title}</h2><button class="btn close" type="button">Close</button></div>
    <div class="details-body">
      <p>${project.about}</p>
      <div class="buttons">
        ${button(GITHUB + id, icon("github") + "GitHub project", "btn-dark")}
        ${project.pdf ? button(`${GITHUB}${id}/blob/main/${project.pdf}`, icon("paper") + "Dashboard as PDF") : ""}
      </div>
      ${partsOf(id).map((p) => `
        <div class="part">
          ${picture(id, p)}
          <div>
            <div class="name"><h3>${icon(p)}${PART[p].name}</h3>${levelTag(project.parts[p].level)}</div>
            <p class="text">${project.parts[p].text}</p>
            <div class="buttons">${button(linkOf(id, p), icon(p) + PART[p].button, "", `${PART[p].button}: ${project.title}, ${PART[p].name}`)}</div>
          </div>
        </div>`).join("")}
    </div>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

document.addEventListener("click", (event) => {
  const opener = event.target.closest("[data-project]");
  if (opener) openProject(opener.dataset.project);
  if (event.target === dialog || event.target.closest(".close")) dialog.close();
});

/* ---------- the address: yoursite/#sql opens the SQL projects, yoursite/#online-shop-europe opens that project ---------- */
function route(first) {
  const name = location.hash.slice(1);
  if (PROJECTS[name]) { if (first) show("all", true); openProject(name); return; }
  if (dialog.open) dialog.close();
  const id = CATEGORIES.some((c) => c.id === name) ? name : "all";
  if (first || id !== current) show(id, first);
}
addEventListener("hashchange", () => route(false));
addEventListener("resize", () => moveMarker(false));
route(true);
document.fonts?.ready.then(() => moveMarker(false));

/* ---------- the dashboards at the top follow the mouse a little ---------- */
if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
  const sheets = [...document.querySelectorAll(".sheet")];
  $(".hero").addEventListener("pointermove", (e) => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / 420 - .5;
    sheets.forEach((s, i) => { s.style.setProperty("--px", x * (i + 1) * -14); s.style.setProperty("--py", y * (i + 1) * -8); });
  });
}
