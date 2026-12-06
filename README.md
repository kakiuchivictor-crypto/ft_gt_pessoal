# Gestão Pessoal - Dashboard

Tela única de **Dashboard financeiro** do sistema Gestão Pessoal, desenvolvido para o projeto de controle de despesas pessoais.

## Como abrir

Basta abrir o arquivo `index.html` diretamente no navegador (duplo clique). Não é necessário servidor, build ou instalação de dependências.

> Requer conexão com a internet apenas para carregar o Tailwind CSS (via CDN) e a fonte Inter (Google Fonts).

## O que a tela mostra

- Visão geral de gastos do mês (total, nº de lançamentos, categoria com mais gasto, alertas ativos)
- Progresso de gasto por categoria em relação ao limite definido (com indicação visual de status: dentro do limite, perto do limite, limite excedido)
- Alertas recentes
- Tabela com as últimas despesas registradas

## Tecnologias

- HTML5
- CSS3 (arquivo próprio em `css/style.css`)
- [Tailwind CSS](https://tailwindcss.com/) via CDN
- Fonte [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts)
- JavaScript puro, sem frameworks (`js/script.js`) — pequenas animações de interface (contadores, barras de progresso e entrada suave dos blocos)

## Estrutura de arquivos

```
fintech-dashboard-html/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── img/
│   └── icone.png
└── README.md
```

## Responsividade

O layout se adapta a telas mobile: a barra lateral de navegação vira uma barra superior com menu horizontal rolável, e os cards/tabelas se reorganizam em coluna única.

---
Projeto acadêmico — FIAP
