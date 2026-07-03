import React, { forwardRef } from "react";
import { EXECUTIVES } from "./TravellingCouncil";
import boardroomImg from "../../assets/interior/boardroom.png";

/**
 * Boardroom — final scene.
 * Seating arrangement based on user's reference image:
 *   - CEO at head of table (far, front-facing, framed by the big screen)
 *   - CFO seated left-mid, CRO seated right-mid
 *   - CTO seated front-left, CMO seated front-right
 * All five characters face the camera in a symmetric conference formation.
 */
const SEATS = [
  // [ceo, cto, cfo, cmo, cro]  — order matches EXECUTIVES export
  { key: "ceo", x: 50, y: 40, scale: 0.55, side: "head"  },  // CEO — head of table
  { key: "cto", x: 15, y: 78, scale: 1.15, side: "left"  },  // CTO — front-left
  { key: "cfo", x: 30, y: 55, scale: 0.78, side: "left"  },  // CFO — mid-left
  { key: "cmo", x: 85, y: 78, scale: 1.15, side: "right" },  // CMO — front-right
  { key: "cro", x: 70, y: 55, scale: 0.78, side: "right" },  // CRO — mid-right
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
