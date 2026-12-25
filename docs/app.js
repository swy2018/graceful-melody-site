const WORKFLOWS = {
  omr: {
    image: "assets/screen-omr-split.png",
    zh: {
      title: "原稿双屏对照与小节置信度热力图",
      description:
        "使用 GracefulOMR Pro（或免费内置 HOMR）识别 PDF、高分辨率扫描件与手机拍照谱后，自动打开原稿并排对照视图，按小节标出绿 / 黄 / 红三色置信度热力图，点击可疑小节直接跳转修订。",
      track: "开源桌面端内置 HOMR 免费；高精度复杂总谱选用付费 GracefulOMR Pro",
      input: "交响总谱 PDF、铅笔标注分谱、复杂手写稿与手机拍照谱",
      review: "原稿双屏同步翻页、小节红黄绿热力图、个人手写符号库",
      output: "标准 MusicXML 4.0，直接进入免费原生画布精修与导出 PDF",
      alt: "丝竹雅韵原稿双屏对照与 OMR 校对实机界面",
      caption: "Windows 实机界面 · OMR 原稿并排对照与小节置信度定位，点击图片可查看原图。",
    },
    en: {
      title: "Side-by-Side Original Compare & Measure Confidence Heatmap",
      description:
        "After transcribing PDFs, scans, or phone photos with GracefulOMR Pro (or free built-in HOMR), inspect the original scan beside the live score with green/yellow/red per-measure jumping.",
      track: "Built-in HOMR is free; complex orchestral OMR uses paid GracefulOMR Pro",
      input: "Full orchestral PDFs, pencil-marked parts, manuscripts & score photos",
      review: "Synced page compare, measure confidence heatmap, custom symbol dictionary",
      output: "Clean MusicXML 4.0 straight into the free native 60fps canvas",
      alt: "Real Graceful Melody OMR side-by-side comparison interface",
      caption: "Real Windows interface · Side-by-side manuscript compare and confidence navigation.",
    },
  },
  split: {
    image: "assets/screen-split-drawer.png",
    zh: {
      title: "交响总谱拆合与职业乐团谱务台（永久免费）",
      description:
        "丝竹雅韵开源桌面端原生自带全套谱务能力：一键拆分 Divisi 分谱并自动优化翻页点与提示音符（Cue Notes），支持首席弓法跨声部同步、Vi-de 删节、排练层净谱还原与总分谱勘误清单导出。",
      track: "100% 开源免费（丝竹雅韵桌面端核心能力，无需购买 Pro 引擎）",
      input: "总谱与各声部分谱（MusicXML / MXL / MSCZ）",
      review: "P0/P1/P2 分级勘误对比报告（支持点击小节跳转与导出 Markdown）",
      output: "批量分谱 PDF / MSCZ、干净 Urtext 还原谱与首席弓法同步总谱",
      alt: "丝竹雅韵总谱拆合与专业乐团谱务台实机界面",
      caption: "Windows 实机界面 · 总谱拆分、翻页点优化、批量导出与乐团谱务台（全部免费）。",
    },
    en: {
      title: "Orchestral Part Splitting & Librarian Desk (Always Free)",
      description:
        "Included free in the open-source desktop app: split divisi parts with page-turn optimization and cue notes, propagate concertmaster bowings, apply Vi-de cuts, strip rehearsal layers, and diff score vs. parts.",
      track: "100% Free & Open Source inside Graceful Melody desktop app",
      input: "Full scores and individual parts (MusicXML / MXL / MSCZ)",
      review: "P0/P1/P2 errata diff report with click-to-jump and Markdown export",
      output: "Batch concert-ready PDF / MSCZ parts and clean Urtext scores",
      alt: "Real Graceful Melody orchestral part splitting and librarian desk",
      caption: "Real Windows interface · Divisi splitting, page-turn optimization, and librarian tools (Free).",
    },
  },
  engrave: {
    image: "assets/screen-main.png",
    zh: {
      title: "60fps 原生精修画布与乐理实时校验（永久免费）",
      description:
        "单进程 C++20/Qt6 开源原生制谱环境：支持选区级谱号转换、八度移位、移调乐器转调号、无限撤销历史，以及内置 Rust 引擎毫秒级小节拍号与乐理校验。",
      track: "100% 开源免费（丝竹雅韵桌面端核心能力，零广告无限制）",
      input: "任意 MusicXML / MSCZ 电子谱或 OMR 识谱结果",
      review: "单步事务撤销/重做、原调/移调谱一键切换、乐理错误定位",
      output: "高清晰度出版级 PDF 与无损 MSCZ / MusicXML 工程文件",
      alt: "丝竹雅韵 Urtext Light 原生 60fps 精修工作台",
      caption: "Windows 实机界面 · Urtext Light 浅色谱纸主画布与即时乐理校验（全部免费）。",
    },
    en: {
      title: "60fps Native Engraving Canvas & Rust Theory Checks (Always Free)",
      description:
        "Free open-source C++20/Qt6 native engraving: selection-aware clef conversion, octave shifts, key-preserving transposition, full undo history, and millisecond Rust measure validation.",
      track: "100% Free & Open Source inside Graceful Melody desktop app",
      input: "MusicXML / MSCZ digital scores or OMR transcriptions",
      review: "Single-transaction undo/redo, concert/transposed toggle, live bar checks",
      output: "Print-grade PDFs and lossless MSCZ / MusicXML score files",
      alt: "Real Graceful Melody Urtext Light 60fps native engraving canvas",
      caption: "Real Windows interface · Urtext Light engraving workspace (Free).",
    },
  },
  dark: {
    image: "assets/screen-dark-alt.png",
    zh: {
      title: "乐池暗色模式与五线谱 / 简谱双向互转（永久免费）",
      description:
        "针对歌剧乐池与暗光排练场景提供柔和低眩光暗色模式；同时免费内置五线谱与数字简谱双向转换、A4 出版排版简谱 PDF 导出及个人手写记号字典维护。",
      track: "100% 开源免费（丝竹雅韵桌面端核心能力，中英双语实时切换）",
      input: "当前精修乐谱声部或简谱文本速记",
      review: "浅色谱纸与暗色乐池一键热切换，中英文界面即时生效",
      output: "高清 A4 简谱 PDF 与完整五线谱工程",
      alt: "丝竹雅韵暗色乐池模式实机界面",
      caption: "Windows 实机界面 · 暗色乐池主题预览，适合暗光排练与长时间精修。",
    },
    en: {
      title: "Pit-Orchestra Dark Theme & Bidirectional Jianpu (Always Free)",
      description:
        "Switch instantly to a low-glare dark theme for pit rehearsals, convert freely between Western staff notation and numbered Jianpu with A4 PDF export, and maintain custom symbol mappings.",
      track: "100% Free & Open Source inside Graceful Melody desktop app",
      input: "Active score parts or numbered Jianpu notation text",
      review: "Instant Light/Dark & ZH/EN switching without restarting",
      output: "A4 print-ready Jianpu PDFs and standard MusicXML scores",
      alt: "Real Graceful Melody dark studio mode interface",
      caption: "Real Windows interface · Low-glare dark mode designed for stage and pit use.",
    },
  },
};

let currentLang = "zh";
let currentFeature = "omr";

const langBtn = document.getElementById("language");
const header = document.getElementById("site-header");
const headerInner = document.getElementById("header-inner");
const siteMenu = document.getElementById("site-menu");
const tabs = Array.from(document.querySelectorAll('.workflow-tabs [role="tab"]'));
const panel = document.getElementById("workflow-panel");

function renderWorkflow(key) {
  currentFeature = key;
  const spec = WORKFLOWS[key] || WORKFLOWS.omr;
  const copy = spec[currentLang];

  for (const tab of tabs) {
    const selected = tab.dataset.feature === key;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected && panel) {
      panel.setAttribute("aria-labelledby", tab.id);
    }
  }

  document.getElementById("workflow-title").textContent = copy.title;
  document.getElementById("workflow-description").textContent = copy.description;
  document.getElementById("workflow-track").textContent = copy.track;
  document.getElementById("workflow-input").textContent = copy.input;
  document.getElementById("workflow-review").textContent = copy.review;
  document.getElementById("workflow-output").textContent = copy.output;

  const img = document.getElementById("workflow-image");
  const link = document.getElementById("workflow-image-link");
  const caption = document.getElementById("workflow-caption");
  img.src = spec.image;
  img.alt = copy.alt;
  link.href = spec.image;
  caption.textContent = copy.caption;
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.title =
    lang === "zh"
      ? "丝竹雅韵 · Graceful Melody — 开源免费交响乐谱工作台 & GracefulOMR Pro 旗舰引擎"
      : "Graceful Melody — Free Open-Source Orchestral Studio & GracefulOMR Pro Engine";

  for (const el of document.querySelectorAll("[data-zh][data-en]")) {
    el.textContent = el.dataset[lang];
  }
  for (const img of document.querySelectorAll("img[data-alt-zh][data-alt-en]")) {
    img.alt = lang === "zh" ? img.dataset.altZh : img.dataset.altEn;
  }
  if (langBtn) {
    langBtn.textContent = lang === "zh" ? "EN" : "中文";
  }
  renderWorkflow(currentFeature);
  syncNavLayout(true);
}

for (const tab of tabs) {
  tab.addEventListener("click", () => renderWorkflow(tab.dataset.feature));
  tab.addEventListener("keydown", (event) => {
    const idx = tabs.indexOf(tab);
    let nextIdx = -1;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = tabs.length - 1;
    if (nextIdx >= 0) {
      event.preventDefault();
      tabs[nextIdx].focus();
      renderWorkflow(tabs[nextIdx].dataset.feature);
    }
  });
}

if (langBtn) {
  langBtn.addEventListener("click", () => {
    applyLanguage(currentLang === "zh" ? "en" : "zh");
  });
}

// Responsive single-tree navigation bar (collapses to native popover only when row overflows)
const supportsPopover = Object.hasOwn(HTMLElement.prototype, "popover");
const menuBtn = document.getElementById("menu-button");
if (!supportsPopover && menuBtn && siteMenu) {
  menuBtn.addEventListener("click", () => {
    siteMenu.classList.toggle(":popover-open");
  });
}

let lastHeaderWidth = 0;
function syncNavLayout(force = false) {
  if (!header || !headerInner || !siteMenu) return;
  const curWidth = header.clientWidth;
  const wasWide = header.classList.contains("is-wide");
  if (!force && !wasWide && curWidth <= lastHeaderWidth) return;
  lastHeaderWidth = curWidth;

  let wasOpen = false;
  if (!wasWide) {
    try {
      wasOpen = supportsPopover ? siteMenu.matches(":popover-open") : siteMenu.classList.contains(":popover-open");
    } catch {
      wasOpen = false;
    }
  }
  header.classList.add("is-measuring", "is-wide");
  siteMenu.removeAttribute("popover");
  siteMenu.classList.remove(":popover-open");
  const fitsWide = headerInner.scrollWidth <= headerInner.clientWidth + 1;
  if (!fitsWide) {
    header.classList.remove("is-wide");
    siteMenu.setAttribute("popover", "auto");
    if (wasOpen) {
      if (supportsPopover && typeof siteMenu.showPopover === "function") {
        try {
          siteMenu.showPopover();
        } catch {
          // Ignore if browser rejects re-opening during resize
        }
      } else {
        siteMenu.classList.add(":popover-open");
      }
    }
  }
  requestAnimationFrame(() => header.classList.remove("is-measuring"));
}

if ("ResizeObserver" in window && header) {
  const ro = new ResizeObserver(() => syncNavLayout(false));
  ro.observe(header);
}
window.addEventListener("load", () => syncNavLayout(true));
syncNavLayout(true);
renderWorkflow(currentFeature);

if (siteMenu) {
  for (const link of siteMenu.querySelectorAll("a")) {
    link.addEventListener("click", () => {
      if (!header.classList.contains("is-wide")) {
        if (supportsPopover && typeof siteMenu.hidePopover === "function") {
          try {
            siteMenu.hidePopover();
          } catch {
            // Already closed
          }
        } else {
          siteMenu.classList.remove(":popover-open");
        }
      }
    });
  }
}
