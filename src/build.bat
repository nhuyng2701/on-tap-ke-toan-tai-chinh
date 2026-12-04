@echo off
rem Bien dich KeToanTaiChinh.exe tu Launcher.cs (can .NET Framework 4.x co san tren Windows 10/11)
set "CSC=%WINDIR%\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
if not exist "%CSC%" set "CSC=%WINDIR%\Microsoft.NET\Framework\v4.0.30319\csc.exe"
"%CSC%" /nologo /codepage:65001 /target:winexe /reference:System.Windows.Forms.dll /out:"%~dp0..\KeToanTaiChinh.exe" "%~dp0Launcher.cs"
if errorlevel 1 (echo Bien dich that bai & pause & exit /b 1)
echo Da tao KeToanTaiChinh.exe
