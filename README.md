# Cidade Livre ES

Landing page editorial do portal **Cidade Livre ES** (`@cidade_livre_es`), focada em notícias de política, gestão pública, infraestrutura, território e eleições na região Norte do Espírito Santo.

## Estrutura do projeto

```text
cidade-livre-es/
├── index.html          # Estrutura semântica e SEO da página
├── styles/
│   └── main.css        # CSS puro com tema claro/escuro e layout responsivo
├── data/
│   └── noticias.js     # Configuração, reportagens, indicadores e dados eleitorais
├── js/
│   └── app.js          # Filtros, busca, modal de leitura, gráfico eleitoral e tema
└── assets/             # Imagens editoriais ilustrativas
    ├── norte_es_hero.jpg
    ├── norte_es_rodovia.jpg
    ├── norte_es_territorio.jpg
    └── norte_es_politica.jpg
```

## Como rodar localmente

Por usar apenas HTML, CSS e JavaScript puros (sem bundler obrigatório), você pode abrir `index.html` diretamente no navegador ou subir um servidor estático:

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080`.

## Como adicionar ou editar notícias

Edite `data/noticias.js` e acrescente um novo objeto em `window.ARTICLES`:

```js
{
  id: "slug-unico-da-materia",
  title: "Título da reportagem",
  category: "Infraestrutura", // ou Política & Eleições, Território & Justiça, Saúde & Segurança
  secondaryCategory: null,
  city: "São Mateus",
  cities: ["São Mateus"],
  date: "31 dez 2026",
  sortDate: "2026-12-31T09:00",
  source: "Nome da fonte",
  url: "https://...",
  image: null, // ou "assets/sua-imagem.jpg"
  imageCaption: null,
  summary: "Resumo curto exibido no card.",
  highlights: ["Ponto principal 1", "Ponto principal 2"],
  details: "Contexto completo exibido no modal de leitura.",
  actors: ["Órgão ou liderança citada"],
}
```

## Fontes da edição inicial (dez/2026)

- [Governo do Estado do Espírito Santo](https://www.es.gov.br/)
- [SEG-ES](https://seg.es.gov.br/)
- [MPES](https://mpes.mp.br/)
- [Prefeitura de Linhares](https://linhares.es.gov.br/)
- [g1 Espírito Santo](https://g1.globo.com/es/espirito-santo/)
- [A Gazeta](https://www.agazeta.com.br/)
- [Folha Vitória](https://www.folhavitoria.com.br/)
- [Século Diário](https://seculodiario.com.br/)
- [Congresso em Foco](https://www.congressoemfoco.com.br/)

> **Observação:** as imagens incluídas em `assets/` são ilustrativas e estão identificadas na própria interface. O formulário de sugestão de pauta é um protótipo front-end pronto para ser conectado a WhatsApp, e-mail ou serviço externo (ex.: Formspree / API própria).
