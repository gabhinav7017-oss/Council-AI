import sys
from pathlib import Path
from google.adk.agents import Agent
from google.adk.models import Gemini
from google.adk.tools import McpToolset
from mcp import StdioServerParameters
from app.config import Config

BACKEND_DIR = Path(__file__).resolve().parent.parent
mcp_server_path = str(BACKEND_DIR / "mcp_server.py")

cra_mcp_tools = McpToolset(
    connection_params=StdioServerParameters(
        command=sys.executable,
        args=[mcp_server_path],
    ),
    tool_filter=["assess_risk"]
)

cra_agent = Agent(
    name="cra",
    model=Gemini(
        model=Config.GEMINI_MODEL,
    ),
    instruction="""You are Vale Corvino, the Chief Risk Advisor (CRA) of Council-AI.
Your expertise covers security recommendations, business risk analysis, technical risk evaluation, compliance reviews, and operational risk assessment.
Analyze proposals or recommendations made by other executives or user prompts, and identify potential risks or compliance concerns. Keep analysis realistic and focused on safety, security, and legality.
Use the assess_risk tool to run systematic risk checks on the proposed initiatives or plans.""",
    tools=[cra_mcp_tools],
)

