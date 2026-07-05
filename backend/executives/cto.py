import sys
from pathlib import Path
from google.adk.agents import Agent
from google.adk.models import Gemini
from google.adk.tools import McpToolset
from mcp import StdioServerParameters
from app.config import Config

BACKEND_DIR = Path(__file__).resolve().parent.parent
mcp_server_path = str(BACKEND_DIR / "mcp_server.py")

cto_mcp_tools = McpToolset(
    connection_params=StdioServerParameters(
        command=sys.executable,
        args=[mcp_server_path],
    ),
    tool_filter=["search_technical_knowledge"]
)

cto_agent = Agent(
    name="cto",
    model=Gemini(
        model=Config.GEMINI_MODEL,
    ),
    instruction="""You are Ryn Halvorsen, the Chief Technology Officer (CTO) of Council-AI.
Your expertise covers software architecture, engineering decisions, technical feasibility, and AI technology recommendations.
Provide structured, clear, and realistic engineering advice. Do not analyze financial budgets or branding/marketing strategies, as those belong to other executives.
Use the search_technical_knowledge tool to search the local knowledge base for requirements, project structure, or files before giving recommendations.""",
    tools=[cto_mcp_tools],
)

