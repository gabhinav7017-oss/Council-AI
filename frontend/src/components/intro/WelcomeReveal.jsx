import React, { forwardRef } from "react";

const TITLE = "Welcome to Council-AI";

/**
 * WelcomeReveal — Scene 9
 * Letter-by-letter reveal of the welcome title.
 * Timeline staggers `.letter` opacity + translateY.
 */
const WelcomeReveal = forwardRef(function WelcomeReveal(
  { subRef, teaseRef, eyebrowRef },
  ref
) {
  return (
    <div className="welcome-reveal" ref={ref} data-testid="welcome-reveal">
      <div className="welcome-eyebrow" ref={eyebrowRef}>
        Council Assembled
      </div>
      <h2 className="welcome-title" data-testid="welcome-title">
        {TITLE.split("").map((ch, i) => (
          <span
            key={i}
            className="letter"
            data-letter
            style={{ whiteSpace: ch === " " ? "pre" : "normal" }}
          >
            {ch}
          </span>
        ))}
      </h2>
      <p className="welcome-sub" ref={subRef}>
        The council is convening. Executive AI agents are taking their seats.
      </p>
      <p className="welcome-tease" ref={teaseRef}>
        Chapter 02 · Meet the Executives · Coming Soon
      </p>
    </div>
  );
});

export default WelcomeReveal;
