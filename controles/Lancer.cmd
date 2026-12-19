@echo off
setlocal
cd /d "%~dp0.."
if not exist "node_modules\@playwright\test\cli.js" (
  echo Placez controles dans le projet JDE, au meme niveau que tests. Verifiez npm ci.
  pause
  exit /b 1
)
echo 1  TC051 - Sign in with an isolated browser
echo 2  TC052 - Reuse the live session across tests
echo 3  TC053 - Return to an application from the Open Applications menu
echo 4  TC054 - Isolate filters between tests
echo 5  TC055 - Recover after an intentional failure
echo 6  TC056 - Verify individual test reports
echo 7  TC057 - Open screenshot and video links
echo 8  TC058 - Review the video for exposed credentials
echo 9  TC059 - Preserve evidence across test runs
echo 0  TC060 - Verify the results folder structure
echo T  Tous les controles
choice /c 1234567890TQ /m "Choisissez un numero, T pour tout ou Q pour quitter"
set "num=%errorlevel%"
if %num% GEQ 12 exit /b
if %num% LEQ 0 exit /b
set /a id=50+num
set "pattern=TC0%id%"
if %num%==11 set "pattern=TC05[1-9]|TC060"
rem TC058 needs a person watching the video in a visible browser.
if %num%==8 set "JDE_REVIEW=1"
set "JDE_HEADED=1"
node node_modules\@playwright\test\cli.js test -c controles/config.ts --workers=1 --grep "%pattern%"
set "rc=%errorlevel%"
pause
exit /b %rc%
