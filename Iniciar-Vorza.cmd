@echo off
setlocal
powershell.exe -NoProfile -ExecutionPolicy RemoteSigned -File "%~dp0Iniciar-Vorza.ps1" %*
set "vorza_exit=%errorlevel%"
if not "%vorza_exit%"=="0" pause
exit /b %vorza_exit%
