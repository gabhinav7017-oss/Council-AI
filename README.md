# Council-AI – Multi-Executive AI System

An AI-powered executive decision platform built using Google ADK that integrates a Multi-Agent backend with an existing cinematic React frontend.

---

## Project Cover Banner
![Cover Banner](./assets/cover_banner.png)

---

## Problem & Solution

### The Problem
In traditional companies, strategic, financial, technical, and marketing choices are often made in isolation. Siloed corporate decision-making leads to high risks, coordination failures, and delayed product validation.

### The Solution
Council-AI solves this by simulating a unified, secured, and automated executive committee. Utilizing **Google's Agent Development Kit (ADK)** and the **Model Context Protocol (MCP)**, the platform coordinates five specialized AI executives (CEO, CTO, CFO, CMO, and Chief Risk Advisor) to analyze and finalize business proposals in real time.

---

## Prerequisites
Ensure the following are installed:
- **Python 3.11+**
- **Node.js 20+**
- **uv**: Python package manager
- **Google Agents CLI** (acli)
- **Gemini API Key** (placed in `.env`)
- **Git**

---

## Quick Start

### 1. Clone Repository & Configure Environment
Navigate into the workspace root and copy the example environment file:
```powershell
cp backend/.env.example backend/.env
```
Ensure your `GOOGLE_API_KEY` is registered inside `backend/.env`.

### 2. Launch Backend & Frontend
Run the repository root powershell command to automatically install dependencies and start both servers:
```powershell
./run-council.ps1
```
- **Frontend URL**: `http://127.0.0.1:3000`
- **Backend API URL**: `http://127.0.0.1:8001/`

---

## Project Structure
```
AI-Headquarters/
├── assets/                       # Image assets and diagrams
├── frontend/                     # React 19 Frontend UI (GSAP/Lenis animations)
├── backend/                      # Google ADK Backend Project
│   ├── app/                      # Core backend application
│   │   ├── agent.py              # ADK Workflow Graph definition
│   │   ├── config.py             # Environment configuration manager
│   │   ├── fast_api_app.py       # FastAPI runner integration
│   │   └── app_utils/            # Helper scripts & adapters
│   ├── executives/               # Corporate agent files
│   │   ├── ceo.py                # Aura Vekkar (CEO Orchestrator)
│   │   ├── cto.py                # Ryn Halvorsen (CTO Tool-user)
│   │   ├── cfo.py                # Ilse Marchetti (CFO Tool-user)
│   │   ├── cmo.py                # Sena Okafor (CMO Tool-user)
│   │   └── cra.py                # Vale Corvino (Chief Risk Advisor)
│   ├── security/                 # Security modules
│   │   └── security.py           # PII, injection & audit logger
│   ├── mcp_server.py             # Standalone stdio FastMCP server
│   ├── pyproject.toml            # Backend dependencies config
│   ├── Makefile                  # Local dev scripts
│   └── test_report.md            # Test validation log
├── memory/                       # Local knowledge base
│   └── PRD.md                    # Core requirements doc
└── README.md                     # Top-level quick start guide
```

---

## Architecture Diagram
```
        [User Request]
              │
              ▼
    ┌───────────────────┐
    │Security Checkpoint│  ◄── PII Redaction & Prompt Injection Check
    └─────────┬─────────┘
              │ (If Validated)
              ▼
    ┌───────────────────┐
    │   CEO Agent (Aura)│  ◄── Coordinator / Orchestrator
    └─────────┬─────────┘
              │ (Delegation via AgentTool)
              ├───────────────────────┼───────────────────────┐
              ▼                       ▼                       ▼
    ┌───────────────────┐   ┌───────────────────┐   ┌───────────────────┐
    │  CTO Agent (Ryn)  │   │  CFO Agent (Ilse) │   │  CMO Agent (Sena) │
    │ (Tech / MCP Tool) │   │ (Cost / MCP Tool) │   │(Market / MCP Tool)│
    └─────────┬─────────┘   └─────────┬─────────┘   └─────────┬─────────┘
              │                       │                       │
              └───────────────────────┼───────────────────────┘
                                      │
                                      ▼
                            ┌───────────────────┐
                            │  CRA Agent (Vale) │  ◄── Risk Assessment / Verification
                            └─────────┬─────────┘
                                      │
                                      ▼
                            ┌───────────────────┐
                            │  CEO Finalizer    │  ◄── Formulates Final Recommendation
                            └─────────┬─────────┘
                                      │
                                      ▼
                                [User Output]
```

---

## Features
- **Multi-Agent Executive System**: Coordinates CEO, CTO, CFO, CMO, and CRA in a unified decision flow.
- **Google ADK Workflow**: A reliable linear workflow graph (`START` -> `security_checkpoint` -> `ceo_orchestrate` -> `cra_review` -> `ceo_finalize`).
- **MCP Server**: Independent FastMCP server serving 5 domain-specific tools over `stdio`.
- **Security Checkpoint**: Centralized input sanitization, 10-type PII redaction, prompt injection protection, and structured JSON audit logging.
- **Human-In-The-Loop**: Supports `RequestInput` yields inside the CEO orchestrator to query users for clarification if requirements are ambiguous.

---

## Manual Test Cases

### Test Case 1: Technical System Request
- **Input**: `"Design an AI-powered inventory system."`
- **Expected Flow**:
  1. `Security Checkpoint`: Validates input, logs transaction in `audit_log.json`, passes to CEO.
  2. `CEO`: Detects technical request, invokes CTO agent via `AgentTool`.
  3. `CTO`: Invokes `search_technical_knowledge` MCP tool to scan requirements, produces architectural recommendation.
  4. `CRA`: Assesses technical and operational integration risks.
  5. `CEO`: Finalizes response summarizing architecture and technology recommendations.
- **Expected Final Output**: Detailed system design with architectural recommendations and database setups.

### Test Case 2: Financial Calculation
- **Input**: `"Estimate the budget for launching a SaaS startup with $20000 cost."`
- **Expected Flow**:
  1. `Security Checkpoint`: Validates input, logs transaction.
  2. `CEO`: Routes request to CFO agent.
  3. `CFO`: Runs `calculate_financials` MCP tool (ROI/NPV), estimates forecast.
  4. `CRA`: Performs risk checks (capital allocation).
  5. `CEO`: Generates budget report.
- **Expected Final Output**: Financial ROI breakdown and amortization schedule.

### Test Case 3: Marketing Launch
- **Input**: `"Create a launch strategy for a new B2B AI developer product."`
- **Expected Flow**:
  1. `Security Checkpoint`: Validates prompt.
  2. `CEO`: Directs query to CMO.
  3. `CMO`: Calls `evaluate_market` MCP tool to pull developer-persona templates.
  4. `CRA`: Validates branding compliance.
  5. `CEO`: Delivers GTM document.
- **Expected Final Output**: Actionable marketing persona and content calendar.

---

## Troubleshooting

### 1. Missing API Key
- **Error**: `google_genai.errors.APIError` or `DefaultCredentialsError`.
- **Fix**: Check `backend/.env` for `GOOGLE_API_KEY`. Brackets `<...>` must be removed.

### 2. MCP Server subprocess issues
- **Error**: Subprocess fails to launch or tool execution hangs.
- **Fix**: Ensure the `python` path is correct. The project uses `sys.executable` to dynamically find the parent virtual environment's interpreter, avoiding path mismatches.

### 3. Rate Limits
- **Error**: `429 ResourceExhausted` during test suites.
- **Fix**: Free tier model limits requests. Run tests sequentially.

---

## Known Limitations
- **Gemini Free Tier Quotas**: Free API keys are restricted to 5 RPM and 15 requests daily. Heavy execution will trigger standard 429 warnings.

---

## Visual Assets

### System Architecture Diagram
![Architecture Diagram](./assets/architecture_diagram.png)

### Boardroom Workflow Sequence Diagram
![Workflow Diagram](./assets/workflow_diagram.png)

### Executive Organizational Architecture Chart
![Executive Architecture](./assets/executive_architecture.png)

---

## Presentation & Demo
A complete presentation guide is available in `backend/DEMO_SCRIPT.txt`.
- **Duration**: ~5 Minutes
- **Content**: Walks through project motivation, cinematic frontend features, ADK multi-agent workflow architecture, security gatekeeper checks, and local MCP tool runs.
