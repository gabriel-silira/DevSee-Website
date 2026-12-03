# Etapa 09 — Diário de desenvolvimento e prévia do roadmap

**03/12/2026 · Tecnicamente concluída · 9/20.** Aguardando aprovação visual e editorial. A etapa 10 depende de nova autorização.

## Revisão local

| Ambiente | Diário | Roadmap |
|---|---|---|
| Desenvolvimento | [EN](http://127.0.0.1:4341/#building-in-public) · [PT-BR](http://127.0.0.1:4341/pt-br/#building-in-public) | [EN](http://127.0.0.1:4341/#roadmap-preview) · [PT-BR](http://127.0.0.1:4341/pt-br/#roadmap-preview) |
| Build local | [EN](http://127.0.0.1:4342/#building-in-public) · [PT-BR](http://127.0.0.1:4342/pt-br/#building-in-public) | [EN](http://127.0.0.1:4342/#roadmap-preview) · [PT-BR](http://127.0.0.1:4342/pt-br/#roadmap-preview) |

[Gravação da transição](qa/stage-09/transition-1440.mp4) · [Saída do Showcase](qa/stage-09/showcase-transition.png) · [Home completa](qa/stage-09/home-current-full.png) · [Tablet](qa/stage-09/roadmap-preview-tablet-768.png)

| Seção | Desktop | Celular |
|---|---|---|
| building-in-public | [en](qa/stage-09/building-in-public-en-1440.png) · [pt-br](qa/stage-09/building-in-public-pt-br-1440.png) | [en](qa/stage-09/building-in-public-en-390.png) · [pt-br](qa/stage-09/building-in-public-pt-br-390.png) |
| roadmap-preview | [en](qa/stage-09/roadmap-preview-en-1440.png) · [pt-br](qa/stage-09/roadmap-preview-pt-br-1440.png) | [en](qa/stage-09/roadmap-preview-en-390.png) · [pt-br](qa/stage-09/roadmap-preview-pt-br-390.png) |

Capturas reais do Edge em dimensões emuladas. Nas capturas isoladas, o cabeçalho fixo foi ocultado para não cobrir conteúdo. A gravação preserva o cabeçalho.

## Diário

A Home aprovada exige artigos publicados. Nenhuma pauta tem publicação ou rascunho registrado. O diário abre logo após o limite do telefone fixo. No desktop, texto e ilustração de livro aberto ficam lado a lado. No celular a leitura segue em coluna. O SVG provisório é decorativo e o aviso de ausência de publicações é textual. Nenhuma capa foi aprovada. Não foram adaptadas imagens do app, do filme ou da marca.

Em src/data/editorial-previews.ts, planned e draft não chegam à apresentação. Para published, a data e o slug da tradução são necessários. A etapa 13 deverá fornecer os destinos efetivamente gerados pelo MDX. O componente DevLogPreview prevê uma chamada principal maior e chamadas secundárias separadas por linhas, com imagem opcional, categoria, título, resumo, data e minutos verificados. #001 tem prioridade. A hierarquia foi testada com dados de teste em memória. A composição com artigos reais ainda depende de publicação.

| Pauta planejada | EN | Proposta PT-BR |
|---|---|---|
| #001 | The beginning of DevSee — The idea behind DevSee and who we’re building it for. | O início da DevSee — A ideia por trás da DevSee e para quem estamos criando o app. |
| #002 | Designing the DevSee identity — How the symbol and palette shape the visual identity. | A identidade visual da DevSee — Como o símbolo e as cores definem a identidade visual. |
| #003 | Building our first prototype — From interface concepts to a navigable prototype. | Nosso primeiro protótipo — Das ideias de interface a um protótipo navegável. |
| #004 | Creating our first brand film — The creative process behind the film. | Nosso primeiro filme de marca — O processo criativo por trás do filme. |
| #005 | Building the DevSee website — From planning to implementing the website. | A construção do site da DevSee — Do planejamento à implementação do site. |

## Marcos do aplicativo

A lista em src/data/roadmap.ts determina a ordem e a visibilidade. O primeiro item fornece a versão a product.ts, usada também pelo Hero, Footer, Features e Showcase. Só os quatro primeiros aparecem. O protótipo usa dados locais. Identidade é a próxima etapa planejada. Não há datas, percentuais, promessa de lançamento ou serviço de autenticação ativo. Segurança, privacidade e acessibilidade se aplicam ao ciclo inteiro.

| Versão | EN | PT-BR | Estado | Escopo e detalhes |
|---|---|---|---|---|
| v0.1 | The Beginning | O começo | Concluído | Protótipo de interface com dados locais de demonstração. Sistema de design, telas e navegação. |
| v0.2 | Identity | Identidade | Próximo | Login e perfis de desenvolvedores. Criação de conta e primeiros passos com Supabase. |
| v0.3 | Share | Compartilhar | Planejado | Publicações e compartilhamento de código. Feed, trechos de código e anexos de mídia. |
| v0.4 | Build | Construir | Planejado | Projetos e DevLogs. Páginas de projeto e marcos para acompanhar cada etapa. |
| v0.5 | Connect | Conectar | Planejado | Conexões sociais. Seguir pessoas, curtir, comentar, receber notificações e salvar publicações. |
| v0.6 | Discover | Descobrir | Planejado | Busca e descoberta. Busca avançada, filtros e recomendações. |
| v0.7 | Trust | Confiança | Planejado | Moderação e segurança. Denúncias, privacidade e revisão de segurança. |
| v0.8 | Refine | Aprimorar | Planejado | Melhorias na experiência e no desempenho. Acessibilidade, usabilidade e correções. |
| v0.9 | Early Access | Acesso antecipado | Planejado | Beta fechado. Opiniões dos participantes e melhorias de estabilidade. |
| v1.0 | The Launch | Lançamento | Planejado | Primeira versão pública estável. Suporte à versão pública. |

A lista vira horizontal com 64rem disponíveis e vertical abaixo disso. Títulos, resumos e estados ficam sempre visíveis. Os detalhes nativos têm nome por versão e alinham-se por linha no desktop. A consulta de contêiner permite mudar para coluna ao ampliar a fonte. A linha não anima progresso.

## Revisão editorial e ações

A especificação fornece os textos ingleses de abertura. As traduções, resumos, detalhes e o estado vazio aguardam aprovação. Os dicionários en.ts e pt-br.ts contêm o texto integral nos grupos journal e roadmap.

- “The story behind the build.” / “A história por trás do desenvolvimento.” — “Compartilhamos as ideias, decisões, desafios e marcos da DevSee. Acompanhe nossa jornada do primeiro protótipo ao lançamento público.”
- “What’s next for DevSee?” / “O que vem a seguir para a DevSee?” — “Do primeiro protótipo à comunidade que queremos construir. Veja onde estamos e quais são os próximos passos.”
- Assistir ao filme funciona. A lista aguarda a etapa 10, todos os recursos a 11, Ver o roadmap e Explore o roadmap a 12 e Explore nossos DevLogs a 13. O Hero preserva seu destino futuro. Os controles indisponíveis não têm URL nem entram no Tab.

## Verificação

Passaram npm run check (65 arquivos, zero erros, avisos ou sugestões), npm run lint, npm run format:check, npm run build (duas páginas estáticas) e npm run test:i18n (12 anteriores e 5 novos). Os testes adicionais cobrem filtros de publicação, traduções, destaque, destinos, dados do app, ordem das seções e CTAs.

Edge em localhost, desenvolvimento e build, EN e PT-BR, 320, 360, 390, 768, 1024, 1280, 1440 e 1920 px. As 32 combinações passaram com texto normal e ampliado a 200%, sem rolagem horizontal. Conferidos foco e teclado, ordem, indicadores com rótulos e formas, âncoras sob o Header, seis seleções do Showcase, saída do sticky, Hero, About, Features e Footer. Reprodução do filme testada em 320 e 1440. Links internos verificados em 1440. Sem erros inesperados de console ou rede. Os cinco previews internos retornaram 200 em desenvolvimento e 404 no build.

Sem JS e com movimento reduzido, os dois idiomas nos dois ambientes permitiram ler e abrir os detalhes em 320 e 1440. Movimento reduzido também conferido com JS no build. Contraste calculado nas cores sólidas dos tokens, no mínimo 5,07:1 para texto dos selos e 5,95:1 para os marcadores sobre navy. Ícones e ilustração ficam fora da leitura assistiva. Não houve teste em leitor de tela, Safari, iOS ou Android físico nem auditoria WCAG integral. A descrição de mídia e a acessibilidade do áudio do filme permanecem pendentes.

## Desempenho

| Indicador | Etapa 08 | Etapa 09 |
|---|---|---|
| LCP local | 800–972 ms | 824–1.212 ms |
| CLS máximo | 0,0175 | 0,0167 |
| JS inline do Showcase | 2.730 bytes | 2.730 bytes |
| Seis telas do telefone | 179.876–241.964 bytes | 179.876–241.964 bytes |

As duas seções somam **0 bytes de JS adicional e 0 requisições externas de imagem (0 bytes)**. SVG e estilos entram no documento e no CSS. Hero com alta prioridade, zero vídeos solicitados antes do play. Em 390 e 1440 px, o feed inicial transferiu respectivamente 21.500 e 32.236 bytes. Em 320 px apareceram duas larguras distintas do feed (53.736 bytes no total) nas seções anteriores. O total da tabela considera apenas as seis URLs usadas pelo telefone.

Uma navegação por idioma e largura no build, DPR 1, PerformanceObserver e Resource Timing. O pico em EN 1440 ficou 240 ms acima do máximo da etapa 08. Em três repetições isoladas nessa largura, EN registrou 940, 972 e 968 ms e PT-BR 944, 940 e 968 ms. A variação não permite atribuir o pico às seções.

## Integridade

46 de 46 hashes SHA-256 conferidos. Manifesto e mídia preservados. Repositório independente em main, alterações locais sem stage. O pai continua vendo a pasta do site como não rastreada. Briefing guardado na pasta local prompts ignorada pelo Git. Sem commit, push, publicação, infraestrutura ou etapa 10.
