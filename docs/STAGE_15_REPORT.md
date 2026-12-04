# Etapa 15 — Sobre o DevSee

**Conclusão técnica em 04/12/2026. Progresso do site em 15/20.** A página institucional está pronta para revisão visual e editorial. A Home mantém suas onze seções. A etapa 16, páginas legais e 404, aguarda autorização.

## Página e conteúdo

A composição “Purpose, People & Future” abre com o símbolo oficial transparente e a chamada “Built for people who love to build.” História e problema introduzem a missão e a visão. Em seguida vêm os seis valores, as três ilustrações de públicos, os criadores, os caminhos de Building in Public, a direção futura e o convite compacto para a Waitlist da Home.

| Tema | Base utilizada | Decisão editorial |
| --- | --- | --- |
| Origem | PROJECT_OVERVIEW, especificação de produto e PAGE_SPECIFICATIONS | O DevSee surgiu da ideia de um aplicativo para descobrir projetos, compartilhar código e acompanhar o desenvolvimento. O texto novo apresenta essa motivação sem atribuir uma data ou um episódio pessoal ao fundador. |
| Situação do produto | Roadmap central e STAGE_14_REPORT | O marco v0.1 — The Beginning / O começo apresenta seis interfaces navegáveis com dados locais. A página usa versão e status compartilhados e aponta para o detalhe do marco. |
| Problema | Motivação institucional e título da especificação | O exemplo editorial do circuito e das linhas de código mostra como o trabalho até o resultado pode ajudar outra pessoa a aprender. |
| Missão | “Make the building journey worth sharing.” e missão proposta no overview | Oferecer um espaço para compartilhar criações, registrar o progresso e aprender com outras pessoas. |
| Visão | “A world connected by building.” e visão proposta no overview | Imaginar uma comunidade onde um experimento aproxima pessoas com habilidades diferentes, onde quer que vivam. |
| Atribuição | Configuração de identidade, STAGE_10_REPORT e decisões | @oliveiraslr é o fundador. @webnest.br é sua marca de desenvolvimento. Os painéis reutilizam a lâmpada abstrata, a marca WebNest transparente e os links confirmados. |

**Aprovados anteriormente:** a chamada e a descrição inglesas de abertura, os títulos indicados na especificação, os conceitos dos seis valores, os três públicos, seus ativos, os créditos e perfis públicos, a situação do protótipo e as chamadas compartilhadas. **Para aprovação editorial:** o texto de ligação da história, o exemplo usado no problema, as explicações da missão e da visão, dos valores, dos destinos editoriais e do futuro, além das novas traduções. As versões integrais dessas propostas estão no grupo `institution` de `src/i18n/en.ts` e `src/i18n/pt-br.ts`.

| Valor | Descrição proposta para a página |
| --- | --- |
| Curiosidade | Perguntar como algo funciona, testar outro caminho e compartilhar a dúvida. |
| Criatividade | Dar forma explorável a uma ideia, do esboço ao protótipo. |
| Comunidade | Explicar, ouvir outras perspectivas e reconhecer contribuições. |
| Transparência | Registrar decisões, testes e aprendizados. |
| Inclusão | Acolher primeiras tentativas, diferentes trajetórias e habilidades. |
| Aprendizado contínuo | Levar uma lição ao projeto seguinte e deixar um registro para outras pessoas. |

As ilustrações institucionais de desenvolvedores, makers e aprendizes usam os três WebPs do inventário em `src/assets/images/`. O componente Astro gera as dimensões e alternativas responsivas, usa carregamento tardio e mantém a proporção original. Os textos alternativos identificam as ilustrações. A representação do fundador usa somente a lâmpada, o papel e o perfil público. O painel da WebNest conserva o PNG oficial e os links de Instagram e do site já configurados.

## Integração e publicação

As duas rotas usam AboutPage e WebsiteLayout. O registro comum ativa Sobre no Header, no menu mobile e no Footer. As seções About e Meet the Creators da Home passam a oferecer o link institucional previsto na especificação. O fragmento original `/#about` continua disponível. A troca de idioma abre a página equivalente e mantém fragmentos conhecidos com JavaScript.

O Roadmap apresenta a direção planejada, os DevLogs recebem os relatos editoriais e o Changelog apresenta o marco e as alterações verificadas. As cinco pautas e a primeira nota de versão continuam inéditas. O bloco de futuro descreve a intenção de aproximar projetos de software e hardware. O convite final leva a `/#waitlist` ou `/pt-br/#waitlist` e informa que as inscrições continuam fechadas.

Títulos “About — DevSee” e “Sobre — DevSee”, descrições localizadas, idioma do documento e uma H1 em cada página. Canonical e alternates seguem a política do layout e dependem de domínio público elegível. O build estático gerou estas doze rotas:

| Página | Inglês | Português |
| --- | --- | --- |
| Home | `/` | `/pt-br/` |
| Features | `/features` | `/pt-br/features` |
| Roadmap | `/roadmap` | `/pt-br/roadmap` |
| DevLogs | `/devlogs` | `/pt-br/devlogs` |
| Changelog | `/changelog` | `/pt-br/changelog` |
| About | `/about` | `/pt-br/about` |

## Testes e acessibilidade

Passaram `npm run check`, `lint`, `format:check` e `build`. Os quatro scripts de testes (`test:i18n`, `test:editorial-build`, `test:changelog` e `test:about`) totalizaram **39 testes**, incluindo cinco novos. As verificações de build continuam procurando prévias, exemplos sintéticos, rascunhos e notas privadas.

No Edge local, **62 cenários passaram e 98 destinos internos foram conferidos**, incluindo fragmentos. A matriz exercitou inglês e português, em desenvolvimento e em produção local, nas larguras 320, 360, 390, 768, 1024, 1280, 1440 e 1920 px. Incluiu orientação horizontal 844 × 390, desktop 1280 × 500, leitura e menu nativo sem JavaScript, preferência por movimento reduzido e ampliação do texto a 200%. Verificou as proporções das imagens e a ausência de rolagem horizontal, links quebrados e erros inesperados de console ou rede.

Em verificações adicionais, o link de salto recebeu foco visível e transferiu o foco ao conteúdo principal. A troca de idioma preservou `#people`. As três rotas de Building in Public e a âncora final da Waitlist foram abertas. Também foi testada ampliação da viewport a 2×. A razão calculada entre cores de texto e a superfície Deep Slate ficou entre 5,07:1 e 14,95:1 para os tokens verificados. O foco mint atingiu 9,67:1 nessa superfície. São verificações em navegador e viewports emuladas.

## Desempenho local

Doze navegações com contextos novos, nos dois idiomas e em seis larguras. Resource Timing inclui o documento e recursos transferidos. O LCP foi coletado pelo PerformanceObserver. Medidas em localhost, sem limitação de rede.

| Indicador | Abertura da página | Após percorrer as imagens |
| --- | ---: | ---: |
| Requisições | 8 | 12 |
| Transferência total | 895.130–895.454 bytes | 1.349.894–1.380.508 bytes |
| Requisições de imagens | 2 | 6 |
| Transferência de imagens | 754.082 bytes | 1.208.846–1.239.136 bytes |
| CLS máximo observado | 0 | 0 |

O LCP observado na carga inicial ficou entre **104 e 1.076 ms**. A página adicionou **0 bytes de JavaScript próprio**, com 0 bytes de scripts externos e 1.613 bytes inline dos dois scripts globais existentes. As imagens dos públicos e a marca WebNest são carregadas conforme a leitura avança. O filme da Home não é solicitado.

| Regressão no build local, 390 e 1440 px em EN/PT | LCP | CLS máximo | Transferência inicial |
| --- | ---: | ---: | ---: |
| Home | 192–416 ms | 0,006 | 941.754–1.027.391 bytes |
| Features | 164–304 ms | 0,081 | 905.239–956.136 bytes |
| Roadmap | 152–204 ms | 0,014 | 894.637–894.921 bytes |
| DevLogs | 108–284 ms | 0,007 | 890.512–890.606 bytes |
| Changelog | 128–300 ms | 0 | 891.418–891.550 bytes |

## Revisão visual e integridade

- Prévia do build em [português](http://127.0.0.1:4362/pt-br/about) e [inglês](http://127.0.0.1:4362/about). Servidor de desenvolvimento em [PT-BR](http://127.0.0.1:4361/pt-br/about) e [EN](http://127.0.0.1:4361/about).
- Abertura em [desktop](qa/stage-15/about-hero-pt-br-1440.png) e [mobile](qa/stage-15/about-hero-pt-br-390.png). Páginas completas em [português](qa/stage-15/about-full-pt-br.png) e [inglês](qa/stage-15/about-full-en.png).
- [História](qa/stage-15/about-story-desktop.png), [missão e visão](qa/stage-15/about-mission-vision-desktop.png), [valores](qa/stage-15/about-values-desktop.png), [públicos](qa/stage-15/about-audiences-desktop.png), [criadores](qa/stage-15/about-creators-desktop.png), [Building in Public](qa/stage-15/about-building-in-public-desktop.png) e [CTA](qa/stage-15/about-future-cta-desktop.png). As capturas mobile equivalentes estão na [pasta da etapa](qa/stage-15/).
- Gravações de [desktop](qa/stage-15/desktop.webm) e [mobile](qa/stage-15/mobile.webm), com rolagem, troca de idioma, abertura do Roadmap e navegação para a Waitlist.

Os 46 SHA-256 registrados no manifesto conferem. O trabalho está local no repositório independente do site. O briefing fica em `prompts/15-about.md`, ignorado pelo Git. O aplicativo, o projeto de motion e o repositório pai foram preservados. Não houve staging, commit, push, configuração de backend ou deploy.

Permanecem a aprovação visual e editorial, Safari, dispositivos físicos iOS/Android, leitores de tela reais e acessibilidade audiovisual do Brand Film. A revisão global de conteúdo e SEO segue prevista para a etapa 18. Os logos transparentes grandes, suas alternativas responsivas, imagens do produto e desempenho entre páginas permanecem na etapa 19.
