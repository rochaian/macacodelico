# Macaco Délico · Aspília

Site da coleção **Aspília · Siga o Instinto** da Macaco Délico.

## Rodar localmente

```bash
python3 -m http.server 4321 --directory site
```

Depois abra http://localhost:4321.

## Estrutura

- `site/index.html`: página
- `site/styles.css`: estilos
- `site/main.js`: o "detox" no scroll, o herbário e o lookbook
- `site/produtos.js`: **catálogo editável** (nomes, cores, preços, links da loja)
- `site/img/`: fotos otimizadas (WebP)
- `ESTRATEGIA.md`: diagnóstico e estratégia de lançamento

## Deploy (Vercel)

O `vercel.json` na raiz já configura tudo: site estático sem build, servido a partir de `site/`.

- Toda PR gera um preview, e o merge na `main` publica em produção.
- Cache de 7 dias nas imagens e cabeçalhos de segurança básicos.
- `404.html` próprio, `robots.txt` e `sitemap.xml`.
- **Web Analytics:** o script já está na página; falta ativar em *Vercel › Project › Analytics*.
- **Domínio:** adicione `macacodelico.com.br` em *Settings › Domains*. A imagem de prévia (og:image), o canonical e o sitemap já apontam para esse domínio.
