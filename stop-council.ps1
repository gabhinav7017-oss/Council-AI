$ErrorActionPreference = 'Stop'

function Stop-ByPort {
    param(
        [Parameter(Mandatory = $true)]
        [int]$Port
    )

    $pids = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue |
        Select-Object -ExpandProperty OwningProcess -Unique

    if (-not $pids) {
        Write-Host "No listening process found on port $Port"
        return
    }

    foreach ($procId in $pids) {
        try {
            Stop-Process -Id $procId -Force
            Write-Host "Stopped PID $procId on port $Port"
        } catch {
            Write-Host "Failed to stop PID $procId on port ${Port}: $($_.Exception.Message)"
        }
    }
}

Stop-ByPort -Port 3000
Stop-ByPort -Port 8001
