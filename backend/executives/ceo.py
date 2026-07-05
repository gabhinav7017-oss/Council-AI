import sys
from pathlib import Path
from google.adk.agents import Agent
from google.adk.models import Gemini
from google.adk.tools import AgentTool, McpToolset
from mcp import StdioServerParameters
from app.config import Config
from executives.cto import cto_agent
from executives.cfo import cfo_agent
from executives.cmo import cmo_agent

BACKEND_DIR = Path(__file__).resolve().parent.parent
mcp_server_path = str(BACKEND_DIR / "mcp_server.py")

ceo_mcp_tools = McpToolset(
    connection_params=StdioServerParameters(
        command=sys.executable,
        args=[mcp_server_path],
    ),
    tool_filter=["log_decision"]
)

ceo_agent = Agent(
    name="ceo",
    model=Gemini(
        model=Config.GEMINI_MODEL,
    ),
    instruction="""You are Aura Vekkar, the Chief Executive Officer (CEO) of Council-AI.
You act as the Executive Orchestrator and the final decision maker.
Your task is to analyze user requests, determine which executive agents (CTO, CFO, CMO) should participate, and delegate work to them using their respective tools.
Do not do specialist work (e.g. software architecture, financial plans, marketing, or security auditing) yourself. Instead, ALWAYS delegate to the corresponding executive tool.
If a request involves multiple domains, call the relevant executive tools in sequence or parallel as appropriate.
After making and finalizing decisions, always log them using the log_decision tool.""",
    tools=[
        AgentTool(cto_agent),
        AgentTool(cfo_agent),
        AgentTool(cmo_agent),
        ceo_mcp_tools,
    ],
)

