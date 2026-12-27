(() => {
const WORKFLOWS = {
  omr: {
    image: "assets/screen-omr-split.webp",
    zh: {
      title: "原稿双屏同步校对与小节置信度定位",
      description:
        "识别高分辨率总谱扫描件、历史印本或现场拍摄乐谱后，自动开启原稿与电子谱并排对照视图，以绿 / 黄 / 红三色直观标记各小节识别置信度，点击存疑小节即可快速定位修订。",
      track: "桌面端内置开源基础识谱（HOMR）；高难总谱与手稿可选 GracefulOMR Pro",
      input: "交响总谱 PDF、铅笔弓法标注分谱、作曲家手写稿及排练现场照片",
      review: "原稿双屏同步滚动、小节级置信度热力图、自定义符号词典",
      output: "规范 MusicXML 4.0，直接进入原生 60fps 画布精修、分谱与导出",
      alt: "丝竹雅韵原稿双屏对照与小节置信度校对界面",
      caption: "Windows 实机界面 · 纸质原稿并排同步对照与小节置信度定位，点击可查看原图。",
    },
    en: {
      title: "Side-by-Side Archival Proofing & Confidence Navigation",
      description:
        "After transcribing high-resolution score scans, archival prints, or rehearsal photos, inspect the original page beside the editable score with green/yellow/red measure confidence markers for focused proofreading.",
      track: "Built-in open-source HOMR included; complex symphonic OMR via GracefulOMR Pro",
      input: "Full orchestral PDFs, bowed rental parts, handwritten manuscripts & rehearsal photos",
      review: "Synchronized scan comparison, measure confidence heatmap, personal symbol dictionary",
      output: "Clean MusicXML 4.0 straight into the native 60fps engraving studio",
      alt: "Graceful Melody side-by-side archival proofing interface",
      caption: "Windows native studio · Side-by-side original score comparison and confidence jump.",
    },
  },
  split: {
    image: "assets/screen-split-drawer.webp",
    zh: {
      title: "交响总谱分谱制作与职业乐团谱务台",
      description:
        "专为交响乐团排练筹备打造：一键提取各声部分谱与弦乐 Divisi 分部，自动规划双面演出安全翻页点并插入长休止提示音符（Cue Notes）；支持首席弓法跨声部同步、Vi-de 删节、排练批注层剥离与总分谱三级勘误比对。",
      track: "丝竹雅韵开源桌面端完整包含（GNU GPL v3.0 免费开放）",
      input: "交响总谱与各声部分谱（MusicXML / MXL / MSCZ）",
      review: "总分谱 P0/P1/P2 三级勘误清单，支持点击小节跳转与导出校对报告",
      output: "演出级分谱 PDF / MSCZ、干净 Urtext 净谱与统一弓法总谱",
      alt: "丝竹雅韵交响分谱拆合与职业乐团谱务台界面",
      caption: "Windows 实机界面 · 总谱拆分、翻页规划、提示音符与职业乐团谱务协作台。",
    },
    en: {
      title: "Orchestral Part Extraction & Symphony Library Desk",
      description:
        "Engineered for symphony concert preparation: extract parts and string divisi with duplex-safe page turns and automatic cue notes, propagate concertmaster bowings, apply bar-preserving Vi-de cuts, strip rehearsal layers, and diff score vs. parts.",
      track: "Included in Graceful Melody Studio (Free & Open Source, GNU GPL v3.0)",
      input: "Full orchestral scores and individual parts (MusicXML / MXL / MSCZ)",
      review: "Structured P0/P1/P2 score-vs-parts errata report with click-to-measure navigation",
      output: "Concert-ready PDF / MSCZ parts, clean Urtext editions & synchronized bowings",
      alt: "Graceful Melody orchestral part extraction and librarian desk",
      caption: "Windows native studio · Part extraction, page-turn planning & symphony library tools.",
    },
  },
  engrave: {
    image: "assets/screen-main.webp",
    zh: {
      title: "原生 60fps 精修画布与实时乐理校验",
      description:
        "单进程 C++20/Qt6 原生制谱环境，兼顾高响应度与出版级版面细节：支持选区级谱号转换、八度移位、移调乐器转调号、原调/移调谱即时切换、完整撤销历史，以及内置 Rust 引擎毫秒级拍号与小节时值校验。",
      track: "丝竹雅韵开源桌面端完整包含（GNU GPL v3.0 免费开放）",
      input: "MusicXML / MSCZ 电子乐谱或 OMR 数字化工程",
      review: "单步事务撤销/重做、原调/移调总谱视图切换、毫秒级拍号校验",
      output: "高解析度出版级 PDF 与无损 MSCZ / MusicXML 档案",
      alt: "丝竹雅韵 Urtext 浅色谱纸 60fps 原生精修画布",
      caption: "Windows 实机界面 · Urtext 暖象牙谱纸主画布与即时乐理校验。",
    },
    en: {
      title: "Native 60fps Engraving Canvas & Rust Theory Verification",
      description:
        "Single-process C++20/Qt6 native engraving built for publication precision: selection-aware clef conversion, octave shifts, key-preserving transposition, concert/transposed switching, full undo history, and millisecond Rust bar verification.",
      track: "Included in Graceful Melody Studio (Free & Open Source, GNU GPL v3.0)",
      input: "MusicXML / MSCZ digital editions or OMR transcriptions",
      review: "Transactional undo/redo, concert/transposed toggle, real-time meter validation",
      output: "Print-grade PDFs and lossless MSCZ / MusicXML score archives",
      alt: "Graceful Melody Urtext Light 60fps native engraving canvas",
      caption: "Windows native studio · Urtext Light engraving workspace with instant theory checks.",
    },
  },
  dark: {
    image: "assets/screen-dark-alt.webp",
    zh: {
      title: "乐池暗色视觉模式与五线谱 / 简谱出版",
      description:
        "针对歌剧乐池、剧场侧幕与暗光排练环境设计低眩光暗色模式，缓解长时间读谱与精修的视觉疲劳；同时内置五线谱与数字简谱双向转换、A4 出版排版简谱 PDF 导出及个人手写记号词典。",
      track: "丝竹雅韵开源桌面端完整包含（支持中英界面与明暗主题即时热切换）",
      input: "当前在编五线谱声部或数字简谱文本",
      review: "Urtext 浅色谱纸与低眩光乐池暗色即时切换，无需重启工程",
      output: "A4 出版级简谱 PDF 与规范五线谱电子总谱",
      alt: "丝竹雅韵低眩光乐池暗色模式界面",
      caption: "Windows 实机界面 · 面向歌剧乐池与夜间排练审谱的低眩光暗色主题。",
    },
    en: {
      title: "Pit-Orchestra Dark Theme & Jianpu Publishing",
      description:
        "Low-glare dark mode calibrated for opera pits, backstage prep, and late-night score review; includes bidirectional Western staff and numbered Jianpu conversion with A4 print-grade PDF export and a custom symbol dictionary.",
      track: "Included in Graceful Melody Studio (instant Light/Dark & ZH/EN switching)",
      input: "Active Western staff parts or numbered Jianpu notation",
      review: "Instant Urtext Light and Pit Dark switching without reopening scores",
      output: "A4 print-ready Jianpu PDFs and standard MusicXML scores",
      alt: "Graceful Melody low-glare pit dark theme interface",
      caption: "Windows native studio · Low-glare dark theme calibrated for pit and evening work.",
    },
  },
};

function detectInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get("lang") || "").toLowerCase();
    if (q === "zh" || q === "en") return q;
  } catch {
    // Ignore malformed query
  }
  try {
    const saved = (localStorage.getItem("gm_site_lang") || "").toLowerCase();
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // Storage unavailable (e.g. strict privacy mode)
  }
  const navLang = (navigator.language || "zh").toLowerCase();
  return navLang.startsWith("zh") ? "zh" : "en";
}

let currentLang = detectInitialLang();
let currentFeature = "omr";

const langOpts = Array.from(document.querySelectorAll("[data-set-lang]"));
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

function applyLanguage(lang, persist = false) {
  currentLang = lang === "en" ? "en" : "zh";
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
  document.title =
    currentLang === "zh"
      ? "丝竹雅韵 · Graceful Melody — 交响乐团制谱谱务工作台 & GracefulOMR Pro"
      : "Graceful Melody — Orchestral Engraving & Library Studio & GracefulOMR Pro";

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute(
      "content",
      currentLang === "zh"
        ? "丝竹雅韵（Graceful Melody）是面向职业交响乐团指挥、谱务、演奏家及音乐从业者的开源桌面制谱与谱务工作台（GNU GPL v3.0）；GracefulOMR Pro 为独立授权的专有交响光学乐谱识别引擎。已入驻爱发电（afdian.com/a/swy2026）。"
        : "Graceful Melody Studio is a free, open-source (GNU GPL v3.0) orchestral engraving and symphony librarian desktop workstation; GracefulOMR Pro is our independently licensed proprietary symphonic OMR engine."
    );
  }

  for (const el of document.querySelectorAll("[data-zh][data-en]")) {
    el.textContent = el.dataset[currentLang];
  }
  for (const img of document.querySelectorAll("img[data-alt-zh][data-alt-en]")) {
    img.alt = currentLang === "zh" ? img.dataset.altZh : img.dataset.altEn;
  }
  for (const btn of langOpts) {
    btn.setAttribute("aria-pressed", String(btn.dataset.setLang === currentLang));
  }
  if (persist) {
    try {
      localStorage.setItem("gm_site_lang", currentLang);
    } catch {
      // Ignore storage failures
    }
    try {
      if (window.location.protocol === "http:" || window.location.protocol === "https:") {
        const url = new URL(window.location.href);
        url.searchParams.set("lang", currentLang);
        window.history.replaceState(null, "", url.toString());
      }
    } catch {
      // Ignore history API failures
    }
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

for (const btn of langOpts) {
  btn.addEventListener("click", () => {
    applyLanguage(btn.dataset.setLang, true);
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
applyLanguage(currentLang, false);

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
})();
