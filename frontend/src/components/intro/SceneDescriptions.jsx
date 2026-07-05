import React from "react";

/**
 * SceneDescriptions — Overlay text panels that appear in each chapter
 * of the intro, explaining what Council-AI is and how it works.
 *
 * Each description is positioned absolutely inside the viewport and
 * driven by the master timeline (opacity/translate via refs).
 */
export const SCENE_DESCRIPTIONS = [
  {
    id: "arrival",
    chapter: "01",
    title: "The Vision",
    heading: "AI-Powered Executive Council",
    body: "Council-AI is a multi-agent AI system built on Google's Agent Development Kit. It simulates a full C-Suite boardroom — five specialized AI executives who analyze your business challenges from every strategic angle.",
    detail: "Powered by Google Agent Development Kit · Gemini 2.5",
  },
  {
    id: "council",
    chapter: "02",
    title: "The Executives",
    heading: "Five Minds. One Mission.",
    body: "Each executive is a specialized AI agent with domain expertise — CEO (Strategy), CTO (Technology), CFO (Finance), CMO (Marketing), and CRA (Risk & Compliance). They collaborate through a structured workflow pipeline.",
    detail: "Powered by Gemini 2.5 Flash · MCP Tool Servers",
  },
  {
    id: "entry",
    chapter: "03",
    title: "The Security Gate",
    heading: "Trust Before Entry",
    body: "Every request passes through a Security Checkpoint first — PII detection, injection attack prevention, and content validation. Sensitive data is automatically redacted before reaching the executives.",
    detail: "Zero-trust architecture · Real-time audit logging",
  },
  {
    id: "lobby",
    chapter: "04",
    title: "The Workflow",
    heading: "Orchestrated Intelligence",
    body: "The CEO receives your challenge and delegates to specialized executives via AgentTools. Each expert analyses independently, then the Chief Risk Advisor reviews all recommendations before the CEO delivers the final decision.",
    detail: "Security → CEO → CTO/CFO/CMO → CRA → Final Decision",
  },
  {
    id: "boardroom",
    chapter: "05",
    title: "The Boardroom",
    heading: "State Your Challenge",
    body: "The Council is assembled. Type your business challenge and watch five AI executives deliberate in real-time — delivering comprehensive analysis, risk assessment, and a unified strategic recommendation.",
    detail: "Human-in-the-loop · Session memory · Structured output",
  },
];

export default function SceneDescriptions({ refs }) {
  return (
    <>
      {SCENE_DESCRIPTIONS.map((scene, i) => (
        <div
          key={scene.id}
          className={`scene-desc scene-desc--${scene.id}`}
          ref={(el) => { if (refs.current) refs.current[i] = el; }}
          data-testid={`scene-desc-${scene.id}`}
          style={{ opacity: 0 }}
        >
          <div className="scene-desc-chapter">
            Chapter {scene.chapter} · {scene.title}
          </div>
          <h3 className="scene-desc-heading">{scene.heading}</h3>
          <p className="scene-desc-body">{scene.body}</p>
          <div className="scene-desc-detail">
            <span className="scene-desc-line" />
            {scene.detail}
          </div>
        </div>
      ))}
    </>
  );
}
