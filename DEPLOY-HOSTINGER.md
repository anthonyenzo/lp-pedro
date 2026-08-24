# Deploy na Hostinger

O workflow `.github/workflows/deploy-hostinger.yml` gera a página estática e publica somente o conteúdo de `out-hostinger/` na pasta FTP configurada.

## Configuração do GitHub

Em **Settings → Secrets and variables → Actions**, cadastre:

### Repository secrets

- `FTP_SERVER`: IP/host FTP exibido no hPanel, sem `ftp://`.
- `FTP_USERNAME`: usuário FTP completo.
- `FTP_PASSWORD`: senha da conta FTP.

### Repository variable

- `FTP_SERVER_DIR`: caminho da pasta `lipedema` visto a partir da raiz da conta FTP. Exemplo: `/public_html/lipedema/`.

O caminho precisa terminar com `/`. Se a conta FTP já abrir diretamente dentro de `public_html`, use `/lipedema/`. Se o hPanel mostrar o domínio dentro de `domains`, use `/domains/franafonpersonal.com.br/public_html/lipedema/`.

Depois de cadastrar os quatro valores, abra **Actions → Deploy para Hostinger → Run workflow**. Os pushes seguintes na branch `main` serão publicados automaticamente.
