# Motion system

CSS/SVG primeiro; Motion em islands quando necessário. Durações propostas: micro 120–180ms, hover 180–250ms, transições 250–400ms, reveal 400–700ms, cinematic 1–3s. Ease-out na entrada; transform/opacity preferidos. Sem flash intenso, scroll trap, autoplay de áudio ou bloqueio de navegação. `prefers-reduced-motion` sempre com conteúdo estático completo. Pausar offscreen; preservar layout, foco e legibilidade.

| Área | Comportamento |
|---|---|
| Header | Glass discreto; sticky, menu mobile acessível |
| Home Hero | Smartphone real Home Feed, profundidade e cards flutuantes discretos; mobile simplificado |
| Brand Film | Modal e seção com player compartilhado, poster real; landscape desktop, portrait mobile conforme aspect ratio; carregar fonte só sob demanda; controles, play/pause/volume, sem autoplay áudio |
| Core Features | Microanimações ao entrar no viewport; Projects e DevLogs em destaque |
| App Showcase | Sticky phone + troca natural por scroll, sem bloquear rolagem; tabs no mobile; reduced motion estático |
| Waitlist | Ambient glow e linhas discretas; sem bloquear formulário |
| Roadmap | The Path Forward (abaixo) |
| 404 | Searching for Signal (abaixo) |
| About | Formação suave do símbolo somente se asset permitir, reveals discretos; não repetir Roadmap |
| DevLogs, artigos, Changelog, legal | Movimento mínimo; leitura prioritária |

## The Path Forward (aprovada)
Hero Roadmap. Linha luminosa parte da v0.1 e percorre todos os pontos v0.2…v0.9, termina v1.0. Gradiente mint/purple/blue. 0–0.3s revelar hero; 0.3–0.6s v0.1; 0.6–1s v0.2; 1–2.4s demais pontos; 2.4–2.7s v1.0; 2.7–3s estabilizar. Traço em CSS com pulso discreto. Desktop horizontal e mobile vertical. Uma execução na abertura, com o gradiente preenchido ao final. Status finais reais: v0.1 completed, v0.2 up next, demais planned e v1.0 target; iluminar não significa concluir. Sem bloqueio.

## Searching for Signal (aprovada)
404 com olho oficial substituindo zero em 4–olho–4. 0–0.3s símbolo, 0.3–1.3s scan luminosa, 1.3–1.7s revelar dígitos, 1.7–2.2s texto; estabilizar. CTA e identificação 404 disponíveis imediatamente (revelação decorativa não deve ocultar mensagem acessível). Sem loop, áudio ou glitch intenso; reduced motion estático; não alterar símbolo oficial.

## Tokens de fundação implementados

`src/styles/motion.css` define `--motion-fast` (120 ms), `--motion-standard` (180 ms), `--motion-hover` (240 ms), `--motion-slow` (320 ms), `--motion-entrance` (500 ms) e `--motion-stagger` (60 ms). Os primeiros cinco têm classes `duration-*` correspondentes. `--ease-standard`, `--ease-entrance` e `--ease-exit` são acessíveis também por `ease-*`. A duração e curva padrão das transições Tailwind consultam os tokens. Por exemplo, `transition-transform duration-slow ease-entrance` anima uma mudança de posição.

As durações de interação, entrada e stagger passam a 0 ms em movimento reduzido. A amostra de seleção passa diretamente ao estado final, com o estado nativo do controle presente. Sequências futuras que usem keyframes, temporizadores ou rolagem têm de tratar a preferência no próprio mecanismo. A implementação da etapa 02 cobre apenas as primitivas e uma amostra local.

## Entrada do Hero da Home

O ambiente aparece no instante inicial. A chamada de status, o H1, a descrição, as ações e o smartphone começam aos 60, 120, 180, 240 e 300 ms. Cada entrada dura 500 ms com `--ease-entrance`. O ambiente usa opacidade. Os demais elementos combinam opacidade e deslocamento de 12 px até a posição final. A composição se estabiliza em 800 ms. A animação CSS ocorre ao carregar a página e a rolagem comum preserva a posição final. Com `prefers-reduced-motion: reduce`, a composição já aparece completa. Nenhum script ou temporizador controla a visibilidade.

## Etapa 06 — Brand Film

A navegação para #brand-film usa a âncora nativa e o recuo global do Header. O pôster e o controle são estáticos, inclusive com movimento reduzido. Som e movimento do filme começam por ação explícita.

## Etapa 07 — About e Core Features

Os retratos e o texto permanecem estáticos. Em browsers que suportam animações CSS vinculadas à entrada no viewport, os ícones decorativos do Bento passam de 65% a 100% de opacidade e percorrem a distância de `--space-1`. Com movimento reduzido ou sem suporte, os ícones já aparecem na posição final. Nenhuma informação depende de hover ou de JavaScript.

## Etapa 08 — App Showcase

O App Showcase usa rolagem nativa. Um IntersectionObserver observa uma faixa de 2 px a 42% da altura útil abaixo do Header. Ao cruzar o topo de um capítulo nessa faixa, o controlador decodifica a imagem solicitada e mantém a anterior visível até a nova estar pronta. A anterior então desaparece em 240 ms (`--motion-hover`). A geração da solicitação descarta respostas atrasadas. A moldura permanece estável. Movimento reduzido faz a troca imediata após a decodificação. O movimento da página não altera foco nem dispara anúncios ao vivo.

## Etapa 09 · Transição da Home

O telefone termina dentro do Showcase. O diário e a sequência de marcos usam o fluxo normal, sem observadores, animação de progresso ou temporizadores. A linha e os marcadores são estáticos. Os detalhes abrem com controles nativos, inclusive com movimento reduzido. The Path Forward permanece reservado à página da etapa 12.

## Etapa 10 · Home bilíngue

As luzes e os círculos da seção de criadores são estáticos. Os CTAs usam âncoras nativas e o espaço de rolagem reservado ao Header. Quando o JavaScript está desligado, o menu móvel aberto acompanha a página para permitir a leitura do destino. O formulário público permanece em repouso.

## Etapa 11 — Features

A navegação usa âncoras nativas e o comportamento de rolagem suave compartilhado, com navegação imediata para movimento reduzido. Em janelas de ao menos 60rem por 36rem, a barra secundária permanece sob o Header. O script mede sua altura e atualiza a indicação de seção durante a rolagem. Em telas pequenas, baixas ou com JavaScript desativado, a lista ocupa o fluxo normal.

## Etapa 12 — Roadmap

The Path Forward dura 3.000 ms. A estrutura e o texto aparecem imediatamente. O traço parte de v0.1, alcança v1.0 a 2.400 ms e conserva o gradiente preenchido. Um pulso de 300 ms identifica cada passagem. Apenas a camada decorativa muda. Em fragmentos diretos, o foco inicial é a versão solicitada. Com movimento reduzido ou scripting indisponível a trajetória exibe o gradiente estático. A consulta de contêiner muda o eixo até 40rem. [Evidências](STAGE_12_REPORT.md).

## Etapa 13 — DevLogs e artigos

No artigo, a barra editorial indica o avanço entre o início e o fim do corpo. O navegador atualiza a escala em resposta à rolagem e ao redimensionamento. O sumário usa âncoras nativas e a preferência de movimento reduzido do layout compartilhado.

## Etapa 16 — Documentação legal e 404

Searching for Signal usa uma única sequência visual de 2,2 s em CSS. Texto e links estão disponíveis imediatamente. Movimento reduzido apresenta a composição final. A sequência não se repete e nenhuma fase é anunciada por regiões vivas.
