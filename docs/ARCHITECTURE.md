# Architecture

## Static first
Astro gera HTML para conteúdo e páginas. React islands apenas para interatividade (App Showcase, Explorer do Roadmap, filtros DevLogs, controles do player, Waitlist quando necessário). Use CSS/SVG e JS leve para animações simples; hidratação `client:visible` quando apropriado, `client:load` somente para interação imediatamente necessária. Nada de SPA global. MDX para artigos e legais; collections com validação Zod e filtros de publicação. Native routing e i18n. Não instalar bibliotecas sem necessidade. Tailwind + CSS tokens. npm com lockfile; Node compatível com a versão Astro escolhida (verificar docs). Vitest/Playwright e axe-core conforme etapa.

## Rotas
EN `/`, `/features`, `/roadmap`, `/devlogs`, `/devlogs/:slug`, `/changelog`, `/about`, `/privacy`, `/terms`; equivalentes sob `/pt-br/`, preservando slug estável/ID de tradução. 404 real para rotas inexistentes, inclusive artigo inválido; fallback em idioma apropriado. Rota de API futura `/api/waitlist/*` com execução no servidor. Não usar catch-all rewrite com 200 para URLs inválidas. Definir adapter após decisão de hosting; static build local sem integrar serviços. API pode exigir adapter ou runtime separado; não simular produção.

## Estrutura de referência
```
README.md
docs/
public/{brand,videos,posters,icons,og,fonts}/
src/
  assets/{brand,screenshots/v0.1,images,illustrations}/
  components/{global,home,features,roadmap,devlogs,article,changelog,about,legal,errors,waitlist,motion,mdx,ui}/
  content/{devlogs,changelog,legal}/
  content.config.ts
  data/{brand,product,roadmap,features,navigation}.ts
  i18n/{en,pt-br}.ts
  layouts/{BaseLayout,PageLayout,ArticleLayout,LegalLayout}.astro
  lib/{seo,validation,email,supabase}/
  pages/
  styles/
  types/
assets-originals/{photography,screenshots/v0.1}/
assets-review/
supabase/migrations/
tests/{unit,e2e}/
.github/workflows/
.env.example
astro.config.mjs
package.json
package-lock.json
```
Criar sob demanda, não pastas vazias. Pastas `assets-review/` fora de `public/`, não importar sem aprovação. Usar `public/` para vídeos/posters e logos existentes; otimizar imagens adicionais pelo pipeline Astro. `docs/` não publicado.

## Single source of truth
`brand`: slogan, links confirmados, autoria; `product`: marco atual do app e estado de disponibilidade; `roadmap`: IDs de marcos, status e escopo; `features`: referenciar IDs de marcos; changelog: entradas verificadas com milestoneId, versão técnica e mudanças por categoria. Derivar cards/footer/home de dados consistentes. Não duplicar release status. Validar IDs, links, versões e traduções durante build. DevLogs ID estável, locale e slug; publicar apenas status published com data real. Legais com versionamento independente e vigência. Nenhum dado pessoal nessas coleções.

## Hosting portable
Build estático para páginas, endpoints dinâmicos somente quando backend for integrado. API/serviços encapsulados; segredos no ambiente server-only. Decisão posterior inclui runtime Node/edge, adapter, domínio, segurança, status 404, cache, mídia e custos. Não configurar deploy agora. GitHub repositório independente; ambientes dev/preview/prod separados. Sem mutação remota sem autorização.

## Fundação implementada

A Etapa 01 usa Astro estático, React com hidratação local, TypeScript estrito e Tailwind 4 pelo Vite. O alias `@/*` resolve arquivos em `src/*`. O layout recebe idioma, título e descrição opcional. A rota de verificação usa inglês e uma ilha React removível. O build e os navegadores exercitaram os imports com alias. [Versões e validações](STAGE_01_REPORT.md)

## Estilos e rota de desenvolvimento

O BaseLayout importa `src/styles/global.css`. O Tailwind 4 recebe o tema via CSS e o plugin Vite já instalado. Tokens, tipografia, movimento e utilitários ficam em arquivos separados, disponíveis para Astro e ilhas React. Os exemplos de uso estão no [Design System](DESIGN_SYSTEM.md).

Em `astro.config.mjs`, o hook `astro:config:setup` injeta `/design-system` apenas quando `command === "dev"`. Sua fonte fica em `src/dev/design-system.astro`, fora de `src/pages`. O escopo de detecção de classes inclui as amostras para exercitar o tema também no CSS compilado. O HTML, script de demonstração e estilos locais da página dependem da rota de desenvolvimento. A rota estática `/` mantém a ilha React de verificação da etapa 01.

## Componentes e roteamento da etapa 03

As entradas Astro `src/pages/index.astro` e `src/pages/pt-br/index.astro` reutilizam `FoundationPage.astro`. O BaseLayout resolve o idioma pela URL, recebe os metadados da página e oferece o link de salto para o conteúdo principal. A configuração i18n do Astro importa os mesmos idiomas de `src/i18n/config.ts`. O catálogo de rotas distingue caminhos previstos de páginas efetivamente disponíveis.

A biblioteca em `src/components/ui` e `src/components/global` produz HTML e SVG estáticos. A única ilha das fundações continua sendo o contador React. O seletor de idioma usa âncoras e um aprimoramento pequeno para parâmetros e fragmentos. As rotas de referência são injetadas apenas pelo comando de desenvolvimento. [Biblioteca de componentes](COMPONENT_LIBRARY.md) · [Guia de internacionalização](I18N_GUIDE.md)

## Estrutura compartilhada da etapa 04

As duas fundações usam `WebsiteLayout.astro`. Ele entrega o Header e o Footer aos slots do BaseLayout e passa o conteúdo da rota ao único `main#main-content`. O BaseLayout mantém idioma, metadados, CSS, SkipLink e o destino `#page-top`. A coluna flexível do documento mantém o Footer após o conteúdo, inclusive em páginas curtas. Cada seção escolhe seu próprio container. Uma seção imersiva futura pode ocupar a largura total.

`src/data/navigation.ts` organiza a navegação principal, os três grupos do rodapé e o destino da Waitlist. A disponibilidade das páginas vem de `publishedPath`. `src/data/site.ts` centraliza os perfis confirmados, as referências de marca e o endereço da WebNest. O módulo de produto continua sendo a origem da versão e do status. As rotas `/layouts` e `/pt-br/layouts` são injetadas apenas durante `astro dev`. [Implementação e QA](STAGE_04_REPORT.md)

## Home da etapa 05

As duas rotas públicas renderizam `HomePage.astro`, que obtém o idioma da URL, fornece os metadados ao WebsiteLayout e renderiza `home/hero/Hero.astro`. A composição usa HTML estático e o mockup compartilhado em `components/global/SmartphoneMockup.astro`. O feed passa pelo pipeline local de imagens do Astro durante o build. Header, Footer e seletor de idioma continuam compartilhados. A integração React está disponível para etapas futuras. Os componentes temporários FoundationPage e FoundationCheck foram removidos após a conferência das dependências.

## Etapa 06 — Brand Film

HomePage renderiza BrandFilm após Hero, dentro do WebsiteLayout existente. O HTML estático inclui a âncora, um picture responsivo, links MP4 e um único elemento video. O script local aprimora os links com reprodução na página.

## Etapa 07 — About e Core Features

HomePage compõe AboutSection e CoreFeatures após BrandFilm. `src/data/home-sections.ts` define a ordem dos públicos, dos recursos e os fragmentos localizados compartilhados com o seletor de idioma. Os componentes Astro geram HTML estático; as imagens passam pelo pipeline local durante o build.

## Etapa 08 — App Showcase

HomePage inclui AppShowcase depois do Bento, sob `#app-showcase`. A configuração em `src/data/showcase.ts` ordena seis IDs que correspondem aos arquivos WebP, suas chaves de tradução e seus acentos. `AppShowcase.astro` gera capítulos, links de fallback e templates inertes. Um custom element TypeScript mantém a seleção. Observadores e listeners são desconectados quando o componente sai do documento.

## Etapa 09 · Dados estáticos da Home

As duas rotas usam HomePage e registram building-in-public e roadmap-preview entre as âncoras compartilhadas. Em src/data/editorial-previews.ts, journalPreview recebe pautas tipadas e devolve destaque e itens de apoio apenas para traduções publicadas com data válida e destino registrado. Na etapa 13, alimentar publishedSlugs exclusivamente com páginas geradas pela coleção MDX e validar datas, capas e tempo de leitura na origem. Nenhum slug proposto habilita uma rota.

Em src/data/roadmap.ts, a posição na lista define a ordem. O ID identifica o título, o resumo e o escopo nos dicionários (sufixos Body e Scope). home seleciona a prévia. currentMilestone aponta explicitamente para o primeiro marco. product.ts deriva dele a versão para Hero, Footer, Features e Showcase e mantém o estado de protótipo. Ao mudar de versão, revisar o marco atual, status e disponibilidade do produto juntos. A etapa 12 reutilizará os dez registros.

## Etapa 10 · Home bilíngue

HomePage monta MeetTheCreators e WaitlistSection após RoadmapPreview e registra suas âncoras no seletor de idioma. CreatorPanel lê os perfis de src/data/site.ts. A disponibilidade de navegação pertence a src/data/navigation.ts e a de inscrição a src/data/waitlist.ts. WaitlistForm renderiza HTML estático. As rotas bilíngues waitlist-preview são injetadas exclusivamente em astro dev. A integração futura depende de validação no servidor e consentimento aprovado.

## Etapa 11 — Features

As duas rotas usam FeaturesPage. ExperienceSection associa chaves da Home às telas do Showcase e aos IDs do roadmap. StatusBadge lê o estado do marco. As seis imagens WebP passam pelo SmartphoneMockup com dimensões intrínsecas, derivados responsivos e carregamento tardio. FeatureNavigation acrescenta um script exclusivo da página.

## Etapa 12 — Roadmap

RoadmapPage compõe o Hero, a trajetória, a visão geral, a linha do tempo, VersionExplorer e o convite final. A ordem, o estado e os fragmentos usam os registros de src/data/roadmap.ts. As associações inversas de recursos são derivadas dos marcos de experiences. Os dois controladores do navegador atuam sobre HTML estático e operam de forma independente.

## Etapa 13 — DevLogs e artigos

A coleção local devlogs usa o loader glob e MDX. O schema em src/data/editorial-previews.ts valida os metadados. src/data/journal.ts verifica as relações e seleciona os registros disponíveis para a Home, a biblioteca e as rotas estáticas por slug. A busca usa o HTML renderizado e as tags. Os exemplos de desenvolvimento são filtrados antes da seleção pública.

## Etapa 14 — Changelog

O Release Center é gerado em Astro a partir de `src/data/changelog.ts`. Duas rotas usam a mesma composição. A seleção pública ocorre no build e consulta o catálogo editorial somente quando um registro tem referências. A página usa âncoras HTML e os scripts globais existentes. Os exemplos ficam no ponto de entrada exclusivo do servidor de desenvolvimento.

## Etapa 15 — Sobre

As duas rotas About usam `components/about/AboutPage.astro` e WebsiteLayout. O HTML estático combina a narrativa institucional com os componentes já usados na Home para públicos, criadores, identidade e CTA. A ordem dos valores está em `data/values.ts`. A página usa os dados de marco e os destinos localizados existentes.

## Etapa 16 — Documentação legal e 404

Quatro rotas legais reutilizam LegalDocument e o modelo bilíngue validado em `src/data/legal.ts`. O fallback Astro usa `404.html`. A composição portuguesa também gera `pt-br/404/index.html` para seleção manual ou uso pela hospedagem que puder responder com status 404 preservando a URL solicitada.
