# Guia Definitivo de Redes

Este repositório hospeda a versão para GitHub Pages do guia "Guia Definitivo de Redes - A Jornada Completa da Informação".

## Publicação

O site é publicado automaticamente por meio do GitHub Pages a partir da branch `main`. Após cada push, a página ficará disponível em `https://<usuario>.github.io/guia-definitivo-redes/` (substitua `<usuario>` pelo seu nome de usuário GitHub).

## Estrutura

- `index.html`: estrutura principal da página.
- `assets/conteudo-*.html`: conteúdo dividido em partes carregadas pela página.
- `assets/style.css` e `assets/app.js`: apresentação e carregamento do guia.

## Desenvolvimento local

Como o conteúdo é carregado de um arquivo separado, use um servidor HTTP
estático na pasta do projeto. Por exemplo, com Python:

```bash
python3 -m http.server 8000
```

Depois, acesse `http://localhost:8000` no navegador.
