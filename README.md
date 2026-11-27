# Echpro: site institucional

Site da Echpro (criação de websites e e-mails corporativos, Maxixe, Inhambane). HTML, CSS e JavaScript simples, sem dependências nem passo de compilação.

## Estrutura

```
index.html          página principal (SEO, dados estruturados, conteúdo)
css/styles.css      estilos e paleta (variáveis no topo)
js/main.js          menu móvel, links e formulário WhatsApp
assets/             favicon e imagem de partilha (og-image.png)
404.html robots.txt sitemap.xml
.github/workflows/  publicação automática no GitHub Pages
```

## Publicar no GitHub

```bash
git init -b main
git add .
git commit -m "Site Echpro"
git remote add origin https://github.com/SEU-UTILIZADOR/echpro-site.git
git push -u origin main
```

No GitHub: **Settings > Pages > Source: GitHub Actions**. Cada `git push` para `main` publica o site.

## Domínio próprio

Os endereços em `index.html`, `robots.txt` e `sitemap.xml` usam `https://echpro.mz/`. Se o domínio for outro, substitua-o nesses três ficheiros. Para ligar o domínio ao GitHub Pages, crie um ficheiro `CNAME` com o domínio e configure o DNS.

## Editar

- **WhatsApp**: variável `NUM` em `js/main.js`
- **Contacto**: e-mail `ebenchume@sapo.mz` e telefone no `index.html` (contactos, rodapé e dados estruturados)
- **Cores**: variáveis `--pri`, `--deep` e `--acc` em `css/styles.css`
- **Preços**: secção `#precos` e dados estruturados (JSON-LD) no topo do `index.html`

Todos os direitos reservados, Echpro.
