/* 丝竹雅韵 · Graceful Melody — Minimal Progressive Enhancement Script */
(() => {
  "use strict";

  // 1. Interactive Before / After Archival Score Proof Slider
  const stage = document.getElementById("compareStage");
  const range = document.getElementById("compareRange");
  const afterImg = document.getElementById("compareAfterImg");
  const tagRight = document.getElementById("proofTagRight");
  const footText = document.getElementById("proofFootText");
  const pill = document.getElementById("proofVerdictPill");
  const btnPro = document.getElementById("btnProofPro");
  const btnHomr = document.getElementById("btnProofHomr");

  if (stage && range) {
    const syncSlider = (val) => {
      const clamped = Math.max(6, Math.min(94, Number(val) || 50));
      stage.style.setProperty("--pos", `${clamped}%`);
      range.value = String(clamped);
    };
    range.addEventListener("input", () => syncSlider(range.value));
    syncSlider(range.value);

    const setEngine = (engine) => {
      const isPro = engine === "pro";
      stage.dataset.engine = engine;
      if (btnPro) btnPro.setAttribute("aria-pressed", String(isPro));
      if (btnHomr) btnHomr.setAttribute("aria-pressed", String(!isPro));
      if (afterImg) {
        const src = isPro ? afterImg.dataset.srcPro : afterImg.dataset.srcHomr;
        const alt = isPro ? afterImg.dataset.altPro : afterImg.dataset.altHomr;
        if (src) afterImg.src = src;
        if (alt) afterImg.alt = alt;
      }
      if (tagRight) tagRight.textContent = isPro ? tagRight.dataset.pro : tagRight.dataset.homr;
      if (footText) footText.textContent = isPro ? footText.dataset.pro : footText.dataset.homr;
      if (pill) {
        pill.textContent = isPro ? pill.dataset.pro : pill.dataset.homr;
        pill.classList.toggle("is-warn", !isPro);
      }
    };

    if (btnPro) btnPro.addEventListener("click", () => setEngine("pro"));
    if (btnHomr) btnHomr.addEventListener("click", () => setEngine("homr"));
  }

  // 2. Accessible Workflow Tabs (focusgroup + keyboard fallback + beforematch sync)
  const tablist = document.getElementById("wfTablist");
  if (tablist) {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((t) => document.getElementById(t.dataset.panel));

    const selectTab = (targetTab, shouldFocus = false) => {
      const idx = tabs.indexOf(targetTab);
      if (idx < 0) return;

      tabs.forEach((tab, i) => {
        const active = i === idx;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
        tab.toggleAttribute("focusgroupstart", active);
        const panel = panels[i];
        if (!panel) return;
        if (active) {
          panel.removeAttribute("hidden");
          panel.tabIndex = 0;
        } else {
          panel.setAttribute("hidden", "until-found");
          panel.removeAttribute("tabindex");
        }
      });

      targetTab.scrollIntoView({ block: "nearest", inline: "nearest" });
      if (shouldFocus) targetTab.focus();
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => selectTab(tab, false));
      tab.addEventListener("keydown", (ev) => {
        let next = -1;
        if (ev.key === "ArrowRight") next = (idx + 1) % tabs.length;
        else if (ev.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
        else if (ev.key === "Home") next = 0;
        else if (ev.key === "End") next = tabs.length - 1;
        if (next >= 0) {
          ev.preventDefault();
          selectTab(tabs[next], true);
        }
      });
    });

    panels.forEach((panel, idx) => {
      if (!panel) return;
      panel.addEventListener("beforematch", () => selectTab(tabs[idx], false));
    });
  }
})();
