# Etapa 12 — Roadmap e The Path Forward

**03/12/2026 · Tecnicamente concluída · Site 12/20 · Home 11/11.** Home, Features e Roadmap têm versões EN e PT-BR. A composição, o movimento e os novos textos aguardam aprovação. A etapa 13 depende de autorização.

## Revisão visual

| Ambiente | Inglês | Português |
|---|---|---|
| Desenvolvimento | [Roadmap](http://127.0.0.1:4341/roadmap) | [Roadmap](http://127.0.0.1:4341/pt-br/roadmap) |
| Build local | [Roadmap](http://127.0.0.1:4342/roadmap) | [Explorador em v0.4](http://127.0.0.1:4342/pt-br/roadmap#v0.4) |

As gravações reais mostram o CTA do Hero da Home, a abertura completa, o replay, a rolagem até o explorador e a seleção manual. [Desktop](qa/stage-12/desktop.mp4) · [Celular](qa/stage-12/mobile.mp4).

- [Hero EN desktop](qa/stage-12/roadmap-hero-en-1440.png) · [Hero PT-BR desktop](qa/stage-12/roadmap-hero-pt-br-1440.png) · [Hero EN celular](qa/stage-12/roadmap-hero-en-390.png) · [Hero PT-BR celular](qa/stage-12/roadmap-hero-pt-br-390.png).
- [Início](qa/stage-12/path-forward-initial.png) · [Durante a passagem](qa/stage-12/path-forward-midpoint.png) · [Fim](qa/stage-12/path-forward-complete.png).
- [Visão geral](qa/stage-12/roadmap-overview.png) · [Cronologia desktop](qa/stage-12/roadmap-timeline-desktop.png) · [Cronologia móvel](qa/stage-12/roadmap-timeline-mobile.png).
- [v0.1](qa/stage-12/version-explorer-v0-1.png) · [v0.2](qa/stage-12/version-explorer-v0-2.png) · [v0.4](qa/stage-12/version-explorer-v0-4.png) · [v1.0](qa/stage-12/version-explorer-v1-0.png).
- [Movimento reduzido](qa/stage-12/roadmap-reduced-motion.png) · [Sem JavaScript](qa/stage-12/roadmap-no-javascript.png) · [Página completa EN](qa/stage-12/roadmap-full-en.png) · [Página completa PT-BR](qa/stage-12/roadmap-full-pt-br.png).

## Ajustes após revisão visual

O explorador ganhou espaçamento entre o título, as versões e o painel de detalhes. O botão de replay foi removido e a linha mantém o gradiente preenchido após a animação, também visível ao entrar por um link de versão ou usar movimento reduzido. As gravações e medições abaixo registram a entrega anterior a esses ajustes.

## Abertura

A trajetória usa HTML e CSS com um gradiente e recorte animado. Cada ponto mostra a versão e o nome do marco. A geometria acompanha a largura disponível, horizontal acima de 40rem e vertical até esse limite. O Hero e os controles ficam disponíveis desde a primeira pintura. As cores, formas e rótulos dos estados persistem enquanto o traço se move.

O navegador confirmou uma animação de **3.000 ms**. Entre 0 e 300 ms, a linha base aparece estática. O primeiro ponto recebe um pulso em 300 ms, o segundo em 600 ms e os intermediários a partir de 1.000 ms, com intervalos de 200 ms. O último recebe o pulso em 2.400 ms. O traço desaparece entre 2.700 e 3.000 ms. O replay reinicia a mesma sequência. Oito acionamentos rápidos resultaram em uma única animação do traço. A seleção de versão durante a abertura, a troca de orientação e o replay conservaram o estado escolhido. Ao fim do ciclo, o navegador registrou zero animações em execução.

A entrada por fragmento dispensa o início automático. Com movimento reduzido ou JavaScript desligado, a figura estática mantém os dez nomes, versões, marcadores e legenda. O controle de replay fica fora da navegação nesses modos.

## Conteúdo do aplicativo

| Versão | Marco | Estado |
|---|---|---|
| v0.1 | The Beginning · protótipo de interface | Concluído |
| v0.2 | Identity · autenticação e perfis | Próximo |
| v0.3 | Share · posts e código | Planejado |
| v0.4 | Build · projetos e DevLogs | Planejado |
| v0.5 | Connect · conexões sociais | Planejado |
| v0.6 | Discover · busca e descoberta | Planejado |
| v0.7 | Trust · moderação e segurança | Planejado |
| v0.8 | Refine · experiência e desempenho | Planejado |
| v0.9 | Early Access · beta fechado | Planejado |
| v1.0 | The Launch · primeira versão pública | Planejado |

A visão geral destaca o protótipo com dados locais, a próxima etapa e o objetivo de longo prazo. A linha do tempo detalha os dez marcos em ordem cronológica. O modelo central em src/data/roadmap.ts continua abastecendo esta página, a prévia da Home e os marcos de Features. As associações com experiências vêm da configuração de Features. Segurança e privacidade fazem parte de todo o ciclo. O texto de beta informa que há dependência de convite. O lançamento público continua um objetivo sem data.

## Explorador, rotas e traduções

Os dez controles são links de fragmento. Tab e Enter selecionam uma versão, com sublinhado e aria-current. A escolha inicial é v0.1. Ao ativar um controle, o foco permanece nele. O histórico e o endereço acompanham a seleção, incluindo Voltar e Avançar. Os links da cronologia levam ao painel diretamente. Endereços válidos como #v0.4 abrem a versão correspondente. Sem JavaScript, os dez artigos estão disponíveis em sequência por âncoras nativas.

Header, menu móvel, Footer, CTA do Hero, prévia da Home e link de Features usam o registro localizado. O seletor preserva a versão com JavaScript ativo e oferece a página equivalente sem scripting. O CTA final leva à lista de espera da Home, com inscrições fechadas. A biblioteca editorial continua pendente.

O título do documento é “Roadmap — DevSee” nos dois idiomas. O H1 inglês é “The future is being built.”. A abertura em inglês segue a especificação aprovada. A redação PT-BR, as mensagens sobre evolução do escopo, privacidade, beta e lançamento e os rótulos do explorador seguem para revisão. A emissão de canonical e hreflang absolutos aguarda definição do domínio público.

## Medições e validação

O build local mediu **LCP de 132–376 ms** e **CLS máximo de 0,0464** em 16 navegações novas. Cada visita registrou oito requisições e 894.637–894.896 bytes transferidos, incluindo o documento. O CSS transferiu 10.157 bytes. A folha específica da página tem 6.291 bytes descomprimidos. A trajetória acrescenta zero bytes de SVG e zero downloads de mídia. A página usa as marcas e fontes do layout compartilhado. Os controladores específicos somam 1.707 bytes minificados inline (339 de reprodução e 1.368 do explorador). Isolados em gzip medem 223 e 613 bytes. A página completa contém 3.320 bytes de JavaScript inline.

A matriz cobriu EN e PT-BR em desenvolvimento e build a 320, 360, 390, 768, 1024, 1280, 1440 e 1920 px. As 32 combinações passaram, incluindo dez seleções pelo teclado, histórico e ampliação de fonte a 200%. Oito combinações adicionais cobriram altura curta, paisagem móvel, movimento reduzido e JavaScript desativado. Foram verificados 22 destinos internos por idioma. Sem erros inesperados de console ou rede na matriz. A revisão móvel identificou que a troca de fonte deslocava a figura. Reservar espaço estável para a abertura reduziu o CLS a menos de 0,001 nas repetições isoladas em EN 390 e PT-BR 360.

A regressão representativa cobre Home e Features nos dois idiomas em 390 e 1440 px. Conferidos navegação, capturas de Features e campos da lista desativados. As medições por navegação estão disponíveis em [Roadmap](qa/stage-12/metrics.json) e [Home e Features](qa/stage-12/regression.json).

Astro check, lint, format:check, build e os 24 testes passaram. O build inclui seis páginas localizadas. Os 46 hashes SHA-256 do inventário coincidem com os arquivos. O briefing da etapa está em prompts, ignorado pelo Git. A main contém alterações locais da etapa anterior e desta etapa, sem stage, commit, push ou deploy.

## Limites

As capturas e medições representam Edge em localhost com viewports emulados. A aprovação visual, a revisão das traduções, os testes em Safari, iOS e Android físicos e com leitores de tela reais continuam pendentes. A descrição audiovisual do filme e a otimização dos PNGs transparentes prevista na etapa 19 permanecem no planejamento.
