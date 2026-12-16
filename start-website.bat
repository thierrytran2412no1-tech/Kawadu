@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Dang khoi chay Website (port 8080) va Admin Studio bao mat (port 8081)...
start "" http://127.0.0.1:8081/
python admin_studio\server.py
pause
