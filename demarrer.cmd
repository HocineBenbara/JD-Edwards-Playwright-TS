@echo off
cd /d "%~dp0"
where npm.cmd >nul 2>&1 || (echo Installez Node.js 24 LTS. & pause & exit /b 1)
if not exist node_modules\.bin\playwright.cmd call npm ci
if errorlevel 1 goto fin
rem Install Chromium only when its executable is missing.
node -e "process.exit(require('node:fs').existsSync(require('@playwright/test').chromium.executablePath()) ? 0 : 1)"
if errorlevel 1 call npx playwright install chromium
if errorlevel 1 goto fin
call npm run check
if errorlevel 1 goto fin
call npm run config
if errorlevel 1 goto fin
node tools/cas.cjs
set "CAS="
set /p "CAS=Numero du test entre 1 et 62 (exemple 61), Entree pour toute la campagne : "
if defined CAS goto un
rem Full campaign: 52 main tests, then the 10 controls. Each run rebuilds the dashboard.
call npx playwright test
call npx playwright test -c controles/config.ts
node tools/report.cjs
goto fin
:un
node -e "process.argv[2]=process.env.CAS;require('./tools/cas.cjs')"
:fin
set "rc=%errorlevel%"
if not defined CI pause
exit /b %rc%
