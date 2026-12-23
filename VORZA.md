# Vorza

Versão pessoal derivada do [openGym](https://github.com/DuarteSantos8/openGym). Código sob AGPLv3. Consulte [LICENSE](LICENSE) e [NOTICE.md](NOTICE.md).

## PC e celular

1. Inicie o Docker Desktop com contêineres Linux e abra Iniciar-Vorza.cmd. Para usar somente no PC, execute `.\Iniciar-Vorza.cmd -LocalOnly` no PowerShell.
2. Na primeira execução, escolha **Criar novo perfil** no navegador do PC. Defina nome e senha de pelo menos 10 caracteres. Essa primeira conta será administradora.
3. Após o cadastro, volte ao terminal e pressione Enter. O servidor volta a exigir convite para novos cadastros. Entre com o nome e a senha que criou.
4. Se houver uma única rede privada disponível, abra o endereço mostrado pelo terminal no PC e no celular pelo mesmo Wi-Fi. Se houver várias, use `.\Iniciar-Vorza.cmd -Address 192.168.1.10` com o IPv4 privado do seu PC. Se não houver rede privada, o acesso fica em localhost.
5. Para verificar, abra o endereço em uma janela privativa. Confira que os treinos só aparecem após o login, que uma senha incorreta é recusada e que um treino salvo aparece no outro aparelho.

O servidor usa a porta 8080 e salva os dados em data-private. Preserve essa pasta nas atualizações. A aba antiga do Vite na porta 5173 e seus dados de exemplo ficam separados. O navegador pode manter a sessão ativa entre acessos. Use **Sair** para encerrar.

O acesso de rede usa HTTP local. Use apenas em rede privada confiável. Para acesso externo, configure HTTPS antes de publicar. Não exponha a porta 8080 na internet.

No app nativo com rede, conecte o aparelho com o código de pareamento da conta autenticada pelo navegador. A edição Android Offline é separada e não acessa o servidor.

## PowerShell no Windows

Use o arquivo `Iniciar-Vorza.cmd` a partir do repositório clonado com Git. Ele usa `RemoteSigned` somente na sessão que inicia o Vorza. Se uma política da organização impedir a execução, consulte `Get-ExecutionPolicy -List` para identificar o escopo aplicado.
