import React, { forwardRef } from "react";

/**
 * Doors — Scene 7
 * Two vertical panels that slide apart, revealing blue light.
 * Refs are attached to individual doors so the timeline can control them.
 */
const Doors = forwardRef(function Doors({ leftRef, rightRef, seamRef }, ref) {
  return (
    <div className="doors" ref={ref} data-testid="doors">
      {/* Radial light burst behind doors — dramatic bloom when they open */}
      <div className="door-burst" aria-hidden="true" />
      <div className="door-seam" ref={seamRef} aria-hidden="true" />
      <div className="door left" ref={leftRef} aria-hidden="true">
        <div className="door-panel-detail" />
      </div>
      <div className="door right" ref={rightRef} aria-hidden="true">
        <div className="door-panel-detail" />
      </div>
      {/* Particles streaming out when doors part */}
      <div className="door-particles" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className="door-particle" style={{
            "--pi": i,
            "--pd": `${(i * 0.35) % 3.2}s`,
          }} />
        ))}
      </div>
    </div>
  );
});

export default Doors;
