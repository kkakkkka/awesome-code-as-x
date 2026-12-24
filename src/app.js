const $ = (id) => document.getElementById(id);
const escapeHTML = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const icons = {
  all: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  policy: "M8 4L1 12l7 8m8-16 7 8-7 8M14 3l-4 18",
  memory:
    "M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3",
  world: "M12 2l10 5.5v10L12 23 2 17.5v-10zM2 7.5L12 13l10-5.5M12 13v10",
  models: "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
  graph: "M3 3h6v6H3zM15 15h6v6h-6zM9 6h9v9M6 9v9h9",
  bench: "M4 20V10m8 10V4m8 16v-7M2 20h20",
  survey: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  projects: "M2 5h8l2 3h10v12H2z",
  related:
    "M10 13a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2m2 7a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2",
  bookmark: "M5 3h14v18l-7-5-7 5z",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0zM15 15l6 6",
};
const icon = (key) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
  icons[key] +
  '"/></svg>';
const topics = [...new Set(entries.map((e) => e.section[0]))];
const symbols = [
  "policy",
  "memory",
  "world",
  "models",
  "graph",
  "bench",
  "survey",
  "projects",
  "related",
];
// Preserve old topic links, search terms and local bookmark keys.
const previousNames = new Map([
  ["Code as Engine", "Programmable World Models"],
  ["Code as Creator", "Edit Graph"],
]);
const params = new URLSearchParams(location.search);
let lang = +(params.get("lang") === "zh"),
  topic = params.get("topic") || "",
  sub = "",
  limit = 24;
let filter = params.get("filter") || "",
  order = params.get("sort") === "date" ? "date" : "default";
const saved = new Set();
try {
  JSON.parse(localStorage.getItem("cax-saved") || "[]").forEach((x) =>
    saved.add(x),
  );
} catch {}
const t = (en, zh) => (lang ? zh : en);
entries.forEach((e, i) => {
  e.id = i;
  const previous = previousNames.get(e.section[0]);
  e.key = (previous || e.section[0]) + "|" + e.title[0];
  e.date =
    e.links
      .find(([l]) => l === "arXiv")?.[1]
      .split("/")
      .pop() || "";
  e.text = [...e.title, ...e.desc, ...e.section, previous, ...e.sub, ...e.links.flat()]
    .join(" ")
    .toLowerCase();
});
const filters = {
  "": () => true,
  star: (e) => e.star,
  paper: (e) => !!e.date,
  code: (e) => e.links.some(([, u]) => u.startsWith("https://github.com/")),
  saved: (e) => saved.has(e.key),
};
for (const [name, previous] of previousNames) {
  if (topic === previous) topic = name;
}
if (!topics.includes(topic)) topic = "";
if (!Object.hasOwn(filters, filter)) filter = "";
$("search").value = params.get("q") || "";
$("lens").innerHTML = icon("search");
const label = (name) =>
  name
    ? entries.find((e) => e.section[0] === name).section[lang]
    : t("All resources", "全部资源");
const chip = (key, text, active) =>
  '<button data-key="' +
  escapeHTML(key) +
  '" aria-pressed="' +
  (active === key) +
  '">' +
  text +
  "</button>";
const compactSearch = matchMedia("(max-width: 520px)");
function updateSearchHint() {
  $("search").placeholder = compactSearch.matches
    ? t("Search…", "搜索…")
    : t("Search titles, descriptions or arXiv IDs…", "搜索标题、简介或 arXiv 编号…");
}
compactSearch.addEventListener("change", updateSearchHint);

function chrome() {
  document.documentElement.lang = t("en", "zh-CN");
  $("lang").textContent = t("中文", "EN");
  $("blog").textContent = t("Blog ↗", "博客 ↗");
  $("kicker").textContent = t("Research library", "研究资料库");
  $("intro").textContent = t(
    "Code as an executable intermediate representation for robot control, memory, world building, simulation and visual creation.",
    "智能体以代码为可执行的中间表示，控制机器人、积累经验、构建世界、模拟世界演化并创作视觉内容。",
  );
  $("stats").innerHTML = [
    [entries.length, t("Resources", "资源")],
    [entries.filter(filters.paper).length, t("arXiv papers", "arXiv 论文")],
    [topics.length, t("Topics", "主题")],
  ]
    .map(([n, l]) => "<span><strong>" + n + "</strong> " + l + "</span>")
    .join("");
  $("topics").textContent = t("Topics", "分类浏览");
  updateSearchHint();
  $("search").ariaLabel = t("Search resources", "搜索资源");
  $("sort").ariaLabel = t("Sort", "排序");
  $("sort").innerHTML =
    '<option value="default">' +
    t("Featured first", "精选置顶") +
    '</option><option value="date">' +
    t("Newest first", "最新优先") +
    "</option>";
}
function card(e) {
  const mark = saved.has(e.key);
  const date = e.date
    ? "20" + e.date.slice(0, 2) + "." + e.date.slice(2, 4)
    : "";
  const site = (url, body) =>
    '<a target="_blank" rel="noopener" href="' +
    escapeHTML(url) +
    '">' +
    body +
    "</a>";
  const links = e.links
    .map(([name, url]) => site(url, escapeHTML(name) + " ↗"))
    .join("");
  return (
    '<article><div class="meta"><span class="tag c' +
    topics.indexOf(e.section[0]) +
    '">' +
    escapeHTML(e.section[lang]) +
    "</span>" +
    (e.sub[lang] ? "<span>" + escapeHTML(e.sub[lang]) + "</span>" : "") +
    (date ? "<time>" + date + "</time>" : "") +
    "</div>" +
    '<button class="save" aria-label="' +
    t("Save", "收藏") +
    " " +
    escapeHTML(e.title[lang]) +
    '" data-id="' +
    e.id +
    '" aria-pressed="' +
    mark +
    '">' +
    icon("bookmark") +
    "</button>" +
    "<h3>" +
    (e.star ? '<span class="star">★</span> ' : "") +
    site(e.links[0][1], escapeHTML(e.title[lang])) +
    "</h3>" +
    "<p>" +
    escapeHTML(e.desc[lang]) +
    '</p><div class="links">' +
    links +
    "</div></article>"
  );
}
function render(reset = true) {
  if (reset) limit = 24;
  if (!topic) order = "date";
  $("sort").hidden = !topic;
  $("sort").value = order;
  const query = $("search").value.trim().toLowerCase();
  const words = query.split(/\s+/);
  const pool = entries.filter(
    (e) => filters[filter](e) && words.every((w) => e.text.includes(w)),
  );
  $("menu").innerHTML = ["", ...topics]
    .map((name, i) =>
      chip(
        name,
        icon(i ? symbols[i - 1] : "all") +
          escapeHTML(label(name)) +
          "<small>" +
          pool.filter((e) => !name || e.section[0] === name).length +
          "</small>",
        topic,
      ),
    )
    .join("");
  if (window.innerWidth <= 930) {
    const active = $("menu").querySelector("[aria-pressed=true]");
    $("menu").scrollLeft = active.offsetLeft - $("menu").offsetLeft - 12;
  }
  const group = pool.filter((e) => !topic || e.section[0] === topic);
  const subs = [
    ...new Set(
      entries.filter((e) => e.section[0] === topic).map((e) => e.sub[0]),
    ),
  ].filter(Boolean);
  if (!subs.includes(sub)) sub = "";
  const names = {
    "": t("All", "全部"),
    star: "★ " + t("Featured", "精选"),
    paper: t("Papers", "论文"),
    code: "GitHub",
    saved: icon("bookmark") + t("Saved", "收藏"),
  };
  $("filters").innerHTML =
    Object.entries(names)
      .map(([k, v]) => chip(k, v, filter))
      .join("") +
    (subs.length
      ? '<select id="sub" aria-label="' +
        t("Subtopic", "子分类") +
        '"><option value="">' +
        t("All subtopics", "全部子分类") +
        "</option>" +
        subs
          .map(
            (s) =>
              "<option " +
              (s === sub ? "selected" : "") +
              ' value="' +
              escapeHTML(s) +
              '">' +
              escapeHTML(entries.find((e) => e.sub[0] === s).sub[lang]) +
              "</option>",
          )
          .join("") +
        "</select>"
      : "");
  const list = group.filter((e) => !sub || e.sub[0] === sub);
  // arXiv IDs order submissions by month, then sequence. Empty IDs sort last.
  list.sort((a, b) => {
    if (order === "default" && a.star !== b.star) return a.star ? -1 : 1;
    return b.date.localeCompare(a.date);
  });
  $("heading").textContent = label(topic);
  $("definition").textContent = definitions[lang][topic] || "";
  $("definition").hidden = !definitions[lang][topic];
  $("count").textContent = list.length + t(" results", " 条结果");
  $("results").innerHTML =
    list.slice(0, limit).map(card).join("") ||
    '<div class="empty">' +
      t("No matches found.", "没有符合条件的资源。") +
      ' <button id="reset">' +
      t("Reset filters", "重置筛选") +
      "</button></div>";
  $("more").hidden = list.length <= limit;
  $("more").textContent = t("Load more", "加载更多") + " ↓";
  const state = new URLSearchParams();
  for (const [key, v] of Object.entries({
    lang: lang ? "zh" : "",
    topic,
    sub,
    filter,
    sort: topic && order === "date" ? order : "",
    q: $("search").value,
  }))
    if (v) state.set(key, v);
  if (location.protocol !== "file:")
    history.replaceState(
      null,
      "",
      location.pathname + (state.size ? "?" + state : ""),
    );
}
$("lang").onclick = () => {
  lang = 1 - lang;
  chrome();
  render(false);
};
$("menu").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (!topic && b.dataset.key) order = "default";
  topic = b.dataset.key;
  sub = "";
  render();
  if (document.querySelector(".layout").getBoundingClientRect().top < 0)
    document.querySelector(".layout").scrollIntoView();
};
$("filters").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) {
    filter = b.dataset.key;
    render();
  }
};
$("filters").onchange = (e) => {
  sub = e.target.value;
  render();
};
$("sort").onchange = (e) => {
  order = e.target.value;
  render();
};
$("search").oninput = () => render();
$("more").onclick = () => {
  limit += 24;
  render(false);
};
$("results").onclick = (e) => {
  if (e.target.id === "reset") {
    topic = sub = filter = $("search").value = "";
    render();
    return;
  }
  const b = e.target.closest(".save");
  if (!b) return;
  const key = entries[b.dataset.id].key;
  if (saved.has(key)) saved.delete(key);
  else saved.add(key);
  try {
    localStorage.setItem("cax-saved", JSON.stringify([...saved]));
  } catch {}
  if (filter === "saved") render(false);
  else b.setAttribute("aria-pressed", saved.has(key));
};
document.addEventListener("keydown", (e) => {
  if (
    e.key === "/" &&
    document.activeElement !== $("search") &&
    !e.ctrlKey &&
    !e.metaKey
  ) {
    e.preventDefault();
    $("search").focus();
  }
});
window.onscroll = () => {
  $("top").hidden = scrollY < 600;
};
$("top").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
sub = params.get("sub") || "";
chrome();
render();
