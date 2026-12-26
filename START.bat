@echo off
setlocal
cd /d "%~dp0"

REM Free port 3001 if already occupied
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":3001 " ^| findstr LISTENING 2^>nul') do (
    taskkill /F /T /PID %%a >nul 2>&1
)

REM Start Next.js Portfolio silently on port 3001 (no terminal windows) and wait until ready
powershell -NoProfile -WindowStyle Hidden -Command "Start-Process -FilePath 'cmd.exe' -ArgumentList '/c','npx next dev -H 127.0.0.1 -p 3001' -WorkingDirectory '%~dp0' -WindowStyle Hidden; for ($i=0; $i -lt 30; $i++) { if (netstat -aon | Select-String ':3001\s.*LISTENING') { break }; Start-Sleep -Seconds 1 }"

start "" "http://localhost:3001"
exit /b 0
