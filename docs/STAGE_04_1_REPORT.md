# Etapa 04.1 — Correção da marca transparente

O Header desktop usa o olho e o wordmark do PNG compacto já existente. O Header móvel usa somente o olho isolado. O Footer usa a arte horizontal transparente e o slogan oficial como texto em inglês. O progresso permanece em **4/20** e a composição aguarda aprovação visual.

## Verificação dos arquivos

Foram inspecionados os sete PNGs de marca na raiz de `assets-review/` e o símbolo original WebNest em `public/brand/`. Os quatro transparentes da revisão e o símbolo WebNest têm alfa de 0 a 255, com os quatro cantos totalmente transparentes. Os três outros candidatos DevSee são opacos, incluindo o horizontal do Starter Pack, que incorpora o slogan. A comparação mostra cada arte sobre Midnight Navy e a cor amostrada do vidro na etapa 04. As capturas mostram a renderização atual sobre o Header e o Footer. [Comparação de fundos](qa/stage-04.1/brand-comparison.png)

| Variante | Identificação e decisão |
| --- | --- |
| DevSee horizontal compacto | `devsee-logo-horizontal-transparente.png`. Olho e wordmark, sem slogan na arte. Usado no Header desktop e no Footer. |
| DevSee olho isolado | `devsee-simbolo-transparente.png`. Usado no Header móvel, mantendo o breakpoint de navegação. |
| DevSee horizontal completo | O horizontal disponível com slogan dentro da arte tem fundo opaco. O Footer usa o composto transparente com o slogan em HTML uma vez. Um PNG horizontal transparente com slogan incorporado permanece pendente. |
| DevSee vertical | `devsee-logo-vertical-slogan-transparente.png`. Registrado para uso futuro. |
| WebNest logo | `webnest-logo-transparente.png`. Registrado para uso futuro. |
| WebNest símbolo | `webnest-symbol.png`. O original em `public/brand/` já é transparente e possuía referência central. |

Os logos usados no layout ficaram legíveis sem fundo retangular ou halo visível na escala testada. As variantes verticais têm miolos e letras pequenas que perdem nitidez em tamanho reduzido. As referências foram preparadas para revisão na escala de cada seção futura. As quatro cópias públicas são idênticas aos arquivos de origem. Os **42 hashes anteriores e os 4 novos** foram conferidos.

## Validação e capturas

`npm run check` analisou 48 arquivos sem diagnósticos. Lint, formatação, build estático e os sete testes de i18n passaram. O Edge headless verificou PT-BR e EN em desenvolvimento e no preview do build, totalizando 28 combinações com larguras de 320, 360, 768, 1024, 1280, 1440 e 1920 px. Os logos corretos carregaram nas duas regiões, com as proporções esperadas e sem rolagem horizontal, sobreposição entre os controles da barra ou erros de console e HTTP. As rotas internas testadas responderam 404 em produção local. Os testes usaram viewports emulados.

| Vista | Português | Inglês |
| --- | --- | --- |
| Header desktop | [PT-BR](qa/stage-04.1/header-pt-BR-1440.png) | [EN](qa/stage-04.1/header-en-1440.png) |
| Header móvel | [PT-BR](qa/stage-04.1/header-pt-BR-360.png) | [EN](qa/stage-04.1/header-en-360.png) |
| Footer desktop | [PT-BR](qa/stage-04.1/footer-pt-BR-1440.png) | [EN](qa/stage-04.1/footer-en-1440.png) |
| Footer móvel | [PT-BR](qa/stage-04.1/footer-pt-BR-360.png) | [EN](qa/stage-04.1/footer-en-360.png) |

Prévia local em `npm run dev -- --host 127.0.0.1 --port 4341`. [Português](http://127.0.0.1:4341/pt-br/layouts) · [Inglês](http://127.0.0.1:4341/layouts)

## Arquivos

- Arte adicionada em `public/brand/` com os quatro nomes do inventário e registros correspondentes em `docs/asset-manifest.csv`.
- Uso atualizado em `BrandLogo.astro`, `src/data/site.ts`, `Header.astro` e `Footer.astro`.
- Documentação em `README.md` e nos registros de inventário, progresso, decisões e revisão da etapa 04. Capturas e comparação em `docs/qa/stage-04.1/`.
- Repositório independente em `main`, índice vazio, sem commits, remotos, push ou deploy.


## Revisão de alinhamento do rodapé

O alinhamento do rodapé usa o início visível do wordmark composto, compensando a margem transparente do PNG por CSS. O slogan e os badges compartilham essa borda esquerda. O espaçamento vertical considera a área transparente da arte. As capturas registram a composição ajustada.
