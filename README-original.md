#  Batata's Burguer — versão refatorada

Projeto de cardápio digital desenvolvido com **HTML, CSS e JavaScript moderno (ES Modules)**, sem React.

## Melhorias desta versão

- JavaScript separado em módulos por responsabilidade
- Dados do cardápio separados da lógica
- Traduções separadas
- Persistência de carrinho, idioma, tema, entrega e pagamento com `localStorage`
- Busca por nome com normalização e tolerância a pequenos erros
- Geração de Pix e mensagem do WhatsApp isoladas em utilitários testáveis
- Testes automatizados com Node.js
- PWA com `manifest.webmanifest` e Service Worker
- Mantido o visual e o fluxo principal do projeto original
- Melhorias de acessibilidade e foco do carrinho preservadas

## Estrutura

```text
├── index.html
├── style.css
├── manifest.webmanifest
├── sw.js
├── package.json
├── js/
│   ├── main.js
│   ├── config.js
│   ├── data/
│   │   ├── menu.js
│   │   └── translations.js
│   └── utils/
│       ├── cart.js
│       ├── format.js
│       ├── order.js
│       ├── search.js
│       └── storage.js
└── tests/
    ├── search.test.js
    └── order.test.js
```

## Como testar

```bash
npm test
```

Para testar o PWA e módulos ES, abra o projeto por um servidor local (por exemplo, Live Server), não diretamente com `file://`.

> Os dados de WhatsApp e Pix continuam sendo fictícios, como no projeto original.


## Correção do checkout Pix

O painel de pagamento foi ajustado para manter o QR Code, código Pix, subtotal e botão do WhatsApp separados e legíveis em telas menores. O QR Code também é dimensionado responsivamente e a área do checkout possui rolagem própria quando necessário.
