from typing import Any
import asyncio
import sys
from google.adk.agents import Context, Agent
from google.adk.apps import App
from google.adk.workflow import Workflow, START, node
from google.adk.events.request_input import RequestInput
from google.genai import types

# Import executives
from executives.ceo import ceo_agent
from executives.cto import cto_agent
from executives.cfo import cfo_agent
from executives.cmo import cmo_agent
from executives.cra import cra_agent

# Import security modules
from security.security import validate_request, log_audit

def get_content_text(content: Any) -> str:
    """Helper to safely extract string text from various ADK/Gemini content forms."""
    if hasattr(content, "parts") and content.parts:
        return "".join([part.text for part in content.parts if part.text])
    elif isinstance(content, str):
        return content
    elif isinstance(content, list):
        texts = []
        for item in content:
            if hasattr(item, "text") and item.text:
                texts.append(item.text)
            elif isinstance(item, str):
                texts.append(item)
        return "".join(texts)
    return str(content)

async def run_node_with_retry(ctx: Context, agent: Agent, prompt: str, max_retries: int = 4, delay: float = 12.0) -> Any:
    """Invokes ctx.run_node and retries with a backoff delay if a 429 rate limit error is hit."""
    for attempt in range(max_retries):
        try:
            return await ctx.run_node(agent, prompt)
        except Exception as e:
            err_msg = str(e)
            is_rate_limit = "429" in err_msg or "RESOURCE_EXHAUSTED" in err_msg or "rate limit" in err_msg.lower()
            
            if is_rate_limit and attempt < max_retries - 1:
                print(f"Rate limit hit for agent '{agent.name}'. Retrying in {delay}s... (Attempt {attempt+1}/{max_retries})", file=sys.stderr)
                await asyncio.sleep(delay)
                # Double the delay for the next attempt (exponential backoff)
                delay *= 1.5
                continue
            raise e

@node(name="security_checkpoint", rerun_on_resume=True)
async def security_checkpoint(ctx: Context, node_input: Any):
    ctx.state["workflow_stage"] = "security_checkpoint"
    user_message = get_content_text(node_input)
    
    # Run validation
    validation = validate_request(user_message)
    
    # Save validation results to context state
    ctx.state["validation"] = validation
    ctx.state["user_request"] = validation["redacted_text"]
    ctx.state["security_findings"] = validation["findings"]
    ctx.state["security_severity"] = validation["severity"]
    ctx.state["security_event"] = validation["security_event"]
    
    # Log audit
    log_audit(
        workflow_id=getattr(ctx, "workflow_id", "default_wf"),
        session_id=getattr(ctx, "session_id", "default_sess"),
        executive="SecurityCheckpoint",
        action="RequestValidation",
        severity=validation["severity"],
        decision="Allow" if validation["is_valid"] else "Block",
        security_event=validation["security_event"],
        status="Completed"
    )
    
    if not validation["is_valid"]:
        ctx.state["blocked"] = True
        blocked_msg = f"Security Violation: Request blocked due to {validation['security_event']}."
        ctx.state["final_recommendation"] = blocked_msg
        yield types.Content(role="model", parts=[types.Part.from_text(text=blocked_msg)])
    else:
        ctx.state["blocked"] = False
        yield types.Content(role="model", parts=[types.Part.from_text(text=validation["redacted_text"])])

@node(name="ceo_orchestrator", rerun_on_resume=True)
async def ceo_orchestrate(ctx: Context, node_input: Any):
    ctx.state["workflow_stage"] = "orchestration"
    
    if ctx.state.get("blocked", False):
        yield node_input
        return
        
    user_message = ctx.state.get("user_request", get_content_text(node_input))
    
    # Human-in-the-loop: Pause if request is empty or requests clarification explicitly
    clarification_key = "user_clarification"
    if clarification_key in ctx.resume_inputs:
        clarification = ctx.resume_inputs[clarification_key]
        user_message = f"{user_message} (User Clarification: {clarification})"
        ctx.state["user_request"] = user_message
    elif not user_message.strip() or "clarify" in user_message.lower():
        yield RequestInput(
            interrupt_id=clarification_key,
            message="Please clarify your project requirements before the Council convenes."
        )
        return
        
    # CEO orchestrates other executives using AgentTools
    ceo_response = await run_node_with_retry(ctx, ceo_agent, user_message)
    ceo_text = get_content_text(ceo_response)
    ctx.state["executive_responses"] = ceo_text
    
    yield ceo_response

@node(name="cra_reviewer", rerun_on_resume=True)
async def cra_review(ctx: Context, node_input: Any):
    ctx.state["workflow_stage"] = "risk_review"
    
    if ctx.state.get("blocked", False):
        yield node_input
        return
        
    user_request = ctx.state.get("user_request", "")
    executive_responses = ctx.state.get("executive_responses", "")
    security_findings = ctx.state.get("security_findings", [])
    security_severity = ctx.state.get("security_severity", "INFO")
    security_event = ctx.state.get("security_event", "")
    
    prompt = (
        f"User Request: {user_request}\n"
        f"Executive Recommendations: {executive_responses}\n"
        f"Security Findings: {security_findings}\n"
        f"Security Severity: {security_severity}\n"
        f"Security Event: {security_event}\n\n"
        f"Analyze these recommendations and provide a detailed risk, compliance, and security evaluation."
    )
    
    cra_response = await run_node_with_retry(ctx, cra_agent, prompt)
    cra_text = get_content_text(cra_response)
    ctx.state["risk_assessment"] = cra_text
    
    # Audit log of the CRA review
    log_audit(
        workflow_id=getattr(ctx, "workflow_id", "default_wf"),
        session_id=getattr(ctx, "session_id", "default_sess"),
        executive="ChiefRiskAdvisor",
        action="RiskReview",
        severity=security_severity,
        decision="Refer to CEO" if security_severity in ("WARNING", "HIGH") else "Approved",
        security_event=security_event,
        status="Completed"
    )
    
    yield cra_response

@node(name="ceo_finalizer", rerun_on_resume=True)
async def ceo_finalize(ctx: Context, node_input: Any):
    ctx.state["workflow_stage"] = "finalize"
    
    if ctx.state.get("blocked", False):
        yield node_input
        return
        
    user_request = ctx.state.get("user_request", "")
    executive_responses = ctx.state.get("executive_responses", "")
    risk_assessment = ctx.state.get("risk_assessment", "")
    
    prompt = (
        f"You are Aura Vekkar, the CEO. Formulate the final executive decision for the user, integrating the specialized executive findings and the risk advisor's assessment:\n"
        f"User Request: {user_request}\n"
        f"Executive Analysis: {executive_responses}\n"
        f"Risk Review: {risk_assessment}\n"
    )
    
    final_response = await run_node_with_retry(ctx, ceo_agent, prompt)
    ctx.state["final_recommendation"] = get_content_text(final_response)
    
    # Final audit log entry for the decision
    log_audit(
        workflow_id=getattr(ctx, "workflow_id", "default_wf"),
        session_id=getattr(ctx, "session_id", "default_sess"),
        executive="CEO",
        action="FinalDecision",
        severity=ctx.state.get("security_severity", "INFO"),
        decision="Finalized",
        security_event=ctx.state.get("security_event", None),
        status="Completed"
    )
    
    yield final_response

# Compile the ADK Workflow Graph
root_agent = Workflow(
    name="executive_workflow",
    edges=[
        (START, security_checkpoint),
        (security_checkpoint, ceo_orchestrate),
        (ceo_orchestrate, cra_review),
        (cra_review, ceo_finalize),
    ]
)

# Initialize ADK App
app = App(
    name="app",
    root_agent=root_agent,
)

