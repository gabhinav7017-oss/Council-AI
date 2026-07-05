import os
from pathlib import Path
from dotenv import load_dotenv

# Resolve paths
APP_DIR = Path(__file__).parent.resolve()
PROJECT_ROOT = APP_DIR.parent

# Load .env from the workspace root (parent) first, then backend folder
load_dotenv(PROJECT_ROOT.parent / ".env")
load_dotenv(PROJECT_ROOT / ".env")

class Config:
    # Model & Authentication
    raw_key = os.getenv("GOOGLE_API_KEY")
    if raw_key:
        raw_key = raw_key.strip()
        if raw_key.startswith("<") and raw_key.endswith(">"):
            raw_key = raw_key[1:-1].strip()
        if "paste_your_key" in raw_key:
            raw_key = None
            
    GOOGLE_API_KEY = raw_key
    if GOOGLE_API_KEY:
        os.environ["GOOGLE_API_KEY"] = GOOGLE_API_KEY

    GOOGLE_GENAI_USE_VERTEXAI = os.getenv("GOOGLE_GENAI_USE_VERTEXAI", "False").lower() in ("true", "1")
    GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
    
    # MCP configuration
    MCP_PORT = int(os.getenv("MCP_PORT", "8000"))
    
    # Execution parameters
    MAX_ITERATIONS = int(os.getenv("MAX_ITERATIONS", "10"))
    
    # Security parameters
    PII_PROTECTION = os.getenv("PII_PROTECTION", "True").lower() in ("true", "1")
    PROMPT_INJECTION_DETECTION = os.getenv("PROMPT_INJECTION_DETECTION", "True").lower() in ("true", "1")

