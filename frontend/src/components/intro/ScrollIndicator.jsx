import React, { forwardRef } from "react";

/**
 * ScrollIndicator — subtle "SCROLL TO BEGIN" prompt.
 * Fades out after the very first scroll frames.
 */
const ScrollIndicator = forwardRef(function ScrollIndicator(_, ref) {
  return (
    <div
      className="scroll-indicator"
      ref={ref}
      data-testid="scroll-indicator"
    >
      <span>Scroll to Begin</span>
      <span className="line" aria-hidden="true" />
    </div>
  );
});

export default ScrollIndicator;
