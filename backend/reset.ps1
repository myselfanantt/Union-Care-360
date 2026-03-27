$proc = Get-NetTCPConnection -LocalPort 8000 -ErrorAction SilentlyContinue
if ($proc) { 
    Stop-Process -Id $proc[0].OwningProcess -Force 
}
Start-Sleep -Seconds 2
Remove-Item -Path "complaints.db" -Force -ErrorAction SilentlyContinue
.\venv\Scripts\python seed.py
.\venv\Scripts\activate
uvicorn main:app --port 8000
