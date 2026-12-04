@echo off
rem Tao shortcut "Ke toan tai chinh" tren Desktop, tro toi KeToanTaiChinh.exe trong thu muc nay
set "EXE=%~dp0KeToanTaiChinh.exe"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$d=[Environment]::GetFolderPath('Desktop'); $s=(New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path $d 'Ke toan tai chinh.lnk')); $s.TargetPath=$env:EXE; $s.WorkingDirectory=(Split-Path $env:EXE); $e=${env:ProgramFiles(x86)}+'\Microsoft\Edge\Application\msedge.exe'; if(Test-Path $e){$s.IconLocation=$e+',0'}; $s.Save()"
if errorlevel 1 (echo Khong tao duoc shortcut & pause & exit /b 1)
echo Da tao shortcut "Ke toan tai chinh" tren Desktop.
timeout /t 3 >nul
