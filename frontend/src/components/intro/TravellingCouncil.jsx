import React, { forwardRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";

import ceoImg   from "../../assets/characters/CEO.png";
import cfoImg   from "../../assets/characters/CFO.png";
import cmoImg   from "../../assets/characters/Marketing.png";
import cooImg   from "../../assets/characters/project_manager.png";
import risk     from "../../assets/characters/Risk_advisor.png";

/**
 * EXECUTIVES — 5 real character portraits provided by the user.
 * Mapped to executive roles + signature accent colors.
 */
export const EXECUTIVES = [
  { id: "ceo", name: "Aura Vekkar",    role: "Chief Executive",       domain: "Strategy · Vision · Decision",   signature: "#f2c98a", img: ceoImg  },
  { id: "cto", name: "Ryn Halvorsen",  role: "Chief Technology",      domain: "Architecture · Engineering",     signature: "#7ecbff", img: cooImg  },
  { id: "cfo", name: "Ilse Marchetti", role: "Chief Financial",       domain: "Capital · Forecast · Discipline",signature: "#9ef2b2", img: cfoImg  },
  { id: "cmo", name: "Sena Okafor",    role: "Chief Marketing",       domain: "Brand · Growth · Story",         signature: "#f5a3d4", img: cmoImg  },
  { id: "cro", name: "Vale Corvino",   role: "Chief Risk Advisor",    domain: "Risk · Compliance · Foresight",  signature: "#e5eaf5", img: risk    },
];

/**
 * TravellingCouncil — 5 executives ride with the camera from Scene 1 to terrace.
 * The dossier `.exec-card` is rendered via React Portal into a host div that
 * lives outside the transformed `.council-layer`, so absolute/viewport-relative
 * positioning is not trapped by the parent's CSS transform.
 */
const TravellingCouncil = forwardRef(function TravellingCouncil(
  { groupRef, itemRefs, cardRefs, spotlightRefs, cardHostRef },
  _ref
) {
  // Trigger a re-render once the host ref is attached so createPortal
  // has a valid DOM node on the second paint.
  const [host, setHost] = useState(null);
  useEffect(() => {
    if (cardHostRef?.current) setHost(cardHostRef.current);
  }, [cardHostRef]);

  return (
    <div
      className="council-layer"
      ref={groupRef}
      data-testid="travelling-council"
    >
      {EXECUTIVES.map((exec, i) => (
        <div
          key={exec.id}
          className={`council-exec pos-${i}`}
          ref={(el) => { if (itemRefs.current) itemRefs.current[i] = el; }}
          data-testid={`exec-${exec.id}`}
        >
          <div
            className="exec-spot"
            ref={(el) => { if (spotlightRefs.current) spotlightRefs.current[i] = el; }}
            style={{ "--sig": exec.signature }}
            aria-hidden="true"
          />

          <div className="exec-figure">
            <img
              src={exec.img}
              alt={`${exec.name} — ${exec.role}`}
              draggable={false}
              className="exec-img"
            />
          </div>

          {/* Dossier card portaled to `.exec-card-host` (outside transformed parent).
              Ref is still captured in cardRefs so the GSAP timeline animates
              opacity/y identically. */}
          {host && createPortal(
            <div
              className={`exec-card exec-card-${i}`}
              ref={(el) => { if (cardRefs.current) cardRefs.current[i] = el; }}
              style={{ "--sig": exec.signature }}
              data-testid={`exec-card-${exec.id}`}
            >
              <div className="exec-card-index">
                EXEC · {String(i + 1).padStart(2, "0")}
              </div>
              <div className="exec-card-name">{exec.name}</div>
              <div className="exec-card-role">{exec.role}</div>
              <div className="exec-card-domain">{exec.domain}</div>
              <div className="exec-card-line" />
            </div>,
            host
          )}
        </div>
      ))}
    </div>
  );
});

export default TravellingCouncil;
