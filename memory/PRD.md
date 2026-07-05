# COUNCIL-AI — Product Requirements Document

## Problem Statement
Build **COUNCIL-AI** — a cinematic interactive experience website for an AI
executive ecosystem. The site should feel like entering a futuristic headquarters,
not browsing a SaaS landing page. Scrolling *is* the camera; every scroll advances
the story. Modules 1-9 map to Intro → Doors → Lobby → CEO → CTO → CFO → CMO →
Boardroom → COUNCIL-AI Interface.

## Tech Stack
- React 19 (CRA + CRACO)
- GSAP 3 + ScrollTrigger (single scrub timeline, pinned viewport)
- Lenis (smooth-scroll velocity dampening, integrated with GSAP ticker)
- Custom CSS (Unbounded display + JetBrains Mono UI fonts)

## Architecture
- **Single-viewport pinned pattern** — one sticky viewport, one master GSAP
  timeline, scrub-driven by scroll. No mixed CSS-sticky + GSAP-pin conflicts.
- `playIntroEntrance()` — one-shot mount animation (blackout fade, hero reveal,
  council silhouettes fade in).
- `buildIntroTimeline()` — the scrub timeline. 100 timeline units mapped to
  1200vh of scroll → 12 units per screen height, giving each chapter breathing
  room.
- Chapter progress reported via `onUpdate` for live HUD + skip/replay UI.

## Chapters (Feb 2026, implemented)
| # | Label       | Timeline | Scene |
|---|-------------|----------|-------|
| 1 | Arrival     | 00–28    | Shot_01 (headquarters) → hero title `COUNCIL-AI`, 5 silhouettes travel with camera |
| 2 | The Council | 28–58    | Shot_02 (road) → Shot_04 (terrace); 5 execs Star-Trek reveal with dossier cards |
| 3 | Entry       | 58–76    | Camera moves *between* executives → Shot_05 (entrance) → doors open |
| 4 | The Lobby   | 76–88    | Real marble lobby image; camera drifts forward through corridor |
| 5 | Boardroom   | 88–100   | Penthouse boardroom; 5 execs walk in and seat; COUNCIL-AI logo materialises; "State your challenge…" prompt |

## Executives
CEO Aura Vekkar (#f2c98a) · CTO Ryn Halvorsen (#7ecbff) · CFO Ilse Marchetti
(#9ef2b2) · CMO Sena Okafor (#f5a3d4) · COO Vale Corvino (#e5eaf5).
Rendered as scalable SVG silhouettes with per-executive rim-light accent.

## UX Controls
- **Skip Intro** button (top-right) — fades in after 3s inactivity on Scene 1;
  Lenis-scrolls to end of intro.
- **Replay Chapters** picker (bottom-center) — appears in final 4% of scroll;
  Lenis-scrolls back to any chapter start.
- **HUD chapter marker** — updates live as scroll progresses.
- **Lenis smooth-wheel** — duration 1.35s, wheel multiplier 0.9 for cinematic
  glide.

## Files
```
frontend/src/
├── animations/introMasterTimeline.js
├── assets/
│   ├── backgrounds/Shot_0[1,2,4,5].webp
│   └── interior/{lobby.png, boardroom.png}
├── components/intro/
│   ├── IntroViewport.jsx
│   ├── HeroContent.jsx
│   ├── ScrollIndicator.jsx
│   ├── Doors.jsx
│   ├── LobbyScene.jsx
│   ├── Boardroom.jsx
│   ├── ExecSilhouette.jsx
│   ├── TravellingCouncil.jsx
│   ├── WelcomeReveal.jsx
│   └── Controls.jsx (SkipIntro + ReplayChapters)
├── sections/Intro.jsx
├── styles/intro.css
└── App.js
```

## Backlog (P0 → P2)
- **P0** Ambient audio bed (drone → wind → footsteps → door-hiss → chandelier hum)
- **P0** Custom crosshair cursor with focus-pull rings
- **P1** Real photograph-based executive portraits (replace SVG silhouettes at
  reveal moment, keep silhouettes during travel)
- **P1** Signature-color scene lighting (each exec's color bleeds into the shot
  when they take centre stage)
- **P1** Module 9 — actual COUNCIL-AI multi-agent chat interface (Claude Sonnet /
  GPT-5.2 routed per exec role)
- **P2** "Request an Audience" waitlist capture on final prompt
- **P2** Reduced-motion 12-second auto-cut fallback path
- **P2** OG / Twitter card renderer with outlined title

## Changelog
- **2026-02 · Portal fix for dossier cards** — `.exec-card` was overflowing
  mobile viewports (375px) because its parent `.council-exec` has a CSS
  `transform` that creates a containing block, trapping fixed/absolute
  positioning. Fix: added a portal host `<div class="exec-card-host">`
  as a direct child of `.intro-viewport` (sibling of `.council-layer`),
  and used React `createPortal` inside `TravellingCouncil.jsx` to reparent
  each dossier card there. Base CSS: `position:absolute; top:6vh; left:50%;
  transform:translate(-50%, 12px); width:min(88vw, 340px)`. All `.council-exec.pos-N .exec-card`
  overrides and mobile !important media-query hacks were removed. GSAP
  timeline still animates via `execCardRefs` through the portal.
  Verified by `testing_agent_v3_fork` iteration_9: all 5 cards land at
  left=22.5, right=352.5 in a 375px viewport (PASS); centered on tablet
  and desktop; GSAP opacity animation still fires (peak 0.7–1.0 sampled).

