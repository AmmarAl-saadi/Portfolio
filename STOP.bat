@echo off
setlocal

REM Stop any Portfolio Next.js server listening on port 3001 silently
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":3001 " ^| findstr LISTENING 2^>nul') do (
    taskkill /F /T /PID %%a >nul 2>&1
)

exit /b 0
