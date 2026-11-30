# raffaeldutra.github.io

Site pessoal feito com [Astro](https://astro.build), publicado no GitHub Pages.

Tudo roda em Docker; no host bastam Docker (com Compose) e `make`.

```bash
make up        # desenvolvimento com live-reload: http://localhost:4325
make build     # site estático em ./dist
make preview   # build + nginx: http://localhost:8325
make check     # verifica tipos e conteúdo
make down      # derruba os containers
make help      # demais comandos
```

Os servidores ficam acessíveis pela rede em `http://IP-DA-MAQUINA:porta`; o
`make up` e o `make preview` mostram o endereço. Para trocar as portas ou
restringir ao próprio computador (`BIND_IP=127.0.0.1`), copie `.env.example`
para `.env`.

## Conteúdo

O site tem duas versões: português na raiz e inglês em `/en/`. Cada coleção tem
uma pasta por idioma (`pt-br` e `en`), e **a tradução de um arquivo é o arquivo de
mesmo nome na outra pasta**.

| Caminho | O quê | URL (inglês com `/en` na frente) |
|---|---|---|
| `src/content/pages/<idioma>/home.md` | Apresentação da página inicial (`headline` e texto) | `/` |
| `src/content/pages/<idioma>/cv.md` | Currículo (manter as duas versões iguais) | `/cv/` |
| `src/content/pages/<idioma>/**/*.md` | Demais páginas (links, treinamentos) | mesmo caminho do arquivo |
| `src/content/blog/<idioma>/AAAA-MM-DD-nome.md` | Posts | `/blog/AAAA/MM/DD/slug/` |
| `src/content/talks/<idioma>/nome.md` | Palestras | `/presentations/nome/` |
| `src/content/projects/<idioma>/nome.md` | Projetos | `/projects/nome/` |
| `public/` | Arquivos copiados sem alteração (imagens, `CNAME`, `ads.txt`) | `/` |

No blog, a URL usa o campo `slug` do cabeçalho; sem ele, o nome do arquivo sem a
data. A data da URL vem do campo `date`. O `slug` pode ser diferente em cada idioma.

Um conteúdo sem tradução aparece só no seu idioma, e o seletor PT/EN leva à
listagem da seção. Os textos da interface (menu, botões, datas) ficam em
`src/i18n/ui.ts`.

Em posts e palestras, `title` e `date` são obrigatórios; `description`, `tags` e
`featured` e `draft` são opcionais. Rascunhos aparecem apenas no `make up`.
Posts com `featured: true` vão para os destaques da página inicial; sem nenhum
marcado, aparecem os três mais novos.

Em projetos, `title` e `description` são obrigatórios; `category`, `repo`,
`demo`, `tags`, `order` e `draft` são opcionais. As páginas de `/tags/` são geradas automaticamente.

Nome do site, menu e links ficam em `src/consts.ts` (rótulos em inglês em `src/i18n/ui.ts`); o visual, em
`src/styles/global.css`.

## Publicação

O push na branch `main` executa `.github/workflows/deploy.yml`. No GitHub, em
*Settings → Pages → Source*, selecione **GitHub Actions**.

O domínio está em `site` (`astro.config.mjs`) e em `public/CNAME`.
