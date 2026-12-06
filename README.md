# Gestão Pessoal - Dashboard

Tela de Dashboard financeiro do sistema Gestão Pessoal, feita pro projeto de controle de despesas pessoais.

## Como abrir

É só abrir o `index.html` no navegador (duplo clique). Não precisa de servidor, build nem instalar nada.

> Só precisa de internet pra carregar o Tailwind CSS (CDN) e a fonte Manrope (Google Fonts).

## O que tem na tela

- Resumo do mês: total gasto, quantos lançamentos, categoria que mais gastou e alertas ativos
- Gasto por categoria comparado com o limite (mostra se tá dentro do limite, perto ou estourado)
- Alertas recentes
- Tabela com as últimas despesas

## Tecnologias usadas

- HTML5
- CSS3 (`css/style.css`)
- Tailwind CSS via CDN
- Fonte Manrope (Google Fonts)
- JavaScript puro (`js/script.js`), só pra animação (contador dos números, barra de progresso crescendo e os cards aparecendo ao rolar a página)

## Arquivos do projeto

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

## Responsivo

No celular o menu lateral vira uma barra no topo com os links lado a lado (rolando), e os cards/tabela ficam em coluna única.

---
Projeto acadêmico FIAP
