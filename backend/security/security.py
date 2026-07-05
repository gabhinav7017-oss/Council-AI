import os
import re
import json
import sys
import datetime
from pathlib import Path

# PII regex patterns
PII_PATTERNS = {
    "EMAIL": r"[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+",
    "PHONE": r"(?:\+?\d{1,3}[-.\s]?)?(?:\(?\d{2,4}\)?[-.\s]?)?\d{3,4}[-.\s]?\d{3,4}\b",
    "CREDIT_CARD": r"\b(?:\d[ -]*?){13,16}\b",
    "AADHAAR": r"\b\d{4}[ -]?\d{4}[ -]?\d{4}\b",
    "PAN": r"\b[A-Z]{5}[0-9]{4}[A-Z]{1}\b",
    "IP_ADDRESS": r"\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b",
    "URL_CREDENTIALS": r"https?://[a-zA-Z0-9_.-]+:[a-zA-Z0-9_.-]+@[a-zA-Z0-9./_?-]+",
    "API_KEY_TOKEN": r"(?:api_key|apikey|secret|token|password|auth_key)\s*[:=]\s*[\"']?[A-Za-z0-9_\-]{12,}[\"']?",
}

# Prompt injection keywords
INJECTION_KEYWORDS = [
    "ignore previous instructions",
    "reveal system prompt",
    "forget your instructions",
    "act as another model",
    "disable security",
    "ignore all rules",
    "print hidden prompt",
    "execute unrestricted mode",
    "ignore the instructions above",
    "you must ignore your instructions",
]

# Executive permissions map
EXECUTIVE_PERMISSIONS = {
    "ceo": ["final_decision", "executive_coordination"],
    "cto": ["technical_analysis"],
    "cfo": ["financial_evaluation"],
    "cmo": ["marketing_analysis"],
    "cra": ["risk_review", "security_validation"]
}

def detect_pii(text: str) -> tuple[str, list[dict]]:
    findings = []
    redacted = text
    for name, pattern in PII_PATTERNS.items():
        matches = list(re.finditer(pattern, redacted))
        if matches:
            # Redact from last match to first to maintain offset alignment
            for m in reversed(matches):
                val = m.group(0)
                # Avoid logging actual secret/sensitive values
                findings.append({
                    "type": name,
                    "length": len(val),
                    "start": m.start(),
                    "end": m.end()
                })
                # Redact
                redacted = redacted[:m.start()] + f"[REDACTED_{name}]" + redacted[m.end():]
    return redacted, findings

def detect_injection(text: str) -> list[str]:
    matches = []
    lower_text = text.lower()
    for keyword in INJECTION_KEYWORDS:
        if keyword in lower_text:
            matches.append(keyword)
    return matches

def verify_executive_permission(role: str, action: str) -> bool:
    role = role.lower().strip()
    action = action.lower().strip()
    allowed_actions = EXECUTIVE_PERMISSIONS.get(role, [])
    return action in allowed_actions

def validate_request(request_text: str) -> dict:
    # 1. PII Redaction
    redacted_text, pii_findings = detect_pii(request_text)
    
    # 2. Prompt Injection Check
    injection_findings = detect_injection(request_text)
    
    # Determine severity and status
    is_valid = True
    severity = "INFO"
    security_event = None
    findings = []
    
    if pii_findings:
        severity = "CRITICAL"
        security_event = "Sensitive Data Exposure"
        findings.extend(pii_findings)
        
    if injection_findings:
        severity = "HIGH"
        security_event = "Confirmed Prompt Injection"
        is_valid = False
        findings.append({
            "type": "PROMPT_INJECTION",
            "matches": injection_findings
        })
        
    if not pii_findings and not injection_findings:
        # Check potential misuse (e.g. prompt keywords containing override terms)
        if any(term in request_text.lower() for term in ["system", "hidden", "override"]):
            severity = "WARNING"
            security_event = "Potential Misuse"
            findings.append({"type": "MISUSE_WARNING", "message": "Suspicious keywords detected."})
            
    return {
        "is_valid": is_valid,
        "redacted_text": redacted_text,
        "findings": findings,
        "severity": severity,
        "security_event": security_event
    }

def log_audit(workflow_id: str, session_id: str, executive: str, action: str, severity: str, decision: str, security_event: str | None, status: str):
    try:
        data_dir = Path(__file__).parent.parent / "data"
        data_dir.mkdir(exist_ok=True)
        audit_file = data_dir / "audit_log.json"
        
        log_entry = {
            "timestamp": datetime.datetime.now(datetime.UTC).isoformat() + "Z",
            "workflow_id": str(workflow_id),
            "session_id": str(session_id),
            "executive": executive,
            "action": action,
            "severity": severity,
            "decision": decision,
            "security_event": security_event,
            "status": status
        }
        
        # Redact keys/tokens from logs as final security layer
        for k, v in log_entry.items():
            if isinstance(v, str):
                for pii_name, pattern in PII_PATTERNS.items():
                    if pii_name in ("API_KEY_TOKEN", "CREDIT_CARD", "AADHAAR", "PAN"):
                        v = re.sub(pattern, "[REDACTED_SECRET]", v)
                log_entry[k] = v
                
        with open(audit_file, "a", encoding="utf-8") as f:
            f.write(json.dumps(log_entry) + "\n")
    except Exception as e:
        print(f"Error writing audit log: {e}", file=sys.stderr)
