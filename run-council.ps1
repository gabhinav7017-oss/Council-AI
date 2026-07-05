param(
    [switch]$SkipChecks
)

$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$frontendDir = Join-Path $repoRoot 'frontend'
$backendDir = Join-Path $repoRoot 'backend'

if (-not (Test-Path $frontendDir)) {
    throw "Missing frontend directory: $frontendDir"
}

if (-not (Test-Path $backendDir)) {
    throw "Missing backend directory: $backendDir"
}

$pythonExe = $null
$venvPython = Join-Path $backendDir '.venv\Scripts\python.exe'
if (-not (Test-Path $venvPython)) {
    $venvPython = Join-Path $repoRoot '.venv\Scripts\python.exe'
}
if (Test-Path $venvPython) {
    $pythonExe = $venvPython
} else {
    $pythonCmd = Get-Command python -ErrorAction SilentlyContinue
    if ($pythonCmd) {
        $pythonExe = $pythonCmd.Source
    }
}

if (-not $pythonExe) {
    throw 'Python was not found. Install Python or create .venv first.'
}

if (-not $SkipChecks) {
    if (-not (Test-Path (Join-Path $frontendDir 'node_modules'))) {
        Write-Host 'Frontend dependencies are missing. Installing with corepack yarn install...'
        Push-Location $frontendDir
        try {
            corepack yarn install
        } finally {
            Pop-Location
        }
    }
}

$backendScript = Join-Path $repoRoot 'scripts\start-backend.ps1'
$frontendScript = Join-Path $repoRoot 'scripts\start-frontend.ps1'

Start-Process -FilePath powershell -ArgumentList '-NoExit', '-ExecutionPolicy', 'Bypass', '-File', $backendScript, '-RepoRoot', $repoRoot, '-PythonExe', $pythonExe | Out-Null
Start-Process -FilePath powershell -ArgumentList '-NoExit', '-ExecutionPolicy', 'Bypass', '-File', $frontendScript, '-RepoRoot', $repoRoot | Out-Null

Write-Host 'Council-AI services started in separate PowerShell windows.'
Write-Host 'Frontend: http://127.0.0.1:3000'
Write-Host 'Backend:  http://127.0.0.1:8001/api/'
Write-Host 'Use stop-council.ps1 to stop services by port.'
