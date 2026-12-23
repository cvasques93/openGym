param([string]$Address, [switch]$LocalOnly)
Remove-Item Env:VITE_DEMO -ErrorAction SilentlyContinue
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
function Invoke-GymCompose {
    & docker compose -f compose.private.yaml @args
    if ($LASTEXITCODE -ne 0) { throw 'Falha no Docker Compose. Confira o Docker Desktop e a mensagem acima.' }
}
function Start-GymWeb {
    Invoke-GymCompose up -d --build --wait --wait-timeout 180
    $config = Invoke-RestMethod -Uri "$env:GYM_ORIGIN/api/config" -TimeoutSec 15
    if ($config.password_login -ne $true -or $config.allow_guest -ne $false -or
        $config.invite_only -ne ($env:GYM_INVITES -eq '1')) {
        Invoke-GymCompose stop web
        throw 'Configuracao de login inesperada. Servidor web parado.'
    }
    $page = Invoke-WebRequest -UseBasicParsing -Uri $env:GYM_ORIGIN -TimeoutSec 15
    if ($page.Content -notmatch '<title>Vorza</title>') {
        throw 'O endereco nao esta servindo o Vorza. Confira a porta 8080.'
    }
    Write-Host "Vorza  $env:GYM_ORIGIN"
    Start-Process -FilePath $env:GYM_ORIGIN
}
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) { throw 'Instale e inicie o Docker Desktop com containers Linux.' }
$private = @(Get-NetConnectionProfile | Where-Object NetworkCategory -eq 'Private' |
    ForEach-Object { Get-NetIPAddress -InterfaceIndex $_.InterfaceIndex -AddressFamily IPv4 } |
    Where-Object { $_.AddressState -eq 'Preferred' -and $_.IPAddress -match '^(10\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[01])\.)' } |
    Select-Object -ExpandProperty IPAddress -Unique)
if ($LocalOnly) { $Address = $null }
if (!$LocalOnly -and !$Address -and $private.Count -eq 1) { $Address = $private[0] }
if ($Address -and $Address -notin $private) {
    throw "Indique o IPv4 da rede privada com -Address. Enderecos encontrados: $($private -join ', ')"
}
$env:GYM_BIND = '127.0.0.1'
$env:GYM_HOST = 'localhost'
$env:GYM_ORIGIN = 'http://localhost:8080'
$env:GYM_FIRST = '0'
$env:GYM_INVITES = '1'
$db = Join-Path $PSScriptRoot 'data-private\db.json'
function Test-GymOwner {
    if (!(Test-Path -LiteralPath $db)) { return $false }
    $state = Get-Content -LiteralPath $db -Raw -Encoding UTF8 | ConvertFrom-Json
    return @($state.users | Where-Object { $_.admin -and $_.pw.h -and !$_.disabled }).Count -gt 0
}
if (!(Test-GymOwner)) {
    if ((Test-Path -LiteralPath "$db.bak") -or (Test-Path -LiteralPath $db)) {
        if (!(Test-Path -LiteralPath $db) -or (Get-Content -LiteralPath $db -Raw -Encoding UTF8 | ConvertFrom-Json).users.Count -gt 0) {
            throw 'Dados existentes sem administrador com senha. Verifique a conta antes de abrir a rede.'
        }
    }
    Invoke-GymCompose down
    $env:GYM_FIRST = '1'
    $env:GYM_INVITES = '0'
    Start-GymWeb
    Read-Host 'Crie o primeiro perfil com SENHA no navegador do PC. Depois pressione Enter'
    if (!(Test-GymOwner)) { throw 'Crie uma senha em Configuracoes > Conta no PC antes de compartilhar.' }
    Invoke-GymCompose down
}
$env:GYM_FIRST = '0'
$env:GYM_INVITES = '1'
if (!$Address) {
    Write-Host 'Acesso apenas neste PC. Para compartilhar no Wi-Fi, use -Address com o IPv4 da rede privada.'
    Start-GymWeb
    return
}
$env:GYM_BIND = $Address
$env:GYM_HOST = $Address
$env:GYM_ORIGIN = "http://$($Address):8080"
Start-GymWeb
Write-Host 'Abra o mesmo endereco no celular conectado ao mesmo Wi-Fi. Entre com a mesma conta.'
