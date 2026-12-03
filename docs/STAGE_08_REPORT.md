# Etapa 08 — App Showcase

**03/12/2026 · Tecnicamente concluída · progresso 8/20.** A composição, os textos e as traduções seguem para aprovação.

[Desenvolvimento PT-BR](http://127.0.0.1:4341/pt-br/#app-showcase) · [Desenvolvimento EN](http://127.0.0.1:4341/#app-showcase) · [Build estático PT-BR](http://127.0.0.1:4342/pt-br/#app-showcase)

## Experiência

A nova seção fica depois do Bento e antes do Footer. O visitante lê seis capítulos em ordem, com uma única moldura de telefone, ícones decorativos e indicador de posição. No desktop, o telefone acompanha a leitura e sai de cena no limite do Showcase. Cada capítulo ocupa pelo menos 46% da altura da janela. A navegação numérica permite ir diretamente a qualquer capítulo por teclado, mouse ou toque.

O controlador usa a altura medida do Header. A apresentação desktop exige largura útil de 48rem no componente e altura livre de 32rem. Uma faixa de observação a 42% da altura livre determina o capítulo ativo. A rolagem é nativa nos dois sentidos. A seleção por botão posiciona o capítulo na mesma faixa e mantém o foco no controle. A atualização automática preserva o foco existente.

Em janelas estreitas ou baixas aparecem o capítulo selecionado, o telefone no fluxo da página, a posição e seis botões com nomes localizados. A grade sobrepõe as caixas de texto para reservar a altura do maior capítulo. Fontes ampliadas podem ocupar várias linhas. Os outros cinco textos permanecem disponíveis às tecnologias assistivas. No retorno ao modo desktop, o componente considera a seleção atual.

A moldura é SmartphoneMockup. DeviceScreen centraliza as opções de imagem compartilhadas com o Hero. A imagem nova é decodificada antes de substituir a anterior. O crossfade dura 240 ms; a cópia que desaparece tem aria-hidden. Com movimento reduzido ocorre troca imediata após a decodificação. Um identificador da solicitação impede que uma imagem antiga termine de carregar e sobrescreva a escolha mais recente.

## Revisão editorial

O original inglês usa “A CLOSER LOOK”, “Take a look inside.” e “Explore our first UI prototype and get a glimpse of what we’re building.”. As propostas em português são “UM OLHAR MAIS DE PERTO”, “Conheça a DevSee por dentro.” e “Explore nosso primeiro protótipo de interface e descubra um pouco do que estamos construindo.”. A identificação combina a versão centralizada com “UI Prototype” ou “Protótipo de interface”. As descrições, alternativas de imagem e os rótulos de navegação de ambos os idiomas estão nos dicionários.

| Tela | Descrição EN | Descrição PT-BR |
| --- | --- | --- |
| 1 · Home Feed / Feed inicial | Discover what other builders are creating, from first experiments to ambitious projects. | Descubra o que outras pessoas estão criando, dos primeiros experimentos aos projetos mais ambiciosos. |
| 2 · Explore / Explorar | Find projects, technologies, and ideas that inspire your next creation. | Encontre projetos, tecnologias e ideias que inspirem sua próxima criação. |
| 3 · Code Sharing / Compartilhamento de código | Share code, explain your approach, and discover different ways to solve problems. | Compartilhe código, explique suas escolhas e descubra outras formas de resolver um problema. |
| 4 · Projects / Projetos | Follow ideas as they evolve from early prototypes into meaningful projects. | Acompanhe uma ideia dos primeiros protótipos até ganhar forma como projeto. |
| 5 · DevLogs / DevLogs | Document your progress, share milestones, and make every step of the journey visible. | Registre o que mudou, compartilhe marcos e mostre cada etapa do desenvolvimento. |
| 6 · Profile / Perfil | Bring your projects, interests, contributions, and building journey together. | Reúna seus projetos, interesses e contribuições para contar a história do que você cria. |

## Validação e acessibilidade

- `npm run check` analisou 59 arquivos, sem diagnósticos. `npm run lint`, `npm run format:check` e `npm run build` passaram. `npm run test:i18n` passou nos 12 testes, incluindo ordem e traduções das telas e resolução de capítulo ao avançar ou voltar.
- Edge headless em Windows, desenvolvimento e preview de produção, EN e PT-BR, nas larguras emuladas de 320, 360, 390, 768, 1024, 1280, 1440 e 1920 px. As 32 combinações passaram. Todos os seis botões selecionaram a captura correta. Foram verificados proporção das imagens, foco por teclado, estado pressionado, área mínima de 44 px de altura e ausência de rolagem horizontal, erros inesperados de rede ou de console.
- Desktop: rolagem para frente, reversa e rápida; foco preservado, seleção manual sincronizada e limite do sticky antes do Footer. Janela de 1440 × 510 e orientação horizontal de 844 × 390 usaram o modo compacto. No teste de redimensionamento, DevLogs continuou selecionado ao voltar ao desktop.
- Com fonte a 200% foram testadas larguras de 320 e 1440 px. A grade usa trilhas com mínimo zero e os rótulos aceitam quebra. Sem JavaScript, as duas línguas exibiram seis títulos, seis descrições, o telefone inicial e seis links válidos para as capturas. Com movimento reduzido, verificou-se a ausência da camada de transição.
- O foco usa o anel menta compartilhado. O botão atual tem borda roxa e traço inferior, aria-pressed e nome localizado. A legenda também identifica a tela por número e nome. Texto principal e secundário usam os tokens Soft White e Secondary Text sobre Midnight Navy. A navegação automática não usa região viva.
- SkipLink, menu móvel, retorno ao topo, âncora e reprodução do filme funcionaram. About e Bento continuaram exibindo seus nove artigos. As cinco rotas de prévia interna responderam 200 em desenvolvimento e 404 no build estático.

## Rede e desempenho

O primeiro estado usa lazy loading. Os cinco seguintes são templates HTML inertes e só recebem uma imagem ativa quando selecionados. Hero, Bento e Showcase reutilizam os derivados WebP compatíveis com o tamanho escolhido pelo navegador. O Hero mantém alta prioridade e houve zero requisições de vídeo antes do play.

No build, o controlador inline ocupa **2.730 bytes** minificados. Comprimindo esse trecho isoladamente, o resultado foi **1.290 bytes em gzip** e **1.105 bytes em Brotli**. No navegador, o código faz parte da resposta HTML.

Nas medições isoladas de 390 e 1440 px, a carga inicial da Home requisitou apenas a tela do feed do Hero entre as imagens do app: **21.500 e 32.236 bytes transferidos**, respectivamente. Ao navegar diretamente à seção, a proximidade do Bento também ativou imagens lazy. A contagem de imagens do app nesse ponto já era seis. Somando as transferências das seis URLs efetivamente usadas pelo telefone desde o início da navegação até a seleção das seis telas, o Resource Timing registrou **seis transferências e 179.876–241.964 bytes** por combinação, incluindo o reaproveitamento de arquivos de outras seções. Esse total corresponde a 178.076–240.164 bytes de conteúdo.

Nas 16 navegações do preview estático com densidade 1× em localhost, o **LCP foi de 800–972 ms**, frente a 796–952 ms na etapa 07. A maior amostra aumentou 20 ms. O **CLS máximo foi 0,0175**, igual ao valor anterior com o mesmo arredondamento. Uma amostra por combinação não distingue o efeito da implementação da variação entre execuções.

## Evidências reais

[Desktop PT-BR](qa/stage-08/showcase-pt-br-1440.png) · [Desktop EN](qa/stage-08/showcase-en-1440.png) · [Celular PT-BR](qa/stage-08/showcase-pt-br-390.png) · [Celular EN](qa/stage-08/showcase-en-390.png) · [Tablet](qa/stage-08/showcase-tablet-768.png)

[Feed inicial](qa/stage-08/showcase-home-feed.png) · [Explorar](qa/stage-08/showcase-explore.png) · [Código](qa/stage-08/showcase-code-sharing.png) · [Projetos](qa/stage-08/showcase-projects.png) · [DevLogs](qa/stage-08/showcase-devlogs.png) · [Perfil](qa/stage-08/showcase-profile.png)

[Movimento reduzido](qa/stage-08/showcase-reduced-motion.png) · [Sem JavaScript](qa/stage-08/showcase-no-javascript.png) · [Home completa](qa/stage-08/home-current-full.png) · [Gravação desktop](qa/stage-08/demo-1440.mp4) · [Gravação mobile](qa/stage-08/demo-390.mp4)

## Integridade e limites

As seis telas WebP de 1080 × 2400 e os demais itens do manifesto conferem: **46 hashes SHA-256 verificados**. As alterações das etapas 07 e 08 estão na árvore de trabalho local da main, com índice vazio. O briefing da etapa 08 está na pasta local de prompts ignorada pelo Git. Sem stage, commit, push ou deploy.

Safari, iOS, Android físico e leitura com leitor de tela real seguem pendentes. A descrição equivalente das cenas do Brand Film e a revisão de sinais sonoros e audiodescrição continuam em aberto. A etapa 09 aguarda autorização.
