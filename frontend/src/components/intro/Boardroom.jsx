import React, { forwardRef } from "react";
import { EXECUTIVES } from "./TravellingCouncil";
import boardroomImg from "../../assets/interior/boardroom.png";

/**
 * Boardroom — final scene.
 * Seating arrangement based on user's reference: executives are actually SEATED
 * in the leather chairs, torso above chair back, cut off by clip-path at seat level.
 */
const SEATS = [
  { key: "ceo", x: 50, y: 46, scale: 0.48, side: "head"  },  // CEO — head of table (perspective-small)
  { key: "cto", x: 18, y: 66, scale: 0.85, side: "left"  },  // CTO — front-left, seated
  { key: "cfo", x: 32, y: 60, scale: 0.60, side: "left"  },  // CFO — mid-left, seated
  { key: "cmo", x: 82, y: 66, scale: 0.85, side: "right" },  // CMO — front-right, seated
  { key: "cro", x: 68, y: 60, scale: 0.60, side: "right" },  // CRO — mid-right, seated
];

const Boardroom = forwardRef(function Boardroom(
  { walkerRefs, logoRef, promptRef },
  ref
) {
  return (
    <div className="scene-layer boardroom" ref={ref} data-testid="boardroom">
      <img src={boardroomImg} alt="" draggable={false} />
      <div className="scene-tint scene-tint--boardroom" />

      {/* Walking executives — HIDDEN because the new boardroom image already
          has all 5 executives seated. Kept in DOM for timeline compatibility. */}
      <div className="boardroom-walkers" style={{ display: "none" }}>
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
