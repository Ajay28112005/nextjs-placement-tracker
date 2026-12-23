@echo off
cd /d %~dp0
if not exist node_modules (
  echo Installing packages ^(first time only^)...
  call npm install
)
start "" cmd /c "timeout /t 4 >nul & start http://localhost:3000"
echo Starting Placement Tracker... Browser will open http://localhost:3000
echo Press Ctrl+C to stop.
call npm run dev
