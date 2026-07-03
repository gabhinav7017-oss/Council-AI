param(
    [Parameter(Mandatory = $true)]
    [string]$RepoRoot
)

$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $RepoRoot 'frontend')
corepack yarn start
