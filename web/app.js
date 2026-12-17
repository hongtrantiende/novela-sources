"use strict";

/* Trang xem kho nguồn Legado: dữ liệu lấy trực tiếp từ raw.githubusercontent.com
   theo branch đang chọn, nên đẩy nguồn lên repo là web tự đổi theo, không cần build. */

const DEFAULTS = { owner: "hongtrantiende", repo: "novela-sources", branch: "main" };
const PATHS = { book: "sources.json", rss: "legado/rss/sources.json" };
const TYPE_LABEL = { 0: "Văn bản", 1: "Âm thanh", 2: "Ảnh", 3: "File", 4: "Video" };
const STORE_KEY = "legado-web-viewer";
const SORT_KEYS = ["name", "updated", "size"];

const BOOK_FIELDS = [
  ["ruleSearch", "Tìm kiếm (ruleSearch)"],
  ["searchUrl", "URL tìm kiếm"],
  ["ruleToc", "Mục lục (ruleToc)"],
  ["ruleContent", "Nội dung (ruleContent)"],
  ["ruleBookInfo", "Thông tin sách (ruleBookInfo)"],
  ["exploreUrl", "Tab Khám phá (exploreUrl)"],
  ["ruleExplore", "Quy tắc Khám phá (ruleExplore)"],
  ["bookUrlPattern", "bookUrlPattern"],
  ["header", "header"],
  ["jsLib", "jsLib"],
  ["loginUrl", "loginUrl"],
  ["loginUi", "loginUi"],
  ["variableComment", "variableComment"],
];

const RSS_FIELDS = [
  ["sortUrl", "Tab (sortUrl)"],
  ["searchUrl", "URL tìm kiếm"],
  ["ruleArticles", "ruleArticles"],
  ["ruleTitle", "ruleTitle"],
  ["ruleLink", "ruleLink"],
  ["ruleImage", "ruleImage"],
  ["rulePubDate", "rulePubDate"],
  ["ruleDescription", "ruleDescription"],
  ["ruleContent", "ruleContent"],
  ["ruleNextPage", "ruleNextPage"],
  ["preloadJs", "preloadJs"],
  ["header", "header"],
  ["variableComment", "variableComment"],
];

const state = {
  owner: DEFAULTS.owner,
  repo: DEFAULTS.repo,
  branch: DEFAULTS.branch,
  items: [],
  query: "",
  kind: "all",
  group: "",
  sort: "updated",
  selected: new Set(),
};

const $ = (id) => document.getElementById(id);

function el(tag, attrs, children) {
  const node = document.createElement(tag);
  if (attrs) {
    for (const key of Object.keys(attrs)) {
      const value = attrs[key];
      if (value === null || value === undefined || value === false) continue;
      if (key === "text") node.textContent = String(value);
      else if (key === "class") node.className = value;
      else if (key === "dataset") {
        const data = Object.assign({}, value);
        if (data.text !== undefined) {
          node.textContent = String(data.text);
          delete data.text;
        }
        Object.assign(node.dataset, data);
      } else node.setAttribute(key, value === true ? "" : String(value));
    }
  }
  for (const child of [].concat(children || [])) {
    if (child === null || child === undefined) continue;
    node.appendChild(typeof child === "object" ? child : document.createTextNode(String(child)));
  }
  return node;
}

function count(haystack, needle) {
  let total = 0;
  let at = haystack.indexOf(needle);
  while (at >= 0) {
    total += 1;
    at = haystack.indexOf(needle, at + needle.length);
  }
  return total;
}

function hostOf(url) {
  const match = String(url || "").match(/^[a-z][a-z0-9+.-]*:\/\/([^/?#]+)/i);
  return match ? match[1] : String(url || "");
}

function plain(value) {
  return typeof value === "string" ? value : value === null || value === undefined ? "" : JSON.stringify(value);
}

function splitTags(group) {
  return String(group || "")
    .split(/[;,\n|]+/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function readStored() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
  } catch (err) {
    return {};
  }
}

/* Khi chạy trên GitHub Pages, suy owner/repo ngay từ URL để không dính repo cũ sau khi đổi tên. */
function resolveTarget() {
  const stored = readStored();
  const params = new URLSearchParams(location.search);
  const repoParam = params.get("repo") || "";
  if (repoParam.includes("/")) {
    const [owner, repo] = repoParam.split("/", 2);
    state.owner = owner.trim();
    state.repo = repo.trim();
  } else if (stored.owner && stored.repo) {
    state.owner = stored.owner;
    state.repo = stored.repo;
  } else if (location.hostname.endsWith(".github.io")) {
    const first = location.pathname.split("/").filter(Boolean)[0];
    if (first) state.repo = first;
    state.owner = location.hostname.split(".")[0];
  }
  state.branch = (params.get("branch") || stored.branch || DEFAULTS.branch).trim();
  state.query = (params.get("q") || "").trim();
  state.kind = ["all", "book", "rss"].includes(params.get("kind")) ? params.get("kind") : "all";
  state.group = (params.get("group") || "").trim();
  state.sort = SORT_KEYS.includes(params.get("sort")) ? params.get("sort") : "updated";
}

function rawUrl(path) {
  return `https://raw.githubusercontent.com/${state.owner}/${state.repo}/${encodeURIComponent(state.branch)}/${path}`;
}

async function fetchJson(path) {
  const res = await fetch(rawUrl(path), { cache: "no-store" });
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return res.json();
}

function ruleStats(raw, fields) {
  let jsBlocks = 0;
  let chars = 0;
  for (const [key] of fields) {
    const text = plain(raw[key]);
    chars += text.length;
    jsBlocks += count(text, "@js:") + count(text, "<js>");
  }
  return { jsBlocks, chars };
}

/* Số tab theo định nghĩa đã chốt ở legado/skill/experience.md §31: exploreUrl la @js: thi tra -1 (tab dong),
   mang JSON thi dem phan tu, chuoi tinh thi lay max(so dong tach theo xuong dong va "&&", so "::").
   Doi chieu: 31 nguon sach ra dung 1314 tab tinh, khop README. */
function tabStats(text) {
  const value = plain(text);
  if (!value.trim()) return { tabs: 0, pages: 0 };
  const pages = count(value, "{{page}}");
  const head = value.trimStart();
  if (head.startsWith("@js:") || head.startsWith("<js>")) return { tabs: -1, pages };
  let tabs = 0;
  if (head.startsWith("[")) {
    try {
      const parsed = JSON.parse(head);
      if (Array.isArray(parsed)) tabs = parsed.length;
    } catch (err) {
      tabs = 0;
    }
  }
  if (!tabs) {
    const lines = value.split("\n").filter((line) => line.trim()).length;
    const amps = value.split("&&").filter((part) => part.trim()).length;
    tabs = Math.max(lines, amps, count(value, "::"));
  }
  return { tabs, pages };
}

function normalize(kind, raw, updatedMap) {
  const isBook = kind === "book";
  const name = plain(isBook ? raw.bookSourceName : raw.sourceName) || "(không tên)";
  const url = plain(isBook ? raw.bookSourceUrl : raw.sourceUrl);
  const fields = isBook ? BOOK_FIELDS : RSS_FIELDS;
  const tabs = tabStats(isBook ? raw.exploreUrl : raw.sortUrl);
  const stats = ruleStats(raw, fields);
  const comment = plain(isBook ? raw.bookSourceComment : raw.sourceComment);
  let text = "";
  try {
    text = JSON.stringify(raw);
  } catch (err) {
    text = comment;
  }
  const id = `${kind}:${name}:${url}`;
  const info = updatedMap ? updatedMap[id] : null;
  const updated = typeof info === "number" ? info : info && info.t ? info.t : 0;
  return {
    kind,
    id,
    slug: hostOf(url).replace(/^www\./, "").replace(/[^a-z0-9.-]+/gi, "-").toLowerCase(),
    file: info && typeof info === "object" && info.f ? info.f : "",
    path: isBook ? PATHS.book : PATHS.rss,
    raw,
    name,
    url,
    host: hostOf(url),
    tags: splitTags(isBook ? raw.bookSourceGroup : raw.sourceGroup),
    type: isBook ? Number(raw.bookSourceType || 0) : null,
    enabled: raw.enabled !== false,
    explore: isBook ? raw.enabledExplore !== false : Boolean(plain(raw.sortUrl).trim()),
    comment,
    tabs: tabs.tabs,
    pageMarks: tabs.pages,
    jsBlocks: stats.jsBlocks,
    ruleChars: stats.chars,
    bytes: text.length,
    respondTime: Number(raw.respondTime || 0),
    weight: raw.weight === undefined ? null : Number(raw.weight),
    order: Number(raw.customOrder || 0),
    updated: Number(updated || raw.lastUpdateTime || 0),
    fields,
  };
}

function showError(message) {
  const banner = $("banner");
  if (!message) {
    banner.hidden = true;
    banner.textContent = "";
    return;
  }
  banner.hidden = false;
  banner.textContent = message;
}

function visible() {
  const words = state.query.toLowerCase().split(/\s+/).filter(Boolean);
  const list = state.items.filter((item) => {
    if (state.kind !== "all" && item.kind !== state.kind) return false;
    if (state.group && groupLabel(item) !== state.group) return false;
    if (!words.length) return true;
    const hay = [item.name, item.host, item.url, item.tags.join(" "), item.comment, item.slug]
      .join(" ")
      .toLowerCase();
    return words.every((word) => hay.includes(word));
  });
  const by = {
    name: (a, b) => a.name.localeCompare(b.name, "vi"),
    updated: (a, b) => b.updated - a.updated || a.name.localeCompare(b.name, "vi"),
    size: (a, b) => b.bytes - a.bytes,
  }[state.sort];
  return list.sort(by || ((a, b) => a.name.localeCompare(b.name, "vi")));
}

function timeAgo(ms) {
  if (!ms) return "";
  const diff = Date.now() - ms;
  if (diff < 60000) return "vừa xong";
  const units = [
    [31536000000, "năm"],
    [2592000000, "tháng"],
    [86400000, "ngày"],
    [3600000, "giờ"],
    [60000, "phút"],
  ];
  for (const [size, label] of units) {
    const n = Math.floor(diff / size);
    if (n >= 1) return `${n} ${label} trước`;
  }
  return "vừa xong";
}

const GROUP_COLORS = ["#980824", "#d9576f", "#3f8f7a", "#4c7bb5", "#c88a2e", "#a39299"];

function groupLabel(item) {
  return item.kind === "rss" ? "Nguồn RSS" : item.tags[0] || "Chưa phân nhóm";
}

function groupCounts() {
  const counts = new Map();
  for (const item of state.items) {
    const label = groupLabel(item);
    counts.set(label, (counts.get(label) || 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "vi"));
}

function groupColor(label) {
  const entries = groupCounts();
  const index = entries.findIndex(([name]) => name === label);
  return GROUP_COLORS[(index < 0 ? 0 : index) % GROUP_COLORS.length];
}

function renderGroupChips() {
  const entries = groupCounts();
  const counts = new Map(entries);

  const box = $("groupChips");
  box.textContent = "";
  box.appendChild(
    el("button", { class: "chip", type: "button", dataset: { group: "" }, "aria-pressed": state.group ? "false" : "true", text: "Tất cả" })
  );
  for (const [label, n] of entries) {
    box.appendChild(
      el("button", {
        class: "chip",
        type: "button",
        dataset: { group: label },
        "aria-pressed": state.group === label ? "true" : "false",
      }, [el("span", { text: label }), el("i", { class: "chip-count", text: String(n) })])
    );
  }

  const btn = $("groupBtn");
  btn.classList.toggle("active", Boolean(state.group));
  $("groupBtnLabel").textContent = state.group || "Lọc";
  btn.setAttribute("aria-label", state.group ? `Lọc theo nhóm: ${state.group}` : "Lọc theo nhóm");
}

/* Thẻ tổng quan: tổng số nguồn, thanh chia tỉ lệ theo nhóm và bảng chú thích. */
function renderSummary() {
  const stats = $("meter");
  stats.textContent = "";
  const entries = groupCounts();
  const top = entries.slice(0, 5);
  const rest = entries.slice(5).reduce((acc, [, n]) => acc + n, 0);
  if (rest) top.push(["Khác", rest]);

  const total = state.items.length || 1;
  const colorOf = (i) => GROUP_COLORS[i % GROUP_COLORS.length];

  top.forEach(([label, n], i) => {
    stats.appendChild(
      el("span", {
        class: "meter-seg",
        style: `flex:${n} 1 0;background:${colorOf(i)}`,
        title: `${label} · ${n} nguồn`,
      })
    );
  });

  $("totalCount").textContent = String(state.items.length);
  const books = state.items.filter((item) => item.kind === "book").length;
  $("summarySplit").textContent = `${books} nguồn sách · ${state.items.length - books} nguồn RSS`;

  const legend = $("summaryLegend");
  legend.textContent = "";
  top.forEach(([label, n], i) => {
    legend.appendChild(
      el("span", { class: "legend-item" }, [
        el("i", { style: `background:${colorOf(i)}` }),
        el("span", { text: label }),
        el("b", { text: String(n) }),
      ])
    );
  });
}

function renderImportLinks() {
  const box = $("importLinks");
  box.textContent = "";
  const targets = [
    ["Cả kho nguồn sách", rawUrl(PATHS.book), "book"],
    ["Nguồn RSS", rawUrl(PATHS.rss), "rss"],
  ];
  for (const [label, href, kind] of targets) {
    const row = [
      el("span", { text: label }),
      el("button", {
        class: "btn small primary",
        type: "button",
        dataset: { installkind: kind, installurl: href },
        text: "Cài",
      }),
      el("a", { href, target: "_blank", rel: "noopener", text: "mở" }),
      el("button", { class: "btn small", type: "button", dataset: { copylink: href }, text: "copy" }),
      el("code", { text: href }),
    ];
    box.appendChild(el("div", { class: "linkrow" }, row));
  }
}

function renderCards() {
  const grid = $("grid");
  grid.textContent = "";
  const list = visible();
  $("empty").hidden = list.length > 0;
  for (const item of list) {
    const category =
      item.kind === "rss" ? "Nguồn RSS" : item.type === null ? "Nguồn sách" : TYPE_LABEL[item.type] || String(item.type);
    const group = groupLabel(item);
    const tags = [el("span", { class: "badge kind", text: category })];
    if (group !== category) {
      tags.push(
        el("span", { class: "badge group" }, [
          el("i", { class: "badge-dot", style: `background:${groupColor(group)}` }),
          group,
        ])
      );
    }
    const ago = timeAgo(item.updated);
    if (ago) {
      tags.push(
        el("span", { class: "badge time" }, [
          el("svg", { viewBox: "0 0 24 24", width: "11", height: "11", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "aria-hidden": "true" }, [
            el("circle", { cx: "12", cy: "12", r: "9" }),
            el("path", { d: "M12 7v5l3 2" }),
          ]),
          ago,
        ])
      );
    }

    const isSelected = state.selected.has(item.id);
    const card = el("article", { class: "card" + (isSelected ? " selected" : ""), tabindex: "0", dataset: { open: item.id } }, [
      el("div", { class: "card-body" }, [
        el("h3", { text: item.name }),
        el("p", { class: "card-sub" }, [
          el("span", { class: "dot" + (item.enabled ? " ok" : " bad") }),
          el("span", { class: "host", text: item.host || item.url }),
        ]),
        el("div", { class: "card-tags" }, tags),
      ]),
      el("button", {
        class: "add" + (isSelected ? " on" : ""),
        type: "button",
        dataset: { select: item.id },
        "aria-pressed": isSelected ? "true" : "false",
        "aria-label": (isSelected ? "Bỏ chọn " : "Chọn ") + item.name,
        title: isSelected ? "Bỏ chọn nguồn" : "Chọn nguồn",
        text: isSelected ? "✓" : "+",
      }),
    ]);
    grid.appendChild(card);
  }
}

let sheetId = "";

function sourceFileUrl(item) {
  return rawUrl(item.file || item.path);
}

function installLinkFor(url, kind) {
  const type = kind === "rss" ? "rssSource" : "bookSource";
  return `legado://import/${type}?src=${encodeURIComponent(url)}`;
}

/* vBook (1.3.8+) có engine Legado và nhận repo JSON dạng book source list, nhưng chỉ đăng ký
   scheme vbookapp:// chứ không nhận legado://. Link dưới thêm cả kho vào Kho lưu trữ của vBook. */
function vbookRepoLink(url) {
  return `vbookapp://install-source?url=${encodeURIComponent(url)}`;
}

function installLink(item) {
  return installLinkFor(sourceFileUrl(item), item.kind);
}

let pendingInstall = { legado: [], vbook: "" };

function openInstallChooser(options) {
  pendingInstall = {
    legado: (options.legado || []).filter(Boolean),
    vbook: options.vbook || "",
  };
  $("installTitle").textContent = options.title || "Chọn ứng dụng";
  $("installHint").textContent = options.hint || "";
  $("installLegado").hidden = pendingInstall.legado.length === 0;
  $("installVbook").hidden = !pendingInstall.vbook;
  $("installVbookNote").hidden = !pendingInstall.vbook;
  $("installSheet").hidden = false;
  $("installScrim").hidden = false;
  $("sheet").hidden = true;
  $("sheetScrim").hidden = true;
  $("selBar").hidden = true;
}

function closeInstallChooser() {
  $("installSheet").hidden = true;
  $("installScrim").hidden = true;
  updateSelBar();
}

function openLinks(links) {
  if (!links.length) return;
  if (links.length === 1) {
    window.location.href = links[0];
    return;
  }
  toast("Đang mở lần lượt trong ứng dụng…");
  links.forEach((href, i) => {
    setTimeout(() => {
      const link = el("a", { href });
      document.body.appendChild(link);
      link.click();
      link.remove();
    }, i * 700);
  });
}

function selectedLinks() {
  const items = state.items.filter((item) => state.selected.has(item.id));
  if (!items.length) return [];
  /* Gop nhieu nguon cung loai vao MOT link: src = cac URL JSON cach nhau bang xuong dong.
     De APK tu tach URL trong mot lan nhan link thay vi ban nhieu intent lien tiep. */
  const byKind = new Map();
  for (const item of items) {
    const kind = item.kind;
    const urls = byKind.get(kind) || [];
    urls.push(sourceFileUrl(item));
    byKind.set(kind, urls);
  }
  return [...byKind.entries()].map(([kind, urls]) => installLinkFor(urls.join("\n"), kind));
}

function openAllChooser() {
  openInstallChooser({
    title: "Cài cả kho nguồn",
    hint: "Chọn ứng dụng nhận nguồn.",
    legado: [installLinkFor(rawUrl(PATHS.book), "book")],
    vbook: rawUrl(PATHS.book),
  });
}

function openSheet(item) {
  if (!item) return;
  sheetId = item.id;
  $("sheetKind").textContent = item.kind === "rss" ? "Nguồn RSS" : "Nguồn sách";
  $("sheetName").textContent = item.name;
  const url = sourceFileUrl(item);
  $("sheetUrlText").textContent = url;
  $("sheetUrl").dataset.url = url;
  $("sheetInstall").dataset.item = item.id;
  $("sheet").hidden = false;
  $("sheetScrim").hidden = false;
  $("selBar").hidden = true;
}

function updateSelBar() {
  const count = state.selected.size;
  $("selCount").textContent = String(count);
  $("selBar").hidden = count === 0 || !$("sheet").hidden;
}

function toggleSelect(id) {
  if (state.selected.has(id)) state.selected.delete(id);
  else state.selected.add(id);
  renderCards();
  updateSelBar();
}

function installSelected() {
  const items = state.items.filter((item) => state.selected.has(item.id));
  if (!items.length) return;
  const links = selectedLinks();
  openInstallChooser({
    title: `Cài ${items.length} nguồn đã chọn`,
    hint: "Chọn ứng dụng nhận nguồn.",
    legado: links,
    vbook: rawUrl(PATHS.book),
  });
}

function closeSheet() {
  sheetId = "";
  $("sheet").hidden = true;
  $("sheetScrim").hidden = true;
  updateSelBar();
}

async function downloadJson(item) {
  if (!item) return;
  const encrypted = item.file && /\.(nvs|bin)$/i.test(item.file);
  let blob;
  let name;
  if (encrypted) {
    const res = await fetch(sourceFileUrl(item), { cache: "no-store" });
    if (!res.ok) {
      toast("Không tải được file nguồn");
      return;
    }
    blob = await res.blob();
    name = item.file.split("/").pop();
  } else {
    blob = new Blob([JSON.stringify(item.raw, null, 2) + "\n"], { type: "application/json" });
    name = item.file ? item.file.split("/").pop() : `${item.slug || "source"}.json`;
  }
  const href = URL.createObjectURL(blob);
  const link = el("a", { href, download: name });
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
  toast("Đang tải " + name);
}

async function copyText(text, note) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (err) {
    const area = el("textarea", { style: "position:fixed;left:-9999px" });
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
  toast(note || "Đã copy");
}

let toastTimer = null;
function toast(message) {
  document.querySelector(".toast")?.remove();
  const node = el("div", { class: "toast", text: message });
  document.body.appendChild(node);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.remove(), 2200);
}

function applyData(books, feeds, updatedMap) {
  state.items = books
    .map((raw) => normalize("book", raw, updatedMap))
    .concat(feeds.map((raw) => normalize("rss", raw, updatedMap)));
}

async function load() {
  const errors = [];
  try {
    const results = await Promise.all([
      fetchJson(PATHS.book).catch((err) => {
        errors.push(String(err.message || err));
        return [];
      }),
      fetchJson(PATHS.rss).catch((err) => {
        errors.push(String(err.message || err));
        return [];
      }),
      fetch("updated.json", { cache: "no-store" })
        .then((res) => (res.ok ? res.json() : {}))
        .catch(() => ({})),
    ]);
    const books = Array.isArray(results[0]) ? results[0] : [];
    const feeds = Array.isArray(results[1]) ? results[1] : [];
    /* updated.json do workflow sinh tu git log; thieu file thi lui ve lastUpdateTime trong du lieu nguon. */
    const updatedMap = results[2] && typeof results[2] === "object" ? results[2] : {};
    if (!books.length && !feeds.length) {
      showError(`Không đọc được nguồn nào từ repo.\n${errors.join("\n") || "dữ liệu trả về không phải mảng"}`);
      return;
    }
    showError(errors.length ? "Chỉ đọc được một phần dữ liệu:\n" + errors.join("\n") : "");
    applyData(books, feeds, updatedMap);
    renderSummary();
    renderGroupChips();
    renderCards();
    renderImportLinks();
  } catch (err) {
    showError("Lỗi tải dữ liệu: " + String(err.message || err));
  }
}

function syncKindChips() {
  for (const chip of $("kindChips").querySelectorAll(".chip")) {
    chip.setAttribute("aria-pressed", chip.dataset.kind === state.kind ? "true" : "false");
  }
}

function bindEvents() {
  $("search").addEventListener("input", (event) => {
    state.query = event.target.value.trim();
    renderCards();
  });
  $("kindChips").addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    state.kind = chip.dataset.kind;
    syncKindChips();
    renderCards();
  });
  $("sort").addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderCards();
  });
  $("groupBtn").addEventListener("click", () => {
    const pop = $("groupPop");
    const open = pop.hidden;
    pop.hidden = !open;
    $("groupBtn").setAttribute("aria-expanded", open ? "true" : "false");
  });
  $("groupChips").addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    state.group = chip.dataset.group || "";
    renderGroupChips();
    renderCards();
    $("groupPop").hidden = true;
    $("groupBtn").setAttribute("aria-expanded", "false");
  });
  document.addEventListener("click", (event) => {
    if (event.target.closest("#groupPop") || event.target.closest("#groupBtn")) return;
    $("groupPop").hidden = true;
    $("groupBtn").setAttribute("aria-expanded", "false");
  });

  $("grid").addEventListener("click", (event) => {
    const select = event.target.closest("[data-select]");
    if (select) {
      toggleSelect(select.dataset.select);
      return;
    }
    const open = event.target.closest("[data-open]");
    if (open) openSheet(state.items.find((item) => item.id === open.dataset.open));
  });
  $("grid").addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const open = event.target.closest("[data-open]");
    if (!open) return;
    event.preventDefault();
    openSheet(state.items.find((item) => item.id === open.dataset.open));
  });
  $("importLinks").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-copylink]");
    if (btn) {
      copyText(btn.dataset.copylink, "Đã copy link nguồn");
      return;
    }
    const install = event.target.closest("[data-installurl]");
    if (install) {
      const kind = install.dataset.installkind;
      const url = install.dataset.installurl;
      openInstallChooser({
        title: kind === "book" ? "Cài cả kho nguồn" : "Cài nguồn RSS",
        hint: "Chọn ứng dụng nhận nguồn.",
        legado: [installLinkFor(url, kind)],
        vbook: kind === "book" ? url : "",
      });
    }
  });
  $("sheetClose").addEventListener("click", closeSheet);
  $("sheetScrim").addEventListener("click", closeSheet);
  $("donateBtn").addEventListener("click", () => {
    $("donateSheet").hidden = false;
    $("donateScrim").hidden = false;
    $("sheet").hidden = true;
    $("sheetScrim").hidden = true;
    updateSelBar();
  });
  const closeDonate = () => {
    $("donateSheet").hidden = true;
    $("donateScrim").hidden = true;
  };
  $("donateClose").addEventListener("click", closeDonate);
  $("donateScrim").addEventListener("click", closeDonate);
  $("sheetUrl").addEventListener("click", () => {
    copyText($("sheetUrl").dataset.url, "Đã copy link JSON");
  });
  $("sheetDownload").addEventListener("click", () => {
    downloadJson(state.items.find((item) => item.id === sheetId));
  });
  $("sheetInstall").addEventListener("click", (event) => {
    event.preventDefault();
    const item = state.items.find((row) => row.id === sheetId);
    if (!item) return;
    openInstallChooser({
      title: item.name,
      hint: "Chọn ứng dụng nhận nguồn.",
      legado: [installLink(item)],
      vbook: item.kind === "book" ? rawUrl(PATHS.book) : "",
    });
  });
  $("installAllBtn").addEventListener("click", (event) => {
    event.preventDefault();
    openAllChooser();
  });
  $("installLegado").addEventListener("click", () => {
    const links = pendingInstall.legado;
    closeInstallChooser();
    openLinks(links);
  });
  $("installVbook").addEventListener("click", () => {
    const url = pendingInstall.vbook;
    closeInstallChooser();
    if (url) window.location.href = vbookRepoLink(url);
  });
  $("installClose").addEventListener("click", closeInstallChooser);
  $("installScrim").addEventListener("click", closeInstallChooser);
  $("selClear").addEventListener("click", () => {
    state.selected.clear();
    renderCards();
    updateSelBar();
  });
  $("selInstall").addEventListener("click", installSelected);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeSheet();
      closeInstallChooser();
      $("donateSheet").hidden = true;
      $("donateScrim").hidden = true;
      $("groupPop").hidden = true;
      $("groupBtn").setAttribute("aria-expanded", "false");
    }
    if (event.key === "/" && document.activeElement !== $("search")) {
      event.preventDefault();
      $("search").focus();
    }
  });
}

function boot() {
  resolveTarget();
  $("search").value = state.query;
  $("sort").value = state.sort;
  syncKindChips();
  $("installAllBtn").href = installLinkFor(rawUrl(PATHS.book), "book");
  bindEvents();
  load();
}

boot();
