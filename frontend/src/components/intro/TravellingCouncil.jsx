import React, { forwardRef } from "react";

import ceoImg   from "../../assets/characters/CEO.png";
import cfoImg   from "../../assets/characters/CFO.png";
import cmoImg   from "../../assets/characters/Marketing.png";
import cooImg   from "../../assets/characters/project_manager.png";
import risk     from "../../assets/characters/Risk_advisor.png";

/**
 * EXECUTIVES — 5 real character portraits provided by the user.
 * Mapped to executive roles + signature accent colors.
 * The `img` is a voxel/Minecraft-style 3D render with transparent bg.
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
 * During travel they're dimmed (via CSS filter set by GSAP timeline). On Shot_04
 * the Star-Trek reveal brightens each in sequence with their dossier card.
 */
const TravellingCouncil = forwardRef(function TravellingCouncil(
  { groupRef, itemRefs, cardRefs, spotlightRefs },
  _ref
) {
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

          <div
            className="exec-card"
            ref={(el) => { if (cardRefs.current) cardRefs.current[i] = el; }}
            style={{ "--sig": exec.signature }}
          >
            <div className="exec-card-index">
              EXEC · {String(i + 1).padStart(2, "0")}
            </div>
            <div className="exec-card-name">{exec.name}</div>
            <div className="exec-card-role">{exec.role}</div>
            <div className="exec-card-domain">{exec.domain}</div>
            <div className="exec-card-line" />
          </div>
        </div>
      ))}
    </div>
  );
});

export default TravellingCouncil;
