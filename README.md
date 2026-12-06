# Gestão Pessoal - Dashboard

Tela de Dashboard financeiro do sistema Gestão Pessoal, feita pro projeto de controle de despesas pessoais.

## Como abrir

É só abrir o `index.html` no navegador (duplo clique). Não precisa de servidor, build, instalar nada nem internet, o Tailwind e a fonte Manrope já estão salvos dentro do projeto.

## O que tem na tela

- Resumo do mês: total gasto, quantos lançamentos, categoria que mais gastou e alertas ativos
- Gasto por categoria comparado com o limite (mostra se tá dentro do limite, perto ou estourado)
- Alertas recentes
- Tabela com as últimas despesas

## Tecnologias usadas

- HTML5
- CSS3 (`css/style.css` pros estilos próprios, `css/tailwind.css` já compilado, sem precisar de internet)
- Tailwind CSS
- Fonte Manrope (arquivo local, `fonts/manrope.woff2`)
- JavaScript puro (`js/script.js`), só pra animação (contador dos números, barra de progresso crescendo e os cards aparecendo ao rolar a página)

## Arquivos do projeto

```
fintech-dashboard-html/
├── index.html
├── css/
│   ├── style.css
│   └── tailwind.css
├── js/
│   └── script.js
├── fonts/
│   └── manrope.woff2
├── img/
│   └── icone.png
└── README.md
```

## Responsivo

No celular o menu lateral vira uma barra no topo com os links lado a lado (rolando), e os cards/tabela ficam em coluna única.

---
Projeto acadêmico FIAP
