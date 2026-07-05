import os
import json
import sys
from pathlib import Path
from mcp.server.fastmcp import FastMCP

# Initialize FastMCP Server
mcp = FastMCP("Executive Toolset")

@mcp.tool()
def log_decision(decision: str, category: str, rationale: str) -> str:
    """
    Store executive decisions for future reference. Accessible by CEO.
    """
    print(f"Executing log_decision: {decision[:30]}", file=sys.stderr)
    try:
        data_dir = Path(__file__).parent / "data"
        data_dir.mkdir(exist_ok=True)
        decisions_file = data_dir / "decisions.json"
        
        decisions = []
        if decisions_file.exists():
            try:
                with open(decisions_file, "r", encoding="utf-8") as f:
                    decisions = json.load(f)
            except Exception as e:
                print(f"Error reading decisions file: {e}", file=sys.stderr)
                
        new_decision = {
            "decision": decision,
            "category": category,
            "rationale": rationale
        }
        decisions.append(new_decision)
        
        with open(decisions_file, "w", encoding="utf-8") as f:
            json.dump(decisions, f, indent=2)
            
        return json.dumps({"status": "success", "message": "Decision logged successfully."})
    except Exception as e:
        print(f"Error in log_decision: {e}", file=sys.stderr)
        return json.dumps({"status": "error", "message": str(e)})

@mcp.tool()
def search_technical_knowledge(query: str) -> str:
    """
    Search technical documentation and project requirements available in the local project knowledge base. Accessible by CTO.
    """
    print(f"Executing search_technical_knowledge with query: {query}", file=sys.stderr)
    try:
        # PRD is located at memory/PRD.md in the workspace root
        prd_path = Path(__file__).parent.parent / "memory" / "PRD.md"
        if not prd_path.exists():
            return json.dumps({"status": "error", "message": "Product Requirements Document (PRD.md) not found."})
            
        with open(prd_path, "r", encoding="utf-8") as f:
            content = f.read()
            
        lines = content.split("\n")
        results = []
        query_terms = query.lower().split()
        for line in lines:
            if any(term in line.lower() for term in query_terms):
                results.append(line.strip())
                
        if not results:
            return json.dumps({"status": "no_results", "message": f"No matches found for: {query}"})
            
        return json.dumps({
            "status": "success",
            "matches": results[:15]
        })
    except Exception as e:
        print(f"Error in search_technical_knowledge: {e}", file=sys.stderr)
        return json.dumps({"status": "error", "message": str(e)})

@mcp.tool()
def calculate_financials(operation: str, principal: float = 0, rate: float = 0, periods: float = 0, cash_flows: list[float] = None) -> str:
    """
    Perform financial calculations and budget estimation required during executive meetings (ROI, NPV, Compound Interest). Accessible by CFO.
    """
    print(f"Executing calculate_financials for operation: {operation}", file=sys.stderr)
    operation = operation.lower().strip()
    try:
        if operation == "roi":
            if principal <= 0:
                return json.dumps({"status": "error", "message": "Principal must be greater than 0 to calculate ROI."})
            gain = sum(cash_flows) if cash_flows else 0.0
            roi = (gain - principal) / principal
            return json.dumps({"status": "success", "operation": "ROI", "result": f"{roi:.2%}"})
            
        elif operation == "compound_interest":
            amount = principal * ((1 + rate) ** periods)
            interest = amount - principal
            return json.dumps({
                "status": "success",
                "operation": "Compound Interest",
                "total_amount": round(amount, 2),
                "interest_earned": round(interest, 2)
            })
            
        elif operation == "npv":
            if rate < 0:
                return json.dumps({"status": "error", "message": "Rate must be non-negative for NPV."})
            if not cash_flows:
                return json.dumps({"status": "error", "message": "Cash flows list is required for NPV."})
            npv = -principal
            for t, cf in enumerate(cash_flows, start=1):
                npv += cf / ((1 + rate) ** t)
            return json.dumps({"status": "success", "operation": "NPV", "result": round(npv, 2)})
            
        else:
            return json.dumps({"status": "error", "message": f"Unsupported operation: {operation}. Supported: roi, compound_interest, npv."})
    except Exception as e:
        print(f"Error in calculate_financials: {e}", file=sys.stderr)
        return json.dumps({"status": "error", "message": str(e)})

@mcp.tool()
def assess_risk(proposal: str, technical_complexity: str = "Low", budget: float = 0.0) -> str:
    """
    Analyze technical and business risks based on executive recommendations. Accessible by Chief Risk Advisor (CRA).
    """
    print(f"Executing assess_risk for proposal: {proposal[:30]}", file=sys.stderr)
    try:
        risks = []
        mitigations = []
        proposal_lower = proposal.lower()
        
        if "database" in proposal_lower or "data" in proposal_lower or "user data" in proposal_lower:
            risks.append("Data privacy exposure and storage compliance risks.")
            mitigations.append("Implement PII detection, database redaction, and strict encryption protocols.")
            
        if "api" in proposal_lower or "integration" in proposal_lower or "external" in proposal_lower:
            risks.append("Third-party API dependency latency or outage vulnerability.")
            mitigations.append("Add circuit breakers, retry policies, and fallback local services.")
            
        if technical_complexity.lower() in ("high", "medium"):
            risks.append("Technical debt, integration bottlenecks, and longer sprint times.")
            mitigations.append("Conduct strict design reviews, deploy modular milestones, and automate unit testing.")
            
        if budget > 50000:
            risks.append("Excessive capital allocation and budget overrun risks.")
            mitigations.append("Adopt phased funding gates and execute ROI validation before subsequent release phases.")
            
        if not risks:
            risks.append("Minimal immediate technical/business risks identified.")
            mitigations.append("Monitor progress via regular sprint sprint reviews.")
            
        return json.dumps({
            "status": "success",
            "risks": risks,
            "mitigations": mitigations
        })
    except Exception as e:
        print(f"Error in assess_risk: {e}", file=sys.stderr)
        return json.dumps({"status": "error", "message": str(e)})

@mcp.tool()
def evaluate_market(template_name: str, niche: str) -> str:
    """
    Retrieve marketing strategy templates and perform market evaluation using local resources. Accessible by CMO.
    """
    print(f"Executing evaluate_market for template: {template_name}", file=sys.stderr)
    templates = {
        "swot": "SWOT Analysis Template: Strengths (Internal, positive), Weaknesses (Internal, negative), Opportunities (External, positive), Threats (External, negative).",
        "gtm": "Go-To-Market (GTM) Template: Define Value Proposition, Identify Target Audience, Choose Marketing Channels, Formulate Pricing Strategy, Outline Launch Timeline.",
        "persona": "Buyer Persona Template: Demographics, Professional Background, Core Goals, Main Challenges/Pain Points, How We Help."
    }
    try:
        name_lower = template_name.lower().strip()
        if name_lower not in templates:
            return json.dumps({"status": "error", "message": f"Template '{template_name}' not found. Supported: swot, gtm, persona."})
            
        template_text = templates[name_lower]
        niche_lower = niche.lower()
        strategy = f"Launch marketing campaign targeting the {niche} sector using digital campaigns, content marketing, and organic reach."
        if "b2b" in niche_lower or "enterprise" in niche_lower:
            strategy = f"Leverage LinkedIn sales navigator outreach, customized case studies, and webinar sponsorships for {niche} targets."
        elif "developer" in niche_lower or "tech" in niche_lower:
            strategy = f"Focus on developer advocacy, GitHub sponsorship, open-source documentation platforms, and technical blog posts."
            
        return json.dumps({
            "status": "success",
            "template": template_text,
            "marketing_strategy": strategy
        })
    except Exception as e:
        print(f"Error in evaluate_market: {e}", file=sys.stderr)
        return json.dumps({"status": "error", "message": str(e)})

if __name__ == "__main__":
    mcp.run(transport="stdio")
