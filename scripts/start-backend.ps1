param(
    [Parameter(Mandatory = $true)]
    [string]$RepoRoot,
    [Parameter(Mandatory = $true)]
    [string]$PythonExe
)

$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $RepoRoot 'backend')

# Load .env so API keys are available
if (Test-Path '.env') {
    Get-Content '.env' | ForEach-Object {
        if ($_ -match '^\s*([^#][^=]+?)\s*=\s*(.+)\s*$') {
            [System.Environment]::SetEnvironmentVariable($matches[1], $matches[2], 'Process')
        }
    }
}

$env:ALLOW_ORIGINS = 'http://localhost:3000,http://127.0.0.1:3000'
& $PythonExe -m uvicorn app.fast_api_app:app --host 0.0.0.0 --port 8001
