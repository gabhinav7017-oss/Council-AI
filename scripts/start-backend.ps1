param(
    [Parameter(Mandatory = $true)]
    [string]$RepoRoot,
    [Parameter(Mandatory = $true)]
    [string]$PythonExe
)

$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $RepoRoot 'backend')
$env:MONGO_URL = 'mongodb://127.0.0.1:27017'
$env:DB_NAME = 'council_ai'
$env:CORS_ORIGINS = '*'
& $PythonExe -m uvicorn server:app --host 0.0.0.0 --port 8001
