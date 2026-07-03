import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Master narrative timeline for COUNCIL-AI intro.
 *
 * Chapters (t = 0..100):
 *   00-08   Arrival · hero title + Shot_01 + silhouettes fade in
 *   08-22   Silhouettes travel with camera, Shot_01 pushes → Shot_02 (road)
 *   22-38   Approach continues → Shot_04 (terrace) — silhouettes settle centre
 *   38-58   THE COUNCIL — 5 execs revealed one by one with dossier cards
 *   58-64   Camera moves *between* them — execs part left/right
 *   64-72   Shot_05 (entrance) arrives, camera closes in
 *   72-80   Doors slide open, seam bloom
 *   80-88   LOBBY travel — real marble image, camera drifts forward
 *   88-95   Enter BOARDROOM — 5 execs walk in and take seats
 *   95-100  COUNCIL-AI logo materialises on big screen + prompt tease
 */
export function playIntroEntrance(refs) {
  const { heroRef, scrollHintRef, blackoutRef, councilRef } = refs;
  const heroEl = heroRef.current;
  const eyebrow = heroEl?.querySelector("[data-hero-eyebrow]");
  const title = heroEl?.querySelector("[data-hero-title]");
  const tagline = heroEl?.querySelector("[data-hero-tagline]");

  gsap.set(blackoutRef.current, { opacity: 1 });
  if (eyebrow) gsap.set(eyebrow, { opacity: 0, y: 12 });
  if (title) gsap.set(title, { opacity: 0, y: 30 });
  if (tagline) gsap.set(tagline, { opacity: 0, y: 12 });
  if (scrollHintRef.current) gsap.set(scrollHintRef.current, { opacity: 0, y: 8 });
  if (councilRef.current) gsap.set(councilRef.current, { opacity: 0 });

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  tl.to(blackoutRef.current, { opacity: 0, duration: 2.2, ease: "power2.inOut" }, 0.2);
  if (eyebrow) tl.to(eyebrow, { opacity: 1, y: 0, duration: 1.4 }, 1.0);
  if (title) tl.to(title, { opacity: 1, y: 0, duration: 1.8 }, 1.3);
  if (tagline) tl.to(tagline, { opacity: 1, y: 0, duration: 1.4 }, 1.9);
  if (scrollHintRef.current) tl.to(scrollHintRef.current, { opacity: 1, y: 0, duration: 1.2 }, 2.8);
  return tl;
}

export function buildIntroTimeline(refs) {
  const {
    scrollRef, viewportRef,
    shot01Ref, shot02Ref, shot04Ref, shot05Ref,
    lobbySceneRef, boardroomRef,
    doorsRef, doorLeftRef, doorRightRef, doorSeamRef,
    heroRef, scrollHintRef, welcomeRef,
    welcomeSubRef, welcomeTeaseRef, welcomeEyebrowRef,
    blackoutRef,
    councilRef, execItemRefs, execCardRefs, execSpotRefs,
    walkerRefs, boardroomLogoRef, boardroomPromptRef,
    onProgress,
  } = refs;

  const heroEl = heroRef.current;
  const eyebrow = heroEl?.querySelector("[data-hero-eyebrow]");
  const title = heroEl?.querySelector("[data-hero-title]");
  const tagline = heroEl?.querySelector("[data-hero-tagline]");

  // Baseline state
  gsap.set(shot01Ref.current, { opacity: 1, scale: 1.05, filter: "blur(0px)" });
  gsap.set(shot02Ref.current, { opacity: 0, scale: 0.94 });
  gsap.set(shot04Ref.current, { opacity: 0, scale: 0.94 });
  gsap.set(shot05Ref.current, { opacity: 0, scale: 0.94 });
  gsap.set(lobbySceneRef.current, { opacity: 0, scale: 0.98 });
  gsap.set(boardroomRef.current, { opacity: 0, scale: 1.04 });
  gsap.set(doorsRef.current, { opacity: 0 });
  gsap.set(doorLeftRef.current, { x: "0%" });
  gsap.set(doorRightRef.current, { x: "0%" });
  gsap.set(doorSeamRef.current, { opacity: 0, scaleY: 0.4 });
  gsap.set(welcomeRef.current, { opacity: 0 });
  gsap.set(blackoutRef.current, { opacity: 0 });

  // Council silhouettes initial state — dim, spread across scene
  if (execItemRefs.current) {
    execItemRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.set(el, { opacity: 0.55, filter: "brightness(0.35) blur(1px)", y: 0 });
    });
  }
  if (execCardRefs.current) {
    execCardRefs.current.forEach((el) => el && gsap.set(el, { opacity: 0, y: 20 }));
  }
  if (execSpotRefs.current) {
    execSpotRefs.current.forEach((el) => el && gsap.set(el, { opacity: 0 }));
  }
  if (walkerRefs.current) {
    walkerRefs.current.forEach((el) => el && gsap.set(el, { opacity: 0 }));
  }
  if (boardroomLogoRef.current) gsap.set(boardroomLogoRef.current, { opacity: 0, scale: 0.9 });
  if (boardroomPromptRef.current) gsap.set(boardroomPromptRef.current, { opacity: 0, y: 12 });

  // Hero visible (entrance completed)
  if (eyebrow) gsap.set(eyebrow, { opacity: 1, y: 0 });
  if (title) gsap.set(title, { opacity: 1, y: 0 });
  if (tagline) gsap.set(tagline, { opacity: 1, y: 0 });
  if (scrollHintRef.current) gsap.set(scrollHintRef.current, { opacity: 1, y: 0 });
  if (councilRef.current) gsap.set(councilRef.current, { opacity: 0 });

  const letters = welcomeRef.current?.querySelectorAll("[data-letter]") || [];
  gsap.set(letters, { opacity: 0, y: 32 });
  if (welcomeSubRef.current) gsap.set(welcomeSubRef.current, { opacity: 0, y: 20 });
  if (welcomeTeaseRef.current) gsap.set(welcomeTeaseRef.current, { opacity: 0, y: 10 });
  if (welcomeEyebrowRef.current) gsap.set(welcomeEyebrowRef.current, { opacity: 0, y: 10 });

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: scrollRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      pin: viewportRef.current,
      pinSpacing: false,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => onProgress && onProgress(self.progress),
    },
  });

  // ===== 00-12  Arrival on Shot_01 (shortened) ==============================
  tl.to(shot01Ref.current, { scale: 1.25, duration: 12 }, 0);
  tl.to(scrollHintRef.current, { opacity: 0, duration: 3 }, 4);

  // (Council silhouettes NO LONGER travel with the camera — introduced fresh at Shot_04)

  // ===== 08-18  Cross-fade Shot_01 → Shot_02 (road) — earlier ==============
  tl.to(shot01Ref.current, { opacity: 0, scale: 1.5, filter: "blur(6px)", duration: 10 }, 8);
  tl.to(shot02Ref.current, { opacity: 1, scale: 1.05, duration: 10 }, 8);

  if (eyebrow) tl.to(eyebrow, { opacity: 0, y: -8, duration: 5 }, 8);
  if (title) tl.to(title, { opacity: 0, y: -20, scale: 0.98, duration: 6 }, 8);
  if (tagline) tl.to(tagline, { opacity: 0, y: -8, duration: 5 }, 8);

  // ===== 28-38  Advance down road → Shot_04 (terrace) ======================
  tl.to(shot02Ref.current, { scale: 1.4, duration: 10 }, 28);
  tl.to(shot02Ref.current, { opacity: 0, filter: "blur(6px)", duration: 6 }, 33);
  tl.to(shot04Ref.current, { opacity: 1, scale: 1.02, duration: 10 }, 30);

  // Council layer fades IN as we arrive at the terrace — dramatic reveal
  if (councilRef.current) tl.to(councilRef.current, { opacity: 1, duration: 6 }, 32);

  // Executives already positioned centre-cluster via CSS — just brighten softly
  if (execItemRefs.current) {
    execItemRefs.current.forEach((el, i) => {
      if (!el) return;
      tl.to(el, {
        filter: "brightness(0.75) blur(0.3px)",
        duration: 6,
      }, 32);
    });
  }

  // ===== 38-58  THE COUNCIL — Star Trek reveals ============================
  // Per-exec: spotlight fades in, silhouette brightens, dossier card slides in.
  const revealStart = 38;
  const revealSpan = 3.5; // duration of each per-exec segment (slight overlap)
  if (execItemRefs.current) {
    execItemRefs.current.forEach((el, i) => {
      const t0 = revealStart + i * revealSpan;
      if (execSpotRefs.current?.[i])
        tl.to(execSpotRefs.current[i], { opacity: 1, duration: 1.8 }, t0);
      if (el)
        tl.to(el, {
          filter: "brightness(1.15) blur(0px)",
          y: 0,
          scale: 1.05,
          duration: 2.2,
        }, t0);
      if (execCardRefs.current?.[i])
        tl.to(execCardRefs.current[i], { opacity: 1, y: 0, duration: 2 }, t0 + 0.6);
      // dim the previous exec after their moment
      if (i > 0 && execItemRefs.current?.[i - 1]) {
        tl.to(execItemRefs.current[i - 1], {
          filter: "brightness(0.5) blur(0.5px)",
          duration: 1.6,
        }, t0);
        if (execSpotRefs.current?.[i - 1])
          tl.to(execSpotRefs.current[i - 1], { opacity: 0.15, duration: 1.6 }, t0);
        if (execCardRefs.current?.[i - 1])
          tl.to(execCardRefs.current[i - 1], { opacity: 0, y: -10, duration: 1.4 }, t0);
      }
    });
  }

  // ===== 58-64  Camera moves BETWEEN executives ============================
  // Group as a whole moves apart to the sides, camera pushes through the gap.
  if (execItemRefs.current) {
    execItemRefs.current.forEach((el, i) => {
      if (!el) return;
      const dir = i < 2 ? -1 : i > 2 ? 1 : 0;
      tl.to(el, {
        x: `+=${dir * 500}`,
        scale: 1.6,
        opacity: 0,
        filter: "brightness(0.4) blur(3px)",
        duration: 6,
      }, 58);
    });
  }
  if (execCardRefs.current) {
    execCardRefs.current.forEach((el) => el && tl.to(el, { opacity: 0, duration: 3 }, 58));
  }
  if (execSpotRefs.current) {
    execSpotRefs.current.forEach((el) => el && tl.to(el, { opacity: 0, duration: 3 }, 58));
  }

  // Terrace pushes deeper, transitions to Shot_05
  tl.to(shot04Ref.current, { scale: 1.35, duration: 6 }, 58);
  tl.to(shot04Ref.current, { opacity: 0, filter: "blur(6px)", duration: 5 }, 62);
  tl.to(shot05Ref.current, { opacity: 1, scale: 1.02, duration: 8 }, 60);

  // Hide council layer completely once past
  if (councilRef.current) tl.to(councilRef.current, { opacity: 0, duration: 3 }, 63);

  // ===== 64-72  Shot_05 close-in, doors open ================================
  tl.to(shot05Ref.current, { scale: 1.45, duration: 8 }, 64);
  tl.to(doorsRef.current, { opacity: 1, duration: 3 }, 68);
  tl.to(doorSeamRef.current, { opacity: 1, scaleY: 1, duration: 3 }, 70);
  tl.to(doorLeftRef.current, { x: "-110%", duration: 8, ease: "power2.inOut" }, 72);
  tl.to(doorRightRef.current, { x: "110%", duration: 8, ease: "power2.inOut" }, 72);
  tl.to(doorSeamRef.current, { opacity: 0, duration: 2 }, 75);
  tl.to(shot05Ref.current, { scale: 1.75, opacity: 0, duration: 6 }, 74);
  // Aggressively hide doors AND their child effects — no ghost outline over lobby
  tl.to(doorsRef.current, { opacity: 0, duration: 1.5 }, 78);
  tl.set(doorsRef.current, { visibility: "hidden" }, 80);

  // ===== 72-80  LOBBY travel ================================================
  tl.to(lobbySceneRef.current, { opacity: 1, scale: 1.05, duration: 8 }, 76);
  tl.to(lobbySceneRef.current, { scale: 1.35, duration: 6 }, 82);

  // ===== 80-88  BOARDROOM arrives ==========================================
  tl.to(lobbySceneRef.current, { opacity: 0, scale: 1.6, filter: "blur(4px)", duration: 5 }, 86);
  tl.to(boardroomRef.current, { opacity: 1, scale: 1.02, duration: 6 }, 84);
  tl.to(boardroomRef.current, { scale: 1.08, duration: 6 }, 90);

  // ===== 88-95  Executives walk in and take seats ==========================
  if (walkerRefs.current) {
    walkerRefs.current.forEach((el, i) => {
      if (!el) return;
      tl.to(el, {
        opacity: 1,
        duration: 1.8,
      }, 88 + i * 0.6);
      // From offscreen side to seat position — CSS var --seat-x/--seat-y
      tl.fromTo(el,
        { "--enter": 1 },
        { "--enter": 0, duration: 3, ease: "power2.out" },
        88 + i * 0.6
      );
    });
  }

  // Welcome overlay fades in with the boardroom logo
  tl.to(welcomeRef.current, { opacity: 1, duration: 2 }, 92);
  if (welcomeEyebrowRef.current)
    tl.to(welcomeEyebrowRef.current, { opacity: 1, y: 0, duration: 2 }, 92);
  tl.to(letters, {
    opacity: 1, y: 0, duration: 5,
    stagger: { each: 0.18, from: "start" },
  }, 92.4);

  // ===== 95-100 Logo materialises + prompt tease ==========================
  tl.to(boardroomLogoRef.current, { opacity: 1, scale: 1, duration: 3 }, 95);
  if (welcomeSubRef.current) tl.to(welcomeSubRef.current, { opacity: 1, y: 0, duration: 2 }, 96);
  if (welcomeTeaseRef.current) tl.to(welcomeTeaseRef.current, { opacity: 1, y: 0, duration: 2 }, 97);
  tl.to(boardroomPromptRef.current, { opacity: 1, y: 0, duration: 2 }, 98);

  return tl;
}
