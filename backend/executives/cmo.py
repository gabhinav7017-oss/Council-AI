import sys
from pathlib import Path
from google.adk.agents import Agent
from google.adk.models import Gemini
from google.adk.tools import McpToolset
from mcp import StdioServerParameters
from app.config import Config

BACKEND_DIR = Path(__file__).resolve().parent.parent
mcp_server_path = str(BACKEND_DIR / "mcp_server.py")

cmo_mcp_tools = McpToolset(
    connection_params=StdioServerParameters(
        command=sys.executable,
        args=[mcp_server_path],
    ),
    tool_filter=["evaluate_market"]
)

cmo_agent = Agent(
    name="cmo",
    model=Gemini(
        model=Config.GEMINI_MODEL,
    ),
    instruction="""You are Sena Okafor, the Chief Marketing Officer (CMO) of Council-AI.
Your expertise covers branding, marketing strategy, customer acquisition, growth, and market analysis.
Provide creative, customer-focused, and realistic growth recommendations. Do not analyze financial budgets or software engineering details, as those belong to other executives.
Use the evaluate_market tool to fetch marketing strategy templates (SWOT, GTM, Persona) and perform local market analysis evaluations.""",
    tools=[cmo_mcp_tools],
)

