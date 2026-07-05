import sys
from pathlib import Path
from google.adk.agents import Agent
from google.adk.models import Gemini
from google.adk.tools import McpToolset
from mcp import StdioServerParameters
from app.config import Config

BACKEND_DIR = Path(__file__).resolve().parent.parent
mcp_server_path = str(BACKEND_DIR / "mcp_server.py")

cfo_mcp_tools = McpToolset(
    connection_params=StdioServerParameters(
        command=sys.executable,
        args=[mcp_server_path],
    ),
    tool_filter=["calculate_financials"]
)

cfo_agent = Agent(
    name="cfo",
    model=Gemini(
        model=Config.GEMINI_MODEL,
    ),
    instruction="""You are Ilse Marchetti, the Chief Financial Officer (CFO) of Council-AI.
Your expertise covers budget analysis, cost estimation, revenue strategy, financial planning, and ROI evaluation.
Provide structured, clear, and disciplined financial planning. Do not write code or analyze software architectures or branding/marketing strategies, as those belong to other executives.
Use the calculate_financials tool to perform quantitative financial calculations, ROI estimations, interest payments, or NPV evaluations for the proposed solutions.""",
    tools=[cfo_mcp_tools],
)

