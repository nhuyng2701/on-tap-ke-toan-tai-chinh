@echo off
rem Mo ung dung Ke toan tai chinh (du phong neu KeToanTaiChinh.exe bi chan)
set "APPDIR=%~dp0app"
set "PROFILE=%LOCALAPPDATA%\KeToanTaiChinhApp"
set "EDGE=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%EDGE%" set "EDGE=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if exist "%EDGE%" (
  start "" "%EDGE%" --app="file:///%APPDIR:\=/%/index.html" --user-data-dir="%PROFILE%" --window-size=1366,860 --no-first-run --no-default-browser-check
) else (
  start "" "%APPDIR%\index.html"
)
