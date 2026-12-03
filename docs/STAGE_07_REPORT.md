# Etapa 07 — About e Core Features

**03/12/2026 · Tecnicamente concluída · 7/20.** A composição e o texto bilíngue aguardam aprovação visual e editorial.

[About em português](http://127.0.0.1:4341/pt-br/#about) · [Core Features em inglês](http://127.0.0.1:4341/#core-features) · [Preview estático em português](http://127.0.0.1:4342/pt-br/#core-features)

## Composição

A Home agora apresenta Header, Hero, filme, About, Core Features e Footer. O About centraliza o título, oferece três retratos de igual destaque e termina com “Different skills. Different ideas. One community.”. A versão em português destaca “Uma comunidade.”. Desenvolvedores, Makers e Aprendizes são ilustrados em roxo, azul e menta. As ilustrações institucionais geradas por IA mantêm a proporção original de 1122 × 1402, próxima de 4:5. Abaixo de 48rem, os retratos ficam empilhados, com largura limitada a 30rem.

As seis prévias vêm do protótipo v0.1 e preservam texto, cor e proporção dos arquivos. Em desktop, Projetos e DevLogs ocupam sete e cinco das doze colunas. Os recortes mostram o cartão de projeto e a sequência de marcos. Código, Feed social, Explorar e Comunidade ocupam três colunas cada e exibem um trecho menor da interface. A grade usa duas colunas a partir de 38rem e adota as doze colunas em 64rem. No celular, a ordem de leitura começa pelos dois destaques. O protótipo é identificado antes da grade.

As seções e os cards são componentes Astro estáticos. O texto vem dos dicionários tipados. Os identificadores e a ordem ficam em `src/data/home-sections.ts`. Os ícones decorativos têm um pequeno movimento CSS de entrada quando há suporte. O movimento reduzido exibe sua posição final imediatamente.

## Revisão editorial

O título aprovado “Great things are built together.” usa a proposta “Grandes coisas são construídas em conjunto.”. “More than just a feed.” usa “Muito mais que um feed.”. A seção preserva a frase de apoio do planejamento “Everything you need to discover, share, and document your building journey.”. Os textos de cards abaixo e os textos alternativos em ambos os idiomas estão disponíveis para revisão.

| Card EN / PT-BR | Descrição em inglês | Descrição em português |
| --- | --- | --- |
| Developers / Desenvolvedores | Build software, share code, discover new approaches, and connect with people who love creating digital experiences. | Crie software, compartilhe código e conheça outras formas de resolver problemas com quem também gosta de desenvolver. |
| Makers / Makers | Bring ideas to life through electronics, robotics, hardware, and hands-on experimentation. | Tire ideias do papel com eletrônica, robótica e hardware. Experimente, monte e teste na bancada. |
| Learners / Aprendizes | Explore new technologies, document your progress, and learn from the journeys of others. | Explore novas tecnologias, registre o que aprendeu e acompanhe as descobertas de quem também está aprendendo. |
| Projects / Projetos | Give your ideas a place to grow. Discover projects and follow their progress from the first prototype to the next milestone. | Dê espaço às suas ideias. Descubra projetos e acompanhe o caminho de cada um, do primeiro protótipo à próxima conquista. |
| DevLogs / DevLogs | Every build has a story. Document the process, share milestones, and make progress visible. | Cada projeto tem uma história. Registre o processo, compartilhe marcos e mostre como o trabalho evolui. |
| Code Sharing / Compartilhamento de código | Share code, explain your approach, and discover how other developers solve problems. | Compartilhe código, explique suas escolhas e descubra como outras pessoas resolvem problemas parecidos. |
| Social Feed / Feed social | Discover what other builders are working on, from small experiments to ambitious projects. | Acompanhe o que outras pessoas estão criando, de pequenos experimentos a projetos ambiciosos. |
| Explore / Explorar | Find projects, technologies, and ideas that inspire your next creation. | Encontre projetos, tecnologias e ideias que inspirem sua próxima criação. |
| Community / Comunidade | Connect with developers, makers, and learners who share your curiosity and passion for building. | Conheça desenvolvedores, makers e aprendizes que compartilham sua curiosidade e vontade de criar. |

“Assistir ao filme” continua levando ao player. “Explore todos os recursos” usa o registro central e aguarda a página da etapa 11. A lista de espera aguarda a etapa 10 e o roadmap aguarda a publicação da página completa. As ações indisponíveis ficam sem URL e fora da sequência de Tab.

## Validação

- Astro Check (55 arquivos, zero erros, avisos e sugestões), ESLint, Prettier e build estático passaram. Os dez testes passaram, incluindo paridade de dicionários, ordem dos cards, disponibilidade de Features e destino localizado do filme.
- Edge em Windows, viewports emulados de 320, 360, 390, 768, 1024, 1280, 1440 e 1920 px, nos dois idiomas e nos ambientes de desenvolvimento e preview do build. Em 32 combinações foram verificados ordem das seções, um H1 por página, nove artigos com H3, hierarquia das prévias, nove imagens decodificadas e ausência de rolagem horizontal e de erros inesperados de console ou rede.
- Testados SkipLink, foco por teclado, menu móvel, âncora do Hero, reprodução por ação explícita e retorno ao topo pelo rodapé. As duas seções renderizam sem JavaScript e com movimento reduzido. A 200% de tamanho da fonte, as verificações em 320 e 1440 px passaram em EN e PT-BR. O ajuste de uma coluna no celular evita somar onze espaçamentos da grade de desktop.
- Nas superfícies Deep Slate, o contraste calculado pelas cores dos tokens é 7,31:1 para o texto secundário e 14,95:1 para os títulos. Os cards não adicionam controles ou paradas de Tab. As cinco rotas de prévia interna responderam 200 no desenvolvimento e 404 no build.
- Os 46 arquivos com SHA-256 no manifesto conferem. As alterações ficaram locais, fora do índice. O briefing em prompts está ignorado pelo Git. Git permaneceu na main, sem commit, push ou deploy.

## Desempenho e limites

Em 16 navegações no preview estático em localhost, com contexto novo por idioma e largura, densidade 1× e sem simulação de rede móvel, o LCP ficou entre **796 e 952 ms**. Na etapa 06 foram 768–920 ms. O máximo aumentou 32 ms. O CLS máximo foi **0,0175**, igual ao da etapa anterior com o mesmo arredondamento. Uma amostra por combinação não permite atribuir a variação de LCP a uma causa específica.

A imagem do Hero mantém a prioridade alta. As nove imagens novas usam WebP responsivo, dimensões intrínsecas e carregamento lazy. As novas seções adicionam zero JavaScript de cliente. A navegação inicial e a rolagem até os cards geraram zero requisições de vídeo antes de pedir reprodução.

Safari, iOS, dispositivos Android físicos, leitura com tecnologia assistiva e métricas de tráfego real ficam fora deste ensaio. Continuam pendentes a descrição equivalente das cenas do filme e a revisão dos sinais sonoros e da necessidade de audiodescrição, registradas na etapa 06.

## Evidências visuais

| Seção | Desktop | Celular |
| --- | --- | --- |
| About | [EN](qa/stage-07/about-en-1440.png) · [PT-BR](qa/stage-07/about-pt-br-1440.png) | [EN](qa/stage-07/about-en-390.png) · [PT-BR](qa/stage-07/about-pt-br-390.png) |
| Core Features | [EN](qa/stage-07/core-features-en-1440.png) · [PT-BR](qa/stage-07/core-features-pt-br-1440.png) | [EN](qa/stage-07/core-features-en-390.png) · [PT-BR](qa/stage-07/core-features-pt-br-390.png) |

[Grade a 768 px](qa/stage-07/core-features-tablet-768.png) · [Home completa](qa/stage-07/home-current-full.png) · [Gravação de rolagem](qa/stage-07/rolagem-1440.mp4)

A etapa 08 (App Showcase) aguarda autorização.
