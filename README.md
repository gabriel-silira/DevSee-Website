# DevSee Website — Development Starter

Especificação v1.0 · Home bilíngue com as onze seções implementadas. Progresso do site 16/20.

Stage 00 organizou este workspace de preparação. Contém a documentação de referência e os assets recuperados e derivados web. O site tem repositório Git local próprio. Não sobrescreva arquivos existentes sem revisar.

## Como começar
1. Abra a raiz do repositório `devsee-website`. Preserve o app e o motion em seus próprios repositórios.
2. O Starter Pack já foi integrado à raiz com `docs/`, `public/` e `assets-review/`.
3. Confira `docs/ASSET_INVENTORY.md`. Os arquivos em `assets-review/` são candidatos; não publicar até aprovação. Os masters de vídeo devem ficar guardados fora do site.
4. As etapas 01 a 13 foram concluídas tecnicamente. Consulte os relatórios da fundação, do design system e da biblioteca bilíngue em `docs/`.
5. Avance apenas com autorização explícita e atualize `docs/DEVELOPMENT_PROGRESS.md`.

Hospedagem deliberadamente indefinida. Não criar projeto remoto, configurar adapter de produção, enviar e-mail real ou publicar nada nesta etapa. As páginas jurídicas finais dependem da infraestrutura real e revisão.

## Mapa de leitura
- `docs/PROJECT_OVERVIEW.md`: visão, escopo e decisões.
- `docs/ARCHITECTURE.md`: estrutura e contrato de arquitetura.
- `docs/DESIGN_SYSTEM.md`: tokens e componentes.
- `docs/MOTION_SYSTEM.md`: especificação de movimento.
- `docs/PAGE_SPECIFICATIONS.md`: 11 seções da Home e 9 templates internos.
- `docs/ASSET_INVENTORY.md` e `docs/asset-manifest.csv`: arquivos reais e pendências.
- `docs/CONTENT_GUIDELINES.md`: DevLogs, changelog e documentos legais.
- `docs/SEO_STRATEGY.md`: SEO, acessibilidade e desempenho.
- `docs/WAITLIST_SPEC.md`: backend e privacidade.
- `docs/DEVELOPMENT_PROGRESS.md`: 20 etapas com critérios de aceite.
- `docs/DECISIONS.md`: decisões aprovadas e decisões abertas.

## Desenvolvimento local

Na raiz de devsee-website, use Node 24.19.0 e npm 12.2.3, versões verificadas nesta etapa.

```sh
npm ci
npm run dev
```

Abra o endereço local indicado pelo Astro. A Home abre com o Hero e a captura real do feed do protótipo.

Use `npm run check` para TypeScript e Astro, `npm run lint` para ESLint e `npm run format:check` para conferir formatação. `npm run format` aplica o Prettier. Gere a versão estática com `npm run build` e confira com `npm run preview`. As versões instaladas e os resultados estão no [relatório da Etapa 01](docs/STAGE_01_REPORT.md).

## Referências locais e idiomas

Execute `npm run dev -- --host 127.0.0.1 --port 4341`. As páginas iniciais estão em [inglês](http://127.0.0.1:4341/) e [português brasileiro](http://127.0.0.1:4341/pt-br/). As referências de [componentes](http://127.0.0.1:4341/pt-br/components) e do [Design System](http://127.0.0.1:4341/design-system) ficam disponíveis em desenvolvimento. O build gera as duas Homes estáticas.

Execute `npm run test:i18n` para verificar dicionários, disponibilidade de rotas, relações editoriais e SEO condicional. [Biblioteca de componentes](docs/COMPONENT_LIBRARY.md) · [Guia de i18n](docs/I18N_GUIDE.md) · [Relatório e capturas da etapa 03](docs/STAGE_03_REPORT.md)

As duas Homes usam Header, menu móvel e Footer. Consulte a [prévia de layouts em português](http://127.0.0.1:4341/pt-br/layouts), a [versão inglesa](http://127.0.0.1:4341/layouts) e o [relatório com as sete capturas](docs/STAGE_04_REPORT.md).

O progresso de implementação é 16/20. O Header usa as variantes transparentes já existentes. O Footer combina a marca transparente com o slogan em texto. Consulte a [revisão visual da etapa 04.1](docs/STAGE_04_1_REPORT.md). O Hero aguarda aprovação visual. O filme aguarda aprovação visual. [Seção em português](http://127.0.0.1:4341/pt-br/#brand-film) · [Relatório da etapa 06](docs/STAGE_06_REPORT.md). [Relatório, capturas e gravação da etapa 05](docs/STAGE_05_REPORT.md).

Revise as novas seções [About](http://127.0.0.1:4341/pt-br/#about) e [Core Features](http://127.0.0.1:4341/pt-br/#core-features). O [relatório da etapa 07](docs/STAGE_07_REPORT.md) reúne as capturas, o texto para aprovação e os resultados de QA.

O [App Showcase](http://127.0.0.1:4341/pt-br/#app-showcase) apresenta seis telas reais do protótipo. Consulte o [relatório da etapa 08](docs/STAGE_08_REPORT.md) para revisar a rolagem e a seleção manual.

## Etapa 09 · Diário e roadmap

[Construindo em público](http://127.0.0.1:4341/pt-br/#building-in-public) apresenta o diário enquanto as cinco pautas aguardam publicação. O [roadmap](http://127.0.0.1:4341/pt-br/#roadmap-preview) mostra os quatro primeiros marcos do app, com detalhes acessíveis sem JavaScript. [Relatório e capturas](docs/STAGE_09_REPORT.md).

## Etapa 10 · Home bilíngue

A Home apresenta as onze seções em inglês e português. Os links do Header, Hero e Footer levam à lista de espera. As inscrições aguardam a política de privacidade e o fluxo de cadastro. [Relatório, capturas e gravações da etapa 10](docs/STAGE_10_REPORT.md).

## Etapa 11 — Features

A página Features apresenta as experiências do aplicativo e seus marcos planejados. [Inglês](http://127.0.0.1:4341/features) · [Português](http://127.0.0.1:4341/pt-br/features) · [Relatório, capturas e gravações](docs/STAGE_11_REPORT.md).

## Etapa 12 — Roadmap

O roadmap do aplicativo já está disponível em [inglês](http://127.0.0.1:4341/roadmap) e [português](http://127.0.0.1:4341/pt-br/roadmap). Os dez marcos podem ser consultados diretamente, por exemplo em [v0.4](http://127.0.0.1:4341/pt-br/roadmap#v0.4). [Relatório e gravações](docs/STAGE_12_REPORT.md).

## Etapa 13 — DevLogs e artigos

A biblioteca está disponível em [inglês](http://127.0.0.1:4342/devlogs) e [português](http://127.0.0.1:4342/pt-br/devlogs). As cinco pautas aguardam aprovação. [Guia editorial](docs/EDITORIAL_GUIDE.md) · [Relatório e gravações](docs/STAGE_13_REPORT.md).

## Etapa 14 — Changelog

O Release Center apresenta o marco atual do aplicativo e o histórico de notas aprovadas. A primeira nota do protótipo aguarda revisão editorial. [Português](http://127.0.0.1:4362/pt-br/changelog) · [Inglês](http://127.0.0.1:4362/changelog) · [Guia de manutenção](docs/CHANGELOG_GUIDE.md) · [Relatório e revisão visual](docs/STAGE_14_REPORT.md).

## Etapa 15 — Sobre

A página apresenta a origem e o propósito do DevSee, seus públicos, valores e criadores. [Português](http://127.0.0.1:4362/pt-br/about) · [Inglês](http://127.0.0.1:4362/about) · [Relatório, capturas e gravações](docs/STAGE_15_REPORT.md).

## Etapa 16 — Documentação legal e 404

A Política e os Termos estão em revisão. O 404 personalizado oferece ações de recuperação em inglês e português. [Relatório, prévias e evidências](docs/STAGE_16_REPORT.md) · [Dependências legais](docs/LEGAL_DEPENDENCIES.md).
