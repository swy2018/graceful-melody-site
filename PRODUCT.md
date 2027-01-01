# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary**: Professional symphony orchestra librarians, conductors, section principals, performing musicians, conservatory faculty/students, and sheet-music engravers/arrangers worldwide (Mainland China + international orchestras).
- **Real Scene**: Preparing concert-ready orchestral parts from archival scans, photocopied conductor scores, and handwritten manuscripts (`PDF` / `PNG` / `JPG` / `MusicXML` / `.mscz`) under rehearsal deadlines; editing bowings, fingerings, transpositions, clefs, cue notes, and page turns; exporting print-ready duplex part books and bilingual Jianpu/staff editions.

## Product Purpose

Deliver a professional orchestral score librarian workstation paired with a flagship optical music recognition (OMR) engine, produced by **Wanyan Su Software Studio (苏晚颜软件工作室出品)**:
- **Graceful Melody Desktop Workstation** (`GNU GPL v3.0`, permanently free & open source, 100% offline-capable): C++20/Qt6 native 60fps shell deeply fused with MuseScore 4.7.8 + native Rust (`symscore_rs`) real-time score/image validation + Berlin Philharmonic Librarian & Conductor Suite + polyphonic Staff ↔ Jianpu conversion + built-in offline free HOMR baseline + pixel-grounded `GSCORE_UNCERTAIN` OMR review workbench with global LIFO undo/redo.
- **GracefulOMR Pro** (independent closed-source proprietary cloud engine via arms-length `graceful-omr-v1` protocol on Alibaba Cloud Singapore FC 3.0 Serverless GPU, accessible directly from Mainland China and globally): Flagship 8B multimodal OMR with E2 Geometry FPN v4 + I2 geometric verification for handwritten manuscripts, archival 1890s scans, multi-staff systems, and full orchestral scores.

## Positioning

**专业谱务工作站 + 旗舰级 OMR 识别引擎** (Professional Orchestral Librarian Workstation + Flagship OMR Engine).
No existing tool combines a native 60fps MuseScore-fused orchestral librarian workstation (tempo-aware Verso page turns, mirrored duplex gutters, historical crooks, keyless brass, pitched cue clefs, divisi/a 2 round-trip, principal bowing propagation, Vi-de cuts, errata diff, polyphonic Staff ↔ Jianpu) with an in-house 8B vision-geometry OMR engine that handles real handwritten manuscripts and historical prints while mapping uncertain notes directly to original scan pixel coordinates inside the editor.

## Operating Context

- Bilingual audience: Simplified Chinese (`zh-CN`) and English (`en`), hosted as a static site on GitHub Pages (`https://swy2018.github.io/graceful-melody-site/`) paired with public GitHub repository `swy2018/graceful-melody` (`v1.0.0-beta1`, authored by `Wanyan Su`).
- Desktop platforms: Windows x64 self-contained installer + reproducible macOS Apple Silicon `.app` / DMG kit (no separate Python/Rust/Java/MuseScore installation required).
- Licensing & monetization: Workstation is 100% free (GPL v3.0); GracefulOMR Pro gives every device **3 full free trials**, with paid activation codes sold via official Afdian store (`https://afdian.com/a/swy2026`): Day Pass ¥28 / Month Pass ¥58 / Year Pass ¥598.
- Privacy boundary: GracefulOMR Pro processes only user-selected score pages and deletes them immediately after returning MusicXML — never retains or trains on unpublished user scores.

## Capabilities and Constraints

- Confirmed v1.0.0 desktop capabilities: 60fps native C++20/Qt6 + MuseScore 4.7.8 fusion, Rust live validation, orchestral part extraction & score merging, tempo-aware Verso page turns, mirrored duplex gutters, historical crooks, keyless brass, pitched cue clefs, divisi/a 2 split & merge, principal bowing propagation, Vi-de cuts, errata diff, polyphonic Staff ↔ Jianpu bidirectional conversion + A4 vector PDF export, malformed `.mxl`/MusicXML auto-repair, pixel-grounded `GSCORE_UNCERTAIN` OMR review workbench with global LIFO undo/redo, Win32 SEH minidump + autosave recovery banner.
- Hard constraints:
  - Strictly separate open-source GPL v3.0 desktop workstation from independent closed-source GracefulOMR Pro service.
  - Zero fabricated benchmarks, zero invented testimonials, zero unverified claims. Every OMR accuracy number MUST come from verified Stage 4.6 evaluation JSON reports (all-5-benchmark suite vs built-in free HOMR, Audiveris, SMT, OEMER).
  - Ground-up redesign mandate: do NOT patch the previous `Urtext Editorial` layout/visuals; rebuild website (`graceful-melody-site`) and GitHub README/visuals from scratch with real-world workflow walkthrough visuals and verified empirical OMR comparisons.
  - Do not push public site or flip GitHub repo public before explicit user release approval.

## Brand Commitments

- Brand Name: **丝竹雅韵 · Graceful Melody** (`v1.0.0-beta1`, Author: **Wanyan Su** / **苏晚颜软件工作室出品**, originating from the music performance & score collection feature in *Where Winds Meet* / 《燕云十六声》).
- Official Brand Logo: `D:\Projects\symphony-score-studio\assets\brand\app_logo.png` (`docs/assets/graceful-icon.png`).
- Official Licensing Channel: Afdian (`https://afdian.com/a/swy2026`).
- Tone: Authoritative, empirical, practical for working orchestral musicians and librarians — prove with real scores, real software screens, and measured benchmark numbers, never generic SaaS hype.

## Evidence on Hand

- Live native desktop app (`D:\Projects\gm_v2_native\install_release\bin\GracefulMelody.exe`) capable of capturing authentic high-resolution workflow screenshots across all modes (OMR split review, rehearsal editing + Rust validation, orchestral part extraction/librarian suite, Staff ↔ Jianpu conversion, dark/light themes, dual-engine selector).
- Real user handwritten score case study: Ma Sicong *Nostalgia* (《马思聪 思乡曲》 Page 1) raw handwritten scan vs GracefulOMR Pro transcription vs built-in free HOMR output.
- Empirical 5-benchmark evaluation suite (`D3 disjoint_val`, `stage4_5_modern_hw_val`, 《思乡曲》, `OLiMPiC dev`, `OMR-NorthStar v0.1` 125 pages): Stage 4.6 final live verification in progress — exact verified figures will be inserted strictly from saved JSON outputs prior to launch.
- Absences not to fabricate: No third-party orchestra endorsements, no invented user counts, no unmeasured latency/accuracy figures.

## Product Principles

1. **Proof Over Claims**: Lead with real handwritten-to-engraved visual transformations, real desktop workflow captures, and apples-to-apples multi-benchmark tables against free alternatives.
2. **Respect Real Orchestral Craft**: Speak the authentic language of librarians, conductors, and performers (Verso page turns, mirrored duplex gutters, crooks, cue clefs, divisi, bowing propagation).
3. **Radical Honesty on Open vs Commercial Boundaries**: Make the permanently free GPL v3.0 workstation and the optional paid GracefulOMR Pro cloud engine (with 3 free trials) unmistakably clear.
4. **End-to-End Workflow Clarity**: Show concrete real-world multi-step scenarios (Archival/Handwritten Scan → Pixel-Grounded Review → Orchestral Part Publishing → Rehearsal Editing & Jianpu Export) rather than isolated feature lists.

## Accessibility & Inclusion

- Full Simplified Chinese (`zh-CN`) and English (`en`) parity with clean toggle and semantic landmarks.
- WCAG AA contrast, keyboard-navigable responsive benchmark tables and scenario tabs, high-DPI crisp imagery, and `prefers-reduced-motion` support.
