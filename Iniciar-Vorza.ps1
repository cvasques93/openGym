param([string]$Address, [switch]$LocalOnly)
& (Join-Path $PSScriptRoot 'Start-OpenGym.ps1') @PSBoundParameters
