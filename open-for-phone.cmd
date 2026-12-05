@echo off
setlocal
"%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoLogo -NoProfile -ExecutionPolicy RemoteSigned -File "%~dp0serve-lan.ps1"
if errorlevel 1 (
    echo.
    pause
    exit /b 1
)
