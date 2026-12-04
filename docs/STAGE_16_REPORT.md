# Etapa 16 — Documentação legal e erro 404

**Etapa tecnicamente concluída em 04/12/2026. Progresso do site em 16/20.** A revisão visual e editorial está aberta. A aprovação jurídica dos documentos definitivos aguarda as decisões registradas. A etapa 17 depende de autorização.

## Política de Privacidade e Termos de Uso

As páginas usam o mesmo template com hierarquia semântica, largura de leitura, navegação entre documentos, sumário fixo em desktop e abertura nativa no celular. Os títulos, o texto e o estado são localizados. IDs estáveis conectam o sumário ao conteúdo e permitem trocar de idioma mantendo a seção quando JavaScript está disponível. A página continua navegável em HTML estático.

A Política mostra escopo, Waitlist, recursos e armazenamento, links externos e revisão do documento. O código consultado mantém campos de e-mail e consentimento desativados e não envia, salva ou confirma inscrições. As fontes e o Brand Film são locais. A análise do código público não identificou cookies definidos pela aplicação, preferências persistidas ou analytics. Logs e práticas da futura infraestrutura ainda precisam ser verificados.

Os Termos apresentam o site informativo, o protótipo v0.1, o Roadmap, marcas e licenças consultáveis, destinos externos, a Waitlist fechada e a revisão dos termos. As cláusulas que dependem de identificação, contato, condições do serviço e decisões jurídicas estão nas notas de revisão.

O modelo valida os estados Rascunho, Em revisão, Aprovado e Em vigor. A passagem à vigência exige uma versão, referência de aprovação e data válida. As rotas públicas atuais exibem **Em revisão** e noindex. O navegador de produção recebe apenas os textos factuais. Privacidade e Termos estão disponíveis no Footer, nos documentos e junto aos campos desativados da Waitlist. Identificação do controlador, contato, provedores, dados, bases, comunicações, retenção, exclusão, direitos, idade, transferências, segurança e aprovação permanecem como dependências de revisão. Os textos legais provisórios e as traduções novas aguardam aprovação. [Guia de documentação](LEGAL_DOCUMENTATION_GUIDE.md) · [Inventário e dependências](LEGAL_DEPENDENCIES.md)

## DevSee Lost Signal

O símbolo oficial `public/brand/devsee-simbolo-transparente.png` ocupa o zero em 4–olho–4. A linha de varredura, os dígitos e os estados decorativos “Buscando sinal” e “Sinal perdido” usam CSS. A sequência tem **2.200 ms**, termina sozinha e perde o movimento sob `prefers-reduced-motion`. Título, ação de voltar à Home e links para Roadmap, Features, DevLogs e Sobre estão disponíveis desde o início, inclusive sem JavaScript.

O mecanismo nativo do Astro entrega HTTP 404 em caminhos desconhecidos. As 24 requisições registradas cobrem caminhos de ambos os idiomas, aninhados, slugs de DevLog inválidos, query strings e caracteres codificados. O desenvolvimento entregou a composição localizada de acordo com a URL. O preview estático retornou 404 real com o documento inglês até para caminhos sob `/pt-br/`. A troca de idioma permite abrir o documento português. No preview estático, as visitas diretas aos documentos auxiliares `/404` e `/pt-br/404` retornam 200. Eles recebem noindex, ficam fora da navegação de conteúdo e não representam o tratamento de requests inválidos. Na etapa 20, o host deve servir a composição portuguesa em caminhos desconhecidos sob `/pt-br/`, preservando a URL e HTTP 404. Os documentos de erro não têm canonical ou alternates no cabeçalho. Esta etapa não gera sitemap. [Respostas HTTP verificadas](qa/stage-16/http-validation.json)

## Build, testes e navegador

Passaram `npm run check`, `npm run lint`, `npm run format:check`, `npm run build`, `npm run test:i18n`, `npm run test:about`, `npm run test:changelog`, `npm run test:editorial-build` e `npm run test:legal`. São **43 testes**, quatro novos. A análise Astro cobre 122 arquivos com zero erros, avisos ou sugestões. Os testes de saída excluem rascunhos e fixtures legais, rascunhos e exemplos editoriais, notas privadas do Changelog e prévias.

| Página | EN | PT-BR |
| --- | --- | --- |
| Home | `/` | `/pt-br/` |
| Features | `/features` | `/pt-br/features` |
| Roadmap | `/roadmap` | `/pt-br/roadmap` |
| DevLogs | `/devlogs` | `/pt-br/devlogs` |
| Changelog | `/changelog` | `/pt-br/changelog` |
| Sobre | `/about` | `/pt-br/about` |
| Privacidade | `/privacy` | `/pt-br/privacy` |
| Termos | `/terms` | `/pt-br/terms` |

Além das **16 rotas de conteúdo**, o build gera dois documentos de erro, `dist/404.html` e `dist/pt-br/404/index.html`.

O Edge executou **152 cenários**, verificou **232 destinos internos** e separou os 24 HTTP 404 esperados de erros de console e rede. O roteiro cobriu as oito larguras de 320 a 1920 px, janelas baixas, orientação paisagem, texto a 200%, leitura e recuperação sem JavaScript, movimento reduzido e regressão das páginas anteriores. Foram verificados estado, heading, links, navegação por sumário, ausência de rolagem horizontal e troca de idioma com fragmento. As gravações confirmaram o encerramento da animação, a recuperação com a animação em execução e a navegação pelos dois documentos.

## Desempenho local

Medições no build servido em localhost, a partir de contextos novos no Edge. Resource Timing e PerformanceObserver foram usados para transferências e métricas visuais. Foram medidos os carregamentos iniciais; valores de LCP sem observação foram excluídos do intervalo.

| Página | LCP | CLS máximo | Requisições | Transferência |
| --- | ---: | ---: | ---: | ---: |
| Privacidade | 104–380 ms | 0,052 | 7 | 890.672–890.827 bytes |
| Termos | 112–308 ms | 0,033 | 7 | 890.813–890.957 bytes |
| 404 | 128–316 ms | 0,046 | 7 | 890.265–890.362 bytes |

As páginas novas acrescentam **0 bytes de JavaScript específico**, com 1.613 bytes inline da navegação global e nenhum script externo no cenário medido. O CSS compartilhado transferiu 8.425 bytes. O CSS inline ocupa 3.196 bytes nas legais e 2.972 bytes no 404. Os SVGs inline pertencem à interface compartilhada, totalizando 1.339 bytes nas legais e 1.008 bytes no 404. O símbolo de erro é PNG. Duas requisições únicas de imagem transferiram 754.082 bytes no carregamento inicial, com reuso do mesmo símbolo entre a interface e a cena.

Na regressão local em 390 e 1440 px nos dois idiomas, o LCP foi de 216–508 ms na Home, 128–200 ms em Features, 140–236 ms no Roadmap, 116–248 ms em DevLogs, 184–264 ms no Changelog e 168–264 ms em Sobre. O maior CLS desse grupo foi 0,081 em Features. Uma verificação adicional confirmou os deslocamentos de âncora abaixo do Header, o foco do link de salto, os links legais junto à Waitlist desativada e a recuperação do 404 sem JavaScript, além da ampliação de viewport a 2×.

## Revisão visual

- Preview local dos documentos [Privacidade PT](http://127.0.0.1:4362/pt-br/privacy), [Privacy EN](http://127.0.0.1:4362/privacy), [Termos PT](http://127.0.0.1:4362/pt-br/terms) e [Terms EN](http://127.0.0.1:4362/terms).
- Páginas de erro em [PT](http://127.0.0.1:4362/pt-br/404) e [EN](http://127.0.0.1:4362/404). Os endereços inexistentes usados para testar o fallback constam nas evidências HTTP.
- Prévias internas [Política](http://127.0.0.1:4361/pt-br/legal-preview/privacy), [Termos](http://127.0.0.1:4361/pt-br/legal-preview/terms) e [exemplo de vigência](http://127.0.0.1:4361/pt-br/legal-preview/examples/effective).
- Capturas de [Privacidade desktop](qa/stage-16/privacy-pt-br-1440.png), [Termos mobile](qa/stage-16/terms-pt-br-390.png), [sumário desktop](qa/stage-16/legal-toc-desktop.png), [sumário mobile](qa/stage-16/legal-toc-mobile.png) e [estado em revisão](qa/stage-16/legal-review-status.png).
- 404 em [PT desktop](qa/stage-16/error404-pt-br-1440.png), [PT mobile](qa/stage-16/error404-pt-br-390.png), [EN desktop](qa/stage-16/error404-en-1440.png), [movimento reduzido](qa/stage-16/error404-reduced-motion.png) e [sem JavaScript](qa/stage-16/error404-no-javascript.png). Fases [inicial](qa/stage-16/lost-signal-initial.png), [busca](qa/stage-16/lost-signal-searching.png) e [final](qa/stage-16/lost-signal-final.png).
- Gravações de navegação legal [desktop](qa/stage-16/legal-desktop.webm) e [mobile](qa/stage-16/legal-mobile.webm), e animação com recuperação [desktop](qa/stage-16/lost-signal-desktop.webm) e [mobile](qa/stage-16/lost-signal-mobile.webm).

## Integridade e pendências

Os **46 hashes SHA-256** conferem. As alterações estão no repositório independente do site, com índice Git vazio. O briefing está na pasta local ignorada. O aplicativo, as mídias originais e o projeto de motion foram preservados. Ainda estão pendentes a aprovação visual, a revisão jurídica e editorial, a acessibilidade audiovisual do filme, testes em Safari e aparelhos físicos, leitores de tela reais, otimização de ativos e validação do fallback no host final.
