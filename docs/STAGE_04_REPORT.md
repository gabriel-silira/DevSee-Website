# Etapa 04 — Header, Footer e layouts

**Tecnicamente concluída em 01/12/2026. Progresso de implementação 4/20.** As duas páginas temporárias de fundação usam o Header flutuante, o menu móvel e o Footer compartilhado. A marca compacta transparente do Header aguarda aprovação visual.

## Revisão local

Execute `npm run dev -- --host 127.0.0.1 --port 4341`. As prévias oferecem conteúdo curto e um disclosure para testar rolagem longa. [Prévia em português](http://127.0.0.1:4341/pt-br/layouts) · [Prévia em inglês](http://127.0.0.1:4341/layouts) · [Fundação PT-BR](http://127.0.0.1:4341/pt-br/) · [Fundação EN](http://127.0.0.1:4341/)

| Captura real do Edge | Dimensões |
| --- | --- |
| [Header desktop em inglês](qa/stage-04/header-desktop-1440.png) | 1440 × 900 |
| [Header desktop em português](qa/stage-04/header-portuguese-1440.png) | 1440 × 900 |
| [Header móvel](qa/stage-04/header-mobile-360.png) | 360 × 800 |
| [Menu móvel aberto, com foco](qa/stage-04/mobile-menu-open-360.png) | 360 × 800 |
| [Footer desktop completo](qa/stage-04/footer-desktop-1440.png) | 1440 × 429 |
| [Footer móvel completo](qa/stage-04/footer-mobile-360.png) | 360 × 1022 |
| [Layout completo](qa/stage-04/shared-layout-full.png) | 1440 × 1044 |

As capturas de cabeçalho mostram o original provisório `public/brand/devsee-app-icon.png`. O olho é legível a 44 px e o fundo quadrado do PNG aparece sobre o vidro. O Footer usa `public/brand/devsee-horizontal.png` com proporção original e slogan incorporado. A troca futura do Header está concentrada em `siteIdentity.headerLogo`. Todos os candidatos transparentes continuam restritos à revisão interna.

## Navegação e layout

A barra fica no fluxo com posicionamento sticky. O vidro usa uma superfície opaca quando o navegador não oferece backdrop-filter. Um observador do topo muda a sombra sem medir continuamente a rolagem. O ResizeObserver mede a altura da barra para afastar os destinos de âncora e os elementos em foco. Em janelas muito baixas, até 14rem, a barra fica no fluxo normal.

A navegação desktop aparece a partir de **70rem de largura disponível no container**. Com o texto normal, as larguras testadas de 320 a 1024 px usaram o menu móvel. Em 1280, 1440 e 1920 px, os itens em português, o seletor e a CTA couberam em uma linha. Abaixo desse espaço, o mesmo menu usa `details/summary`, associado ao painel. Sem JavaScript, o navegador oferece a abertura, o fechamento e o estado expandido. Com JavaScript, Escape fecha o painel e devolve o foco ao controle. O painel também fecha ao navegar, ao sair dele ou ao mudar para desktop.

O registro central resolve os dois idiomas e a disponibilidade. A Home recebe `aria-current="page"`. A regra de artigos editoriais identifica DevLogs como seção com `aria-current="location"` quando houver destino. As demais páginas planejadas aparecem indisponíveis, fora da ordem de Tab e sem href. A CTA exibe o texto aprovado com cadeado e Button desabilitado. Quando a seção existir, o registro permitirá direcioná-la para `/#waitlist` ou `/pt-br/#waitlist`. Na prévia, o item inicial representa a própria composição demonstrada.

O Footer mantém Produto, Empresa e Jurídico, a versão v0.1, o estado de protótipo, os créditos do fundador e da WebNest e os destinos externos confirmados. O ano vem do build em UTC. O retorno ao topo é uma âncora nativa. Conteúdo curto, longo e futuras seções de largura total compartilham o mesmo WebsiteLayout e um único marco principal. Os seletores de idioma no Header e no Footer mantêm destinos equivalentes e nomes acessíveis distintos.

## Verificações executadas

| Verificação | Resultado observado |
| --- | --- |
| `npm run check` | 48 arquivos analisados, zero erros, avisos ou sugestões. |
| `npm run lint` e `npm run format:check` | Ambos terminaram com código zero. |
| `npm run test:i18n` | Sete testes passaram, incluindo os novos casos de navegação localizada, estado ativo de seção, disponibilidade, grupos do rodapé e CTA. |
| `npm run build` | Duas páginas estáticas, `dist/index.html` e `dist/pt-br/index.html`. |
| Desenvolvimento e produção local | As duas fundações responderam 200 e o contador React chegou a 2 em ambas. As prévias de layouts, componentes e Design System responderam 404 no build. Os caminhos futuros verificados também retornaram 404. |
| Responsividade | 56 combinações de largura, idioma, ampliação e ambiente. Foram testados 320, 360, 768, 1024, 1280, 1440 e 1920 px com texto a 100% e 200%, em EN e PT-BR. Não houve overflow horizontal ou sobreposição entre os controles visíveis. |
| Rolagem | Na prévia longa, o Header ficou em y=0 com altura de 78 px antes e depois de rolar 600 px, sem alteração da altura do documento. A âncora do conteúdo recebeu foco abaixo da barra e o retorno ao topo chegou a y=0. |
| Altura reduzida | Em 667 × 375 px com a página rolada, o painel aberto permaneceu entre y=73 e y=354. Em 320 × 320 com texto a 200%, ficou entre y=129 e y=279. A área interna aceita rolagem. |
| Teclado e semântica | O link de salto veio primeiro. Os 11 controles visitados no ensaio de Tab mantiveram foco visível. O painel fechado saiu da ordem de foco. A árvore de acessibilidade reportou os estados expandido/recolhido e os nomes localizados do controle. Escape restaurou o foco. |
| Sem JavaScript e com movimento reduzido | O disclosure, o retorno ao topo e a troca EN ↔ PT-BR funcionaram sem JavaScript. Com a preferência de movimento reduzido, a duração padrão caiu a zero, a rolagem foi imediata e o teste encontrou zero animações ativas. |
| Links, console e rede | Os destinos internos ativos renderizaram corretamente e as âncoras verificadas existiam. Os quatro endereços externos renderizados coincidiram com os aprovados. Zero erros inesperados de console, página ou rede no percurso testado. |

### Contraste no Header

O Edge amostrou os pixels da superfície final em 1440 px, no topo e após rolar. O vidro na amostra apresentou RGB (25, 31, 51). O texto principal atingiu **15,18:1**, o texto secundário **7,42:1** e o link de idioma roxo **5,15:1**. O item atual sobre o fundo elevado atingiu **13,85:1** e a CTA indisponível com cadeado **4,70:1**. O alvo móvel mediu 44 × 44 px a 100%, com contraste de **7,42:1** para a borda e **9,81:1** para o foco.

As medidas cobrem o fundo escuro e o conteúdo real desta etapa. Reavaliar o vidro sobre a futura Hero. Os ensaios usaram Edge headless com viewports emulados. Dispositivos físicos, outros motores e leitura auditiva com tecnologia assistiva ficaram fora deste ensaio.

## Arquivos e integridade

| Alteração | Arquivos |
| --- | --- |
| Criados · composição e dados | `src/layouts/WebsiteLayout.astro`, `src/data/site.ts`, `src/data/navigation.ts`, `src/dev/layouts.astro` |
| Criados · navegação | `src/components/global/NavigationItem.astro`, `src/components/global/header/Header.astro`, `src/components/global/header/PrimaryNavigation.astro`, `src/components/global/header/WaitlistCta.astro`, `src/components/global/footer/Footer.astro` |
| Criados · registros | `prompts/04-header-footer-layouts.md`, este relatório e os sete PNGs listados na revisão local |
| Modificados · implementação | `astro.config.mjs`, `src/layouts/BaseLayout.astro`, `src/components/FoundationPage.astro`, `src/components/global/SkipLink.astro`, `src/components/global/LanguageSwitcher.astro`, `src/i18n/en.ts`, `src/i18n/pt-br.ts`, `tests/i18n.test.mjs` |
| Modificados · documentação | `README.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/COMPONENT_LIBRARY.md`, `docs/I18N_GUIDE.md`, `docs/ASSET_INVENTORY.md`, `docs/DEVELOPMENT_PROGRESS.md`, `docs/DECISIONS.md` |
| Removidos | Nenhum arquivo |

A implementação reutiliza os tokens existentes e os SVGs estáticos do Lucide já instalado. Header e Footer não criaram ilhas React. O navegador carrega um módulo de aprimoramento do Header e o módulo de idioma da etapa anterior. O contador permanece como única ilha React das fundações. Nenhuma dependência foi acrescentada.

Os 42 SHA-256 do manifesto conferiram, incluindo mídia, fontes e licenças. O prompt salvo coincide byte a byte com o anexo. O repositório independente `devsee-website` permanece em `main`, sem arquivos no índice, commits ou remotos. A etapa não realizou push, deploy ou configuração de backend.

## Pendências

- **Técnica:** critérios da etapa atendidos no ambiente local.
- **Visual:** o responsável pelo projeto ainda precisa aprovar o logo compacto transparente do Header.
- **Integração futura:** habilitar cada destino somente quando a página existir. A seção Waitlist pertence à etapa 10 e o backend à etapa 17. A remoção da fundação e de seu contador fica para o início da etapa 05.

Etapas 00–03 concluídas. Etapa 04 tecnicamente concluída. **A etapa 05 — Immersive Hero — aguarda revisão e aprovação do usuário.**

## Atualização da marca

A Etapa 04.1 substituiu o fallback do ícone quadrado pelos PNGs transparentes na composição atual. As imagens deste relatório registram a etapa anterior. [Estado atual, capturas e pendência visual](STAGE_04_1_REPORT.md)
