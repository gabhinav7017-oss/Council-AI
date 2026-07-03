import React, { forwardRef } from "react";

/**
 * HeroContent — Scene 2
 * Outlined transparent "COUNCILAI" title with eyebrow + tagline.
 * Fully driven by the master timeline (opacity/translate refs).
 */
const HeroContent = forwardRef(function HeroContent(_, ref) {
  return (
    <div className="hero-content" ref={ref} data-testid="hero-content">
      <div className="hero-eyebrow" data-hero-eyebrow>
        AI Executive Ecosystem
      </div>
      <h1 className="hero-title" data-hero-title data-testid="hero-title">
        Council-AI
      </h1>
      <p className="hero-tagline" data-hero-tagline>
        Every Great Decision <br />
        Needs a <em>Great Council</em>.
      </p>
    </div>
  );
});

export default HeroContent;
