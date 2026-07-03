# Council-AI

Quick start from repo root:

```powershell
./run-council.ps1
```

This starts:
- Frontend at http://127.0.0.1:3000
- Backend at http://127.0.0.1:8001/api/

Stop both services by port:

```powershell
./stop-council.ps1
```

Notes:
- `run-council.ps1` auto-installs frontend dependencies if `frontend/node_modules` is missing.
- Backend requires MongoDB at `mongodb://127.0.0.1:27017`.
- The package `emergentintegrations==0.2.0` is not currently available on pip; backend still starts without it in this setup.
