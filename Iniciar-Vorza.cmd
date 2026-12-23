@echo off
powershell.exe -NoProfile -File "%~dp0Iniciar-Vorza.ps1" %*
if errorlevel 1 pause
