import React, { forwardRef } from "react";
import ExecSilhouette from "./ExecSilhouette";

/**
 * EXECUTIVES data — single source of truth.
 * signature = accent color per exec, used for rim light + intro card border.
 */
export const EXECUTIVES = [
  { id: "ceo", name: "Aura Vekkar",   role: "Chief Executive",  domain: "Strategy · Vision · Decision",   signature: "#f2c98a" },
  { id: "cto", name: "Ryn Halvorsen", role: "Chief Technology", domain: "Architecture · Engineering",     signature: "#7ecbff" },
  { id: "cfo", name: "Ilse Marchetti",role: "Chief Financial",  domain: "Capital · Forecast · Risk",      signature: "#9ef2b2" },
  { id: "cmo", name: "Sena Okafor",   role: "Chief Marketing",  domain: "Brand · Growth · Story",         signature: "#f5a3d4" },
  { id: "coo", name: "Vale Corvino",  role: "Chief Operating",  domain: "Ops · People · Execution",       signature: "#e5eaf5" },
];

/**
 * TravellingCouncil — the 5 silhouettes that ride with the camera
 * from Scene 1 through the terrace. GSAP timeline drives:
 *   - group opacity (fade in with hero)
 *   - group transform (parallax with camera)
 *   - stagger reveal → cards (spotlight per exec)
 *   - part / step aside at end of terrace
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
          ref={(el) => {
            if (itemRefs.current) itemRefs.current[i] = el;
          }}
          data-testid={`exec-${exec.id}`}
        >
          {/* Backlit spotlight — only visible during that exec's reveal */}
          <div
            className="exec-spot"
            ref={(el) => {
              if (spotlightRefs.current) spotlightRefs.current[i] = el;
            }}
            style={{ "--sig": exec.signature }}
            aria-hidden="true"
          />

          <div className="exec-figure">
            <ExecSilhouette variant={exec.id} accent={exec.signature} />
          </div>

          {/* Star-Trek style dossier card */}
          <div
            className="exec-card"
            ref={(el) => {
              if (cardRefs.current) cardRefs.current[i] = el;
            }}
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
