import asyncio
import sys
import json
from pathlib import Path
import pytest
from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

# Define the server parameters
BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
mcp_server_path = str(BACKEND_DIR / "mcp_server.py")

@pytest.mark.asyncio
async def test_mcp_tools_execution() -> None:
    """
    Test that the MCP server starts, exposes all five tools,
    and returns correct structured responses for each.
    """
    server_params = StdioServerParameters(
        command=sys.executable,
        args=[mcp_server_path],
    )

    async with stdio_client(server_params) as (read, write):
        async with ClientSession(read, write) as session:
            # Initialize connection
            await session.initialize()

            # 1. Verify Tool Discovery
            tools_result = await session.list_tools()
            tool_names = [t.name for t in tools_result.tools]
            assert "log_decision" in tool_names
            assert "search_technical_knowledge" in tool_names
            assert "calculate_financials" in tool_names
            assert "assess_risk" in tool_names
            assert "evaluate_market" in tool_names

            # 2. Test log_decision tool
            res_log = await session.call_tool(
                "log_decision",
                arguments={
                    "decision": "Adopt Next.js framework for frontend routing.",
                    "category": "Architecture",
                    "rationale": "High modularity and robust support for SSR."
                }
            )
            data_log = json.loads(res_log.content[0].text)
            assert data_log["status"] == "success"

            # 3. Test search_technical_knowledge tool
            res_search = await session.call_tool(
                "search_technical_knowledge",
                arguments={"query": "React"}
            )
            data_search = json.loads(res_search.content[0].text)
            assert data_search["status"] in ("success", "no_results")

            # 4. Test calculate_financials (ROI)
            res_fin_roi = await session.call_tool(
                "calculate_financials",
                arguments={
                    "operation": "roi",
                    "principal": 10000.0,
                    "cash_flows": [12000.0]
                }
            )
            data_fin_roi = json.loads(res_fin_roi.content[0].text)
            assert data_fin_roi["status"] == "success"
            assert data_fin_roi["result"] == "20.00%"

            # 5. Test calculate_financials (NPV)
            res_fin_npv = await session.call_tool(
                "calculate_financials",
                arguments={
                    "operation": "npv",
                    "principal": 50000.0,
                    "rate": 0.1,
                    "cash_flows": [20000.0, 30000.0, 15000.0]
                }
            )
            data_fin_npv = json.loads(res_fin_npv.content[0].text)
            assert data_fin_npv["status"] == "success"
            assert data_fin_npv["result"] > 0

            # 6. Test assess_risk tool
            res_risk = await session.call_tool(
                "assess_risk",
                arguments={
                    "proposal": "Migrate system data to external database APIs",
                    "technical_complexity": "High",
                    "budget": 60000.0
                }
            )
            data_risk = json.loads(res_risk.content[0].text)
            assert data_risk["status"] == "success"
            assert len(data_risk["risks"]) > 0
            assert len(data_risk["mitigations"]) > 0

            # 7. Test evaluate_market tool
            res_market = await session.call_tool(
                "evaluate_market",
                arguments={
                    "template_name": "swot",
                    "niche": "B2B SaaS"
                }
            )
            data_market = json.loads(res_market.content[0].text)
            assert data_market["status"] == "success"
            assert "SWOT Analysis" in data_market["template"]
            assert "LinkedIn" in data_market["marketing_strategy"]
