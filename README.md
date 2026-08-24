# Landing page — Lipedema na Musculação

Página de vendas do guia **Lipedema na Musculação**, de Pedro Henrique Franafon.

## Desenvolvimento local

Requisitos: Node.js 22+ e pnpm 11.

```bash
pnpm install
pnpm dev
```

A página ficará disponível em `http://localhost:3000/`.

## Validação

```bash
pnpm lint
pnpm test
```

O comando `pnpm test` também gera `out-hostinger/`, versão estática pronta para ser publicada em `https://franafonpersonal.com.br/lipedema/`.

## Publicação

Os pushes na branch `main` acionam o workflow do GitHub Actions. As credenciais e o diretório FTP necessários estão documentados em [DEPLOY-HOSTINGER.md](./DEPLOY-HOSTINGER.md).
