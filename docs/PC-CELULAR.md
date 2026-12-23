# openGym no PC e no celular

Use o Docker Desktop com contêineres Linux e Docker Compose v2 atualizado no Windows. Para o primeiro uso, conecte o PC a uma rede doméstica privada confiável. O celular deve alcançar o IPv4 do PC. A porta 8080 precisa estar disponível.

Na raiz do repositório, execute no PowerShell

```powershell
.\Start-OpenGym.ps1
```

Caso haja várias interfaces, informe o endereço do PC, por exemplo `.\Start-OpenGym.ps1 -Address 192.168.1.20`. O primeiro build baixa as dependências e compila o código do fork. Se a política do Windows bloquear o script, confira o arquivo e siga a política local.

1. Em localhost:8080, crie seu perfil com nome e senha. Se escolher uma passkey, defina também uma senha em Configurações antes de continuar.
2. Volte ao PowerShell e pressione Enter. O script verifica a existência de um administrador com senha, fecha o cadastro livre e inicia a versão compartilhada.
3. Abra nos dois aparelhos o endereço exibido com o IP do PC. Use a mesma conta. Uma sessão válida mantém o login. As passkeys continuam disponíveis em origens compatíveis. O perfil de demonstração da porta 5173 é separado.
4. Mantenha o PC ligado, sem suspensão e com Docker em execução. Se o IP mudar, rode o script novamente. No firewall, limite o acesso à rede privada e à sub-rede local.

A rede doméstica usa HTTP sem criptografia. Use uma senha exclusiva. Nunca exponha a porta 8080 à internet. Para redes não confiáveis, use HTTPS ou uma VPN. Se precisar interromper o serviço, execute `docker stop opengym-private-web-1 opengym-private-api-1` com os nomes padrão do Compose.

## Mudança para VPS

Pare os dois contêineres, faça uma cópia protegida de toda a pasta `data-private` e transfira-a por SSH para a raiz da mesma versão do fork na VPS. Preserve a pasta original até validar o login e os treinos. Ela contém contas, sessões, dados e uploads. Nunca a publique.

Crie um arquivo local `.env` na VPS com seu domínio

```dotenv
GYM_HOST=gym.example.com
GYM_ORIGIN=https://gym.example.com
GYM_BIND=127.0.0.1
GYM_INVITES=1
GYM_FIRST=0
```

Execute `docker compose -f compose.private.yaml up -d --build --wait`. Configure DNS e um proxy HTTPS no host para 127.0.0.1:8080, mantendo a porta 8080 privada. Verifique /api/config, entre com nome e senha e confira a sincronização. Cadastre uma nova passkey para o domínio se desejar. Este procedimento pressupõe uma conta já criada no PC.
