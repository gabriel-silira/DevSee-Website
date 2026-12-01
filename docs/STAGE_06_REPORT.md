# Etapa 06 — Filme responsivo

**Tecnicamente concluída em 01/12/2026. Progresso 6/20.** A composição e a tradução aguardam revisão visual. Etapa 07 aguardando autorização.

[Home em português](http://127.0.0.1:4341/pt-br/#brand-film) · [Home em inglês](http://127.0.0.1:4341/#brand-film) · [Preview do build](http://127.0.0.1:4342/pt-br/#brand-film)

## Experiência

Entre o Hero e o rodapé, o título, a breve descrição e o player identificam o filme **DevSee — The Beginning**. O controle de reprodução fica no canto inferior do pôster. A primeira linha parcialmente revelada nos dois pôsteres já faz parte da arte oficial. O CTA do Hero leva a `#brand-film` na Home do idioma atual. Filme e áudio começam apenas no segundo acionamento, sobre o pôster. Lista de espera e roadmap continuam indisponíveis.

A seção usa Midnight Navy, contorno, sombra e cantos arredondados. Até 48rem em retrato, a imagem ocupa até 23rem de largura na proporção 9:16. Nas demais janelas, ela ocupa até 64rem em 16:9. Antes do play, o pôster e a ação acompanham a orientação. A reprodução fixa a edição, inclusive em pausa e tela cheia. Depois do fim, o botão de play retorna e permite rever o filme na edição apropriada à janela atual.

## Mídia verificada no site

| Arquivo | Resolução | Duração e cadência | Vídeo e áudio | Bytes |
| --- | --- | --- | --- | ---: |
| devsee-brand-film-landscape.mp4 | 1280 × 720 | 24,066667 s · 30 fps | H.264 e AAC | 1.874.270 |
| devsee-brand-film-landscape.webm | 1920 × 1080 | 24,008 s · 60 fps | VP9 e Opus | 7.197.182 |
| devsee-brand-film-portrait.mp4 | 720 × 1280 | 24,066667 s · 30 fps | H.264 e AAC | 2.190.489 |
| devsee-brand-film-landscape.webp | 1280 × 720 | Pôster horizontal | WebP | 17.138 |
| devsee-brand-film-portrait.webp | 720 × 1280 | Pôster vertical | WebP | 17.054 |

FFprobe verificou as faixas e os contêineres. Sharp leu as dimensões dos pôsteres. A edição horizontal em MP4 demanda menos bytes e funcionou no Edge. A seleção usa capacidade declarada de codec para oferecer o WebM quando necessário. O fallback sem JavaScript abre o MP4 da orientação atual no player do navegador.

## Validação e acessibilidade

- Astro Check examinou 50 arquivos com zero diagnósticos. Lint, Prettier, build estático e nove testes de internacionalização e navegação passaram.
- Edge headless em Windows, dois idiomas, desenvolvimento e preview do build. Foram 32 combinações nas larguras emuladas de 320, 360, 390, 768, 1024, 1280, 1440 e 1920 px. Âncora, recuo do Header, pôster, proporção, reprodução e ausência de rolagem horizontal verificados. Zero erros inesperados de rede ou console.
- Verificados início por Enter, pausa pelo teclado, retomada, busca temporal, volume, mute, replay após o fim, mudança de orientação emulada e entrada e saída de tela cheia. Os controles são os do navegador. A seção também passou na verificação sem JavaScript, movimento reduzido e fonte a 200%. Uma falha de rede induzida exibiu erro localizado e permitiu nova tentativa.
- O material de produção identifica trilha instrumental e efeitos, sem diálogo. Os quadros inspecionados incluem a pergunta de abertura em inglês, a formação da marca, telas de projetos e o convite final para acompanhar o perfil. Esse conteúdo visual pede descrição equivalente. Permanecem pendentes a descrição textual completa e revisada em EN/PT-BR, a avaliação de audiodescrição e as legendas para sinais sonoros significativos. A validação técnica do player não certifica acessibilidade integral do filme.
- A cobertura se restringe ao Edge desktop com viewports emulados. Safari, iOS, Android físico, leitura auditiva assistida e avaliação subjetiva da mixagem ficam pendentes.

## Carregamento e desempenho

Em cada uma das 32 navegações o navegador solicitou um pôster e zero vídeos antes da reprodução. O primeiro play requisitou um único MP4 da edição escolhida. O HTML não atribui src ao vídeo até o acionamento e usa preload none. O script do player ocupa 1.145 bytes minificados no HTML do build. O Hero continua com sua imagem prioritária e fontes locais.

Em 16 navegações no preview estático, com densidade 1× em localhost, o LCP ficou entre **768 e 920 ms**, contra 760–920 ms na etapa 05. O CLS máximo passou de **0,0158 para 0,0175**. Na repetição em português a 768 px, o PerformanceObserver apontou elementos do Hero e do cabeçalho entre os deslocamentos. Essa amostra não isola a causa da diferença entre etapas. São medidas locais, sem tráfego real ou pontuação Lighthouse.

## Evidências e integridade

[Desktop EN](qa/stage-06/brand-film-en-1440.png) · [Desktop PT-BR](qa/stage-06/brand-film-pt-br-1440.png) · [Mobile EN](qa/stage-06/brand-film-en-390.png) · [Mobile PT-BR](qa/stage-06/brand-film-pt-br-390.png)

[Reprodução horizontal](qa/stage-06/brand-film-landscape-playing.png) · [Reprodução vertical](qa/stage-06/brand-film-portrait-playing.png) · [Âncora do Hero](qa/stage-06/hero-film-anchor.png) · [Home completa](qa/stage-06/home-current-full.png)

[Demonstração desktop](qa/stage-06/demo-1440.mp4) · [Demonstração mobile](qa/stage-06/demo-390.mp4). Gravações visuais do navegador.

Os 46 arquivos registrados coincidem com o manifesto SHA-256. A etapa foi implementada na árvore de trabalho local de main, sem staging, commit, push ou deploy. O briefing solicitado está na pasta local prompts, ignorada pelo Git.
