@echo off
cd /d "%~dp0"
node tools/report.cjs
if errorlevel 1 pause
