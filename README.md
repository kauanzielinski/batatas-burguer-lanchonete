# Batata's Burguer — React + Vite

Cardápio digital da Batata's Burguer, com carrinho, busca, idiomas, Pix e pedido via WhatsApp.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Testes

```bash
npm test
```

## Build de produção

```bash
npm run build
npm run preview
```

A aplicação mantém a lógica de pedidos em um módulo de runtime isolado (`src/appRuntime.js`) enquanto a migração para componentes React pode continuar de forma incremental.

### Performance

- A imagem principal do cardápio foi convertida para WebP.
- O favicon e os ícones PWA usam PNGs quadrados e leves.
- O script do QR Code é carregado com `defer`.
- `node_modules` e `dist` não devem ser versionados no Git.
- As imagens de screenshots são mantidas apenas como material do projeto e não são carregadas pela aplicação.

## Publicação

Este projeto está preparado para Vercel/GitHub. No ambiente de publicação, execute `npm install` e `npm run build`.

> Observação: a pasta `node_modules` não é incluída no ZIP final. Isso é intencional e evita enviar dezenas de megabytes de dependências; a plataforma de hospedagem instala as dependências a partir do `package-lock.json`.
