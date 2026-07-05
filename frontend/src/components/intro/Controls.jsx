import React, { useEffect, useState } from "react";

const CHAPTERS = [
  { id: "arrival",   label: "Arrival",       progress: 0.02 },
  { id: "council",   label: "The Council",   progress: 0.28 },
  { id: "entry",     label: "Entry",         progress: 0.55 },
  { id: "lobby",     label: "The Lobby",     progress: 0.72 },
  { id: "boardroom", label: "Boardroom",     progress: 0.88 },
];

/**
 * SkipIntroButton — top-right, fades in after 3s of Scene-1 inactivity.
 * Clicking scrolls straight to the boardroom.
 */
export function SkipIntroButton({ onSkip }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let t;
    const arm = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        // Only reveal if we're still near the top (Scene 1)
        if (window.scrollY < window.innerHeight * 0.4) setVisible(true);
      }, 3000);
    };
    const onScroll = () => setVisible(false);
    arm();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", arm, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", arm);
    };
  }, []);

  return (
    <button
      type="button"
      className={`skip-intro ${visible ? "is-visible" : ""}`}
      onClick={onSkip}
      data-testid="skip-intro-button"
      aria-label="Skip intro"
    >
      <span>Skip Intro</span>
      <span className="skip-arrow">→</span>
    </button>
  );
}

/**
 * ReplayChapters — chapter picker that appears at the end of the intro.
 * Lets the user rescrub to any chapter.
 */
export function ReplayChapters({ visible, onJump }) {
  return (
    <div
      className={`replay-chapters ${visible ? "is-visible" : ""}`}
      data-testid="replay-chapters"
    >
      <div className="replay-label">Replay Chapter</div>
      <div className="replay-list">
        {CHAPTERS.map((ch, i) => (
          <button
            key={ch.id}
            type="button"
            className="replay-btn"
            onClick={() => onJump(ch.progress)}
            data-testid={`replay-${ch.id}`}
          >
            <span className="replay-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="replay-name">{ch.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export { CHAPTERS };
