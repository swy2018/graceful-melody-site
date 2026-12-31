# Design System — Graceful Melody v1.0.0 Official Website

## Visual World

**Conductor's Stage-Plot & Symphonic Production Dossier** — replacing the discarded warm-cream/crimson `Urtext Editorial` layout completely. Orchestral score preparation is treated as precision concert-hall engineering: deep Prussian concert-hall navy for proof and telemetry bands, crisp architectural rag-sheet paper for live software workflows and technical dossiers, Henle-inspired cobalt for primary interaction, rehearsal brass for call-to-action highlights, and verified emerald strictly for empirical benchmark wins.

## Color Tokens

| Role | Token | Hex | Usage |
|---|---|---|---|
| Deep Stage Ground | `--navy-deep` | `#0B1626` | Header, Hero proof band, Download & Licensing band |
| Benchmark Band Ground | `--navy-band` | `#101E33` | 5-benchmark live empirical verification section |
| Dark Panel Surface | `--navy-panel` | `#16263E` | Proof plate frame, KPI strip cells, Edition panels |
| Dark Border / Strong | `--navy-border` / `--navy-border-strong` | `#253B5B` / `#37537B` | Crisp 1px structural framing (no heavy shadows) |
| Light Rag-Sheet Ground | `--rag-bg` | `#F3F5F8` | Real-world workflow section, dossier sheets |
| Pure Drafting White | `--rag-white` | `#FFFFFF` | Active workflow panels, platform/i18n band, locale cells |
| Light Ink / Muted | `--rag-ink` / `--rag-muted` | `#0F1C2E` / `#42536B` | ≥7.5:1 body contrast on light rag surfaces |
| Concert Cobalt | `--cobalt` / `--cobalt-hover` | `#1852CC` / `#1342A8` | Primary buttons, active tab underline, locale tags |
| Rehearsal Brass | `--brass-bright` | `#EAB34F` | Primary dark-band download CTA, step numerals, focus ring |
| Verified Emerald | `--emerald-bright` / `--emerald-bg-dark` | `#34D399` / `#102B25` | Verified benchmark wins and pass pills |

## Typography

- **Display**: Self-hosted `Bricolage Grotesque` (`docs/fonts/bricolage-grotesque-latin*.woff2`) paired with clean CJK gothic (`PingFang SC`, `Microsoft YaHei UI`, `Noto Sans SC`). Tight heading tracking (`-0.026em`), zero gradient text, zero kickers/eyebrows above headings.
- **Body**: Clean sans (`16px`, `line-height: 1.62`, max measure `58ch–66ch`).
- **Tabular Data**: Self-hosted `JetBrains Mono` (`docs/fonts/jetbrains-mono-latin*.woff2`) with `font-variant-numeric: tabular-nums`, reserved strictly for benchmark percentages, timings, file formats, and locale codes.

## Layout & Component Grammar

- **Full-Bleed Alternating Rhythm**: Dark Prussian proof bands (`#top`, `#benchmarks`, `#download`) alternate with light drafting sheets (`#workflows`, `#platforms`) so dense empirical tables and bright native software captures both land at maximum legibility.
- **Bilateral Proof Plate**: First viewport features a keyboard- and pointer-accessible Before/After split slider comparing the raw handwritten *Ma Sicong "Nostalgia" Page 1* scan (`hero-handwritten-raw.webp`) against live Singapore FC 3.0 Stage 4.6 output (`hero-handwritten-pro.webp`) with a direct toggle to built-in free HOMR (`hero-handwritten-homr.webp`).
- **Responsive Sticky Benchmark Table**: Uses `container-type: inline-size` with sticky headers and row headers, collapsing cleanly under `720px` into stacked cards with localized CSS custom-property column labels.
- **Accessible Workflow Tabs**: Implements `focusgroup="tablist nomemory"`, `aria-selected`, border-bottom active indicator (`::after`), `hidden="until-found"` panels stacked in one CSS grid cell, and `beforematch` auto-activation.

## Asset Provenance

All shipping rasters in `docs/assets/` are authentic captures with zero fabricated mockups:
- `hero-handwritten-raw.webp`: Real handwritten Ma Sicong *Nostalgia* Page 1 scan.
- `hero-handwritten-pro.webp`: Live Alibaba Cloud Singapore FC 3.0 Stage 4.6 FP8 zero-post-processing render (`22.74s`, 53 bars, 167 notes).
- `hero-handwritten-homr.webp`: Built-in free HOMR output on the identical raw scan.
- `wf-00-main.webp`, `wf-01-omr-intake.webp`, `wf-02-rehearsal-rust.webp`, `wf-03-librarian-split.webp`, `wf-04-jianpu-vector.webp`, `wf-05-dark-pit.webp`, `wf-06-multilang-en.webp`: Freshly captured HiDPI screenshots from the compiled native `v1.0.0` desktop executable (`GracefulMelody.exe`).
- `graceful-icon.png`: Official brand logo (`symphony-score-studio/assets/brand/app_logo.png`).
