import React, { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import IntroViewport from "../components/intro/IntroViewport";
import { buildIntroTimeline, playIntroEntrance } from "../animations/introMasterTimeline";
import { SkipIntroButton, ReplayChapters, CHAPTERS } from "../components/intro/Controls";
import "../styles/intro.css";

/**
 * Intro — Chapter 01 of COUNCIL-AI.
 * Owns scroll driver, Lenis smoothing, master timeline, and the
 * chapter HUD / skip / replay controls.
 */
export default function Intro() {
  const scrollRef = useRef(null);
  const viewportRef = useRef(null);
  const shot01Ref = useRef(null);
  const shot02Ref = useRef(null);
  const shot04Ref = useRef(null);
  const shot05Ref = useRef(null);
  const lobbySceneRef = useRef(null);
  const boardroomRef = useRef(null);
  const doorsRef = useRef(null);
  const doorLeftRef = useRef(null);
  const doorRightRef = useRef(null);
  const doorSeamRef = useRef(null);
  const heroRef = useRef(null);
  const scrollHintRef = useRef(null);
  const welcomeRef = useRef(null);
  const welcomeSubRef = useRef(null);
  const welcomeTeaseRef = useRef(null);
  const welcomeEyebrowRef = useRef(null);
  const blackoutRef = useRef(null);
  const councilRef = useRef(null);
  const execItemRefs = useRef([]);
  const execCardRefs = useRef([]);
  const execSpotRefs = useRef([]);
  const walkerRefs = useRef([]);
  const boardroomLogoRef = useRef(null);
  const boardroomPromptRef = useRef(null);
  const cardHostRef = useRef(null);
  const timeRef = useRef(null);
  const lenisRef = useRef(null);

  const [progress, setProgress] = useState(0);
  const [showReplay, setShowReplay] = useState(false);

  // Live HUD clock
  useEffect(() => {
    const upd = () => {
      if (!timeRef.current) return;
      const d = new Date();
      const p = (n) => n.toString().padStart(2, "0");
      timeRef.current.textContent = `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
    };
    upd();
    const id = setInterval(upd, 1000);
    return () => clearInterval(id);
  }, []);

  // Lenis smooth scroll integrated with ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.35,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  // Master timeline
  useEffect(() => {
    const refs = {
      scrollRef, viewportRef,
      shot01Ref, shot02Ref, shot04Ref, shot05Ref,
      lobbySceneRef, boardroomRef,
      doorsRef, doorLeftRef, doorRightRef, doorSeamRef,
      heroRef, scrollHintRef, welcomeRef,
      welcomeSubRef, welcomeTeaseRef, welcomeEyebrowRef,
      blackoutRef,
      councilRef, execItemRefs, execCardRefs, execSpotRefs,
      walkerRefs, boardroomLogoRef, boardroomPromptRef,
      onProgress: setProgress,
    };

    let cancelled = false;
    let tl;
    const entrance = playIntroEntrance(refs);

    const decode = async () => {
      const imgs = document.querySelectorAll(".intro-viewport img");
      await Promise.all(
        Array.from(imgs).map((img) =>
          img.decode ? img.decode().catch(() => {}) : Promise.resolve()
        )
      );
    };

    decode().then(() => {
      if (cancelled) return;
      const attach = () => {
        if (cancelled) return;
        tl = buildIntroTimeline(refs);
      };
      if (entrance && entrance.isActive()) entrance.eventCallback("onComplete", attach);
      else attach();
    });

    return () => {
      cancelled = true;
      if (tl) {
        tl.scrollTrigger?.kill();
        tl.kill();
      }
    };
  }, []);

  // Reveal replay chapter UI when we reach the end
  useEffect(() => {
    setShowReplay(progress > 0.96);
  }, [progress]);

  // Compute current chapter for HUD
  const currentChapter = (() => {
    let cur = CHAPTERS[0];
    for (const c of CHAPTERS) if (progress >= c.progress) cur = c;
    return cur;
  })();

  // Scroll navigation helpers
  const scrollToProgress = (p) => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const target = Math.min(scrollable, Math.max(0, p * scrollable));
    if (lenisRef.current) lenisRef.current.scrollTo(target, { duration: 1.6 });
    else window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <section className="intro-root" data-testid="intro-section">
      {/* Persistent HUD */}
      <div className="intro-hud" data-testid="intro-hud">
        <div className="hud-mark">
          <span className="hud-dot" />
          <span>COUNCIL-AI · Chapter 01</span>
        </div>
        <div className="hud-center" data-testid="hud-chapter">
          {currentChapter.label.toUpperCase()}
        </div>
        <div className="hud-time" ref={timeRef}>00:00:00</div>
      </div>

      {/* Skip Intro (fades in after 3s inactivity) */}
      <SkipIntroButton onSkip={() => scrollToProgress(0.985)} />

      {/* Replay chapter picker (appears at end) */}
      <ReplayChapters visible={showReplay} onJump={scrollToProgress} />

      {/* Scroll driver — extended for 5 chapters */}
      <div className="intro-scroll" ref={scrollRef} data-testid="intro-scroll">
        <IntroViewport
          viewportRef={viewportRef}
          shot01Ref={shot01Ref} shot02Ref={shot02Ref}
          shot04Ref={shot04Ref} shot05Ref={shot05Ref}
          lobbySceneRef={lobbySceneRef} boardroomRef={boardroomRef}
          doorsRef={doorsRef} doorLeftRef={doorLeftRef}
          doorRightRef={doorRightRef} doorSeamRef={doorSeamRef}
          heroRef={heroRef} scrollHintRef={scrollHintRef}
          welcomeRef={welcomeRef} welcomeSubRef={welcomeSubRef}
          welcomeTeaseRef={welcomeTeaseRef} welcomeEyebrowRef={welcomeEyebrowRef}
          blackoutRef={blackoutRef}
          councilRef={councilRef} execItemRefs={execItemRefs}
          execCardRefs={execCardRefs} execSpotRefs={execSpotRefs}
          walkerRefs={walkerRefs}
          boardroomLogoRef={boardroomLogoRef}
          boardroomPromptRef={boardroomPromptRef}
          cardHostRef={cardHostRef}
        />
      </div>
    </section>
  );
}
