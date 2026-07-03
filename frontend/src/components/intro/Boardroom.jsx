import React, { forwardRef } from "react";
import { EXECUTIVES } from "./TravellingCouncil";
import boardroomImg from "../../assets/interior/boardroom.png";

/**
 * Boardroom — final scene.
 * Uses the penthouse boardroom photograph. Five executive silhouettes
 * walk into frame and take their seats around the table.
 *
 * Seat positions are tuned to the perspective of the provided image
 * (long table receding to vanishing point, chairs on both sides).
 */
const SEATS = [
  { side: "left",  x: 24,  y: 68, scale: 0.9 },
  { side: "right", x: 76,  y: 68, scale: 0.9 },
  { side: "left",  x: 32,  y: 78, scale: 1.05 },
  { side: "right", x: 68,  y: 78, scale: 1.05 },
  { side: "head",  x: 50,  y: 60, scale: 0.75 },
];

const Boardroom = forwardRef(function Boardroom(
  { walkerRefs, logoRef, promptRef },
  ref
) {
  return (
    <div className="scene-layer boardroom" ref={ref} data-testid="boardroom">
      <img src={boardroomImg} alt="" draggable={false} />
      <div className="scene-tint scene-tint--boardroom" />

      {/* Walking executives — take their seats */}
      <div className="boardroom-walkers">
        {EXECUTIVES.map((exec, i) => {
          const seat = SEATS[i];
          return (
            <div
              key={exec.id}
              className={`walker walker-${seat.side}`}
              ref={(el) => {
                if (walkerRefs.current) walkerRefs.current[i] = el;
              }}
              style={{
                "--seat-x": `${seat.x}%`,
                "--seat-y": `${seat.y}%`,
                "--seat-scale": seat.scale,
                "--sig": exec.signature,
              }}
              data-testid={`walker-${exec.id}`}
            >
              <img
                src={exec.img}
                alt={`${exec.name} — ${exec.role}`}
                draggable={false}
                className="walker-img"
              />
            </div>
          );
        })}
      </div>

      {/* Big screen COUNCIL-AI logo — materializes at end */}
      <div className="boardroom-logo" ref={logoRef} data-testid="boardroom-logo">
        <div className="boardroom-logo-inner">COUNCIL-AI</div>
        <div className="boardroom-logo-sub">The Council Is Convened</div>
      </div>

      {/* Awaiting Directive prompt */}
      <div className="boardroom-prompt" ref={promptRef}>
        <span className="prompt-caret">▍</span>
        <span className="prompt-text">State your challenge…</span>
      </div>
    </div>
  );
});

export default Boardroom;
