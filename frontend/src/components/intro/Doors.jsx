import React, { forwardRef } from "react";

/**
 * Doors — Scene 7
 * Two vertical panels that slide apart, revealing blue light.
 * Refs are attached to individual doors so the timeline can control them.
 */
const Doors = forwardRef(function Doors({ leftRef, rightRef, seamRef }, ref) {
  return (
    <div className="doors" ref={ref} data-testid="doors">
      <div className="door-seam" ref={seamRef} aria-hidden="true" />
      <div className="door left" ref={leftRef} aria-hidden="true" />
      <div className="door right" ref={rightRef} aria-hidden="true" />
    </div>
  );
});

export default Doors;
