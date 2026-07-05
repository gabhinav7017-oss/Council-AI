# AI Headquarters – Submission Writeup

## 1. Problem Statement
Many corporate entities suffer from siloed decision-making. Important strategic plans, technical designs, financial estimates, and marketing strategies are often proposed without concurrent cross-functional verification, leading to high operational risks, budgeting errors, and missed opportunities. Additionally, directly sending un-sanitized prompts to LLMs poses security hazards, including leakage of sensitive Personally Identifiable Information (PII) and vulnerability to prompt injection attacks.

## 2. Solution Overview
The AI Headquarters is a multi-agent corporate intelligence boardroom built using **Google's Agent Development Kit (ADK)** and the **Model Context Protocol (MCP)**. It integrates:
1. A **Security Gatekeeper Checkpoint** node that intercepts all requests.
2. A **CEO Orchestrator** who dynamically routes projects to specialised executives.
3. Three **Executive Advisors** (CTO, CFO, CMO) each carrying permissions to invoke custom-built domain tools.
4. A **Chief Risk Advisor** who audits proposed plans before final sign-off.
5. A **CEO Finalizer** that synthesizes individual executive plans into a consolidated boardroom resolution.

---

## 3. System Architecture
The application runs as a decoupled client-server architecture:
- **Frontend**: A premium React 19 visual interface displaying executive meetings, live streaming chat logs, thinking bubbles, and tool invocation status.
- **Backend**: A Python ASGI service (FastAPI) wrapping around the ADK agent engine and registering background tasks.
- **MCP Server**: A stdio-based Python process exposing domain-specific functions.

---

## 4. Executive Responsibilities
Each executive agent is defined in their own module:
- **CEO (Aura Vekkar)** (`backend/executives/ceo.py`): Orchestrates delegation using the ADK `AgentTool` class and performs final decision summaries.
- **CTO (Ryn Halvorsen)** (`backend/executives/cto.py`): Focuses on software architecture and system components. Exposes `search_technical_knowledge`.
- **CFO (Ilse Marchetti)** (`backend/executives/cfo.py`): Reviews investments, capital, ROI, and costs. Exposes `calculate_financials`.
- **CMO (Sena Okafor)** (`backend/executives/cmo.py`): Oversees market growth and marketing channels. Exposes `evaluate_market`.
- **Chief Risk Advisor (Vale Corvino)** (`backend/executives/cra.py`): Independent agent auditing proposals. Exposes `assess_risk`.

---

## 5. Workflow Graph
Implemented in `backend/app/agent.py`, the workflow enforces a strict corporate governance path:
- **`START` -> `security_checkpoint`**: Validates prompt input. If blocked, yields a warning and stops.
- **`security_checkpoint` -> `ceo_orchestrate`**: CEO delegates to executives sequentially based on project requirements.
- **`ceo_orchestrate` -> `cra_review`**: The Chief Risk Advisor analyzes the generated plan.
- **`cra_review` -> `ceo_finalize`**: CEO completes the meeting and delivers the final boardroom brief.

---

## 6. Security Design
The security architecture is located in `backend/security/security.py`:
- **PII Redaction**: Regular expression patterns scan for Emails, Credit Cards, Phone numbers, PAN numbers, Aadhaar numbers, Credentials, and IP addresses. Matches are replaced with `[REDACTED_<TYPE>]`.
- **Prompt Injection Checker**: Scans for standard system instructions overrides.
- **Role Permission Checks**: Confirms that only authorized agents can trigger specific tools.
- **Structured Audit Logging**: Write entries with UTC timestamps to `backend/data/audit_log.json`, keeping developer keys and API tokens sanitized.

---

## 7. MCP Integration
The server `backend/mcp_server.py` implements the FastMCP stdio transport layer.
- **Dynamic Tool Filter**: Inside each executive file, the agent uses `McpToolset` configured with a `tool_filter` matching only their assigned tool name. This prevents privilege escalation or cross-role usage.

---

## 8. Human-In-The-Loop (HITL)
When the CEO orchestrator detects that request parameters are highly ambiguous, it yields a `RequestInput` state suspending the ADK agent engine. This triggers the frontend to render an interactive modal asking the user for clarifying inputs (e.g., project scale or budget bounds) before resuming graph iteration.

---

## 9. Testing Strategy
Our verification plan checks each component layer:
- **Security Tests** (`backend/tests/integration/test_security.py`): Validates redactors, injectors, logs, and validator exceptions.
- **MCP Server Tests** (`backend/tests/integration/test_mcp_tools.py`): Verifies tool list discovery and validation results.
- **Graph Tests** (`backend/tests/integration/test_agent.py`): Runs the complete multi-agent workflow compile sequence under the ADK framework.

---

## 10. Business Value & Scalability
- **Governance compliance**: Validates corporate proposals via independent Risk and Security audits.
- **Extensible Architecture**: New roles (e.g. Chief Product Officer) or tools can be registered simply by adding them to the MCP server and configuring their tool filter permissions.
