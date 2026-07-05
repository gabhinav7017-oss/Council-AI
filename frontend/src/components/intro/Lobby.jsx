import React, { forwardRef, useMemo } from "react";

/**
 * Lobby — Scenes 8-9
 * Pure CSS futuristic interior. No images used here — depth is
 * created via perspective grid, light beams, pillars, and particles.
 */
const Lobby = forwardRef(function Lobby(_, ref) {
  const particles = useMemo(
    () =>
      Array.from({ length: 24 }).map((_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 12,
        duration: 10 + Math.random() * 8,
        size: 1 + Math.random() * 2.5,
      })),
    []
  );

  return (
    <div className="lobby" ref={ref} data-testid="lobby">
      <div className="lobby-beam" aria-hidden="true" />
      <div className="lobby-horizon" aria-hidden="true" />
      <div className="lobby-pillar p1" aria-hidden="true" />
      <div className="lobby-pillar p2" aria-hidden="true" />
      <div className="lobby-pillar p3" aria-hidden="true" />
      <div className="lobby-pillar p4" aria-hidden="true" />
      <div className="lobby-floor" aria-hidden="true" />
      <div className="lobby-particles" aria-hidden="true">
        {particles.map((p, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
});

export default Lobby;
