# Etapa 13 — DevLogs e leitura de artigos

**03/12/2026 · Implementação 13/20 · Aguardando aprovação visual e editorial.**

## Revisão local

| Experiência | Inglês | Português |
| --- | --- | --- |
| Biblioteca no build estático | [DevLogs](http://127.0.0.1:4342/devlogs) | [DevLogs](http://127.0.0.1:4342/pt-br/devlogs) |
| Biblioteca com exemplos, apenas em desenvolvimento | [Pesquisar e filtrar](http://127.0.0.1:4341/journal-preview) | [Pesquisar e filtrar](http://127.0.0.1:4341/pt-br/journal-preview) |
| Artigo de exemplo, apenas em desenvolvimento | [Reading a project at a glance](http://127.0.0.1:4341/journal-preview/project) | [Como entender um projeto à primeira vista](http://127.0.0.1:4341/pt-br/journal-preview/projeto) |

As gravações mostram busca por “decisao”, categoria, ordenação, abertura do artigo, sumário, barra de leitura, cópia do código e troca para o artigo em inglês. [Desktop](qa/stage-13/desktop.mp4) · [Celular](qa/stage-13/mobile.mp4).

| Capturas reais | Evidências |
| --- | --- |
| Biblioteca do build | [EN 1440](qa/stage-13/devlogs-empty-en-1440.png) · [PT-BR 1440](qa/stage-13/devlogs-empty-pt-br-1440.png) · [PT-BR 390](qa/stage-13/devlogs-empty-pt-br-390.png) |
| Biblioteca em desenvolvimento | [Desktop](qa/stage-13/devlogs-library-preview-1440.png) · [Celular](qa/stage-13/devlogs-library-preview-390.png) · [Busca](qa/stage-13/devlogs-search-preview.png) · [Categoria](qa/stage-13/devlogs-category-preview.png) · [Sem resultados](qa/stage-13/devlogs-no-results-preview.png) |
| Leitura em desenvolvimento | [EN 1440](qa/stage-13/article-preview-en-1440.png) · [PT-BR 1440](qa/stage-13/article-preview-pt-br-1440.png) · [PT-BR 390](qa/stage-13/article-preview-pt-br-390.png) · [Artigo inteiro](qa/stage-13/article-full-preview.png) |
| Interações e integração | [Sumário](qa/stage-13/article-table-of-contents.png) · [Progresso](qa/stage-13/article-reading-progress.png) · [Código](qa/stage-13/article-code-block.png) · [Navegação editorial](qa/stage-13/article-navigation.png) · [Diário na Home](qa/stage-13/home-building-in-public.png) |

## Biblioteca, coleção e publicação

Astro 7.4.13 gera as páginas estaticamente com a integração oficial @astrojs/mdx 8.1.6. Uma coleção local de MDX alimenta a Home, a biblioteca e as páginas de artigo. O schema Zod e a seleção durante o build verificam idioma, identidade compartilhada, slug, unicidade, estado editorial, datas, autoria, corpo e capa. O tempo de leitura deriva do conteúdo. A aprovação pertence a cada tradução. O seletor segue os slugs disponíveis e oferece a Home localizada quando falta uma tradução.

A biblioteca segue o conceito Editorial Development Journal. O destaque prioriza a indicação editorial entre os artigos publicados no idioma e usa a publicação mais recente como alternativa. A busca local consulta título, resumo, categoria e tags, com normalização de acentos e caixa. Categoria, busca e ordenação se combinam e o foco permanece no controle utilizado. O HTML apresenta a coleção completa mesmo com JavaScript desligado. Sem publicações, a página apresenta a ilustração de livro, a mensagem localizada e o link para o roadmap. Os links para DevLogs estão ativos na Home, nos menus de desktop e celular, no rodapé e no Roadmap.

**Conteúdo aprovado para publicação: zero artigos e zero capas definitivas.** As cinco pautas originais continuam planejadas nos dois idiomas. São a origem da DevSee (001), sua identidade visual (002), o primeiro protótipo (003), o primeiro filme (004) e a construção do site (005). O pôster, as datas e os textos dos exemplos demonstram o template no ambiente de desenvolvimento. O [guia editorial](EDITORIAL_GUIDE.md) descreve a passagem de pauta para rascunho e publicação.

## Artigo e metadados

Immersive Editorial usa os layouts compartilhados, título e resumo, largura de leitura, capa responsiva opcional, datas e autoria conferidas. O sumário deriva dos H2/H3 reais e indica a seção visível. No celular, o visitante pode recolher ou abrir a lista. A barra de leitura acompanha os limites do corpo do artigo. O MDX admite código destacado na compilação, cópia com feedback, figuras com legenda, galeria, callouts, listas, tabelas, citações e vídeo local sob demanda.

O leitor pode copiar a URL ou usar o compartilhamento nativo quando disponível. A página trata falhas de permissão. A navegação anterior, seguinte e relacionada usa o acervo elegível do idioma e evita repetir destinos entre os três grupos. Páginas de artigo publicadas recebem BlogPosting, autor, data, título e descrição. Links absolutos, alternates e imagem social dependem do domínio configurado e dos dados reais.

Um build isolado, fora do repositório de entrega, usou dois registros sintéticos com slugs distintos, capa 16:9 e uma origem de teste. Foram verificados os destinos gerados, os cartões na Home e na biblioteca, canonical e alternates, imagem social e BlogPosting no cabeçalho. Esse ensaio identificou que as dimensões da imagem precisam ser validadas depois de o Astro resolver o arquivo. A verificação foi ajustada e o ensaio passou.

## Saída e verificações

O build de entrega contém **oito páginas**: `/`, `/pt-br/`, `/features`, `/pt-br/features`, `/roadmap`, `/pt-br/roadmap`, `/devlogs` e `/pt-br/devlogs`. Nenhum artigo individual foi gerado. As prévias e os endereços das pautas examinadas retornaram 404 no servidor do build. A inspeção dos arquivos distribuídos não encontrou rotas de prévia, os marcadores de exemplo ou os títulos das pautas planejadas.

Passaram Astro check, ESLint, Prettier, o build, os **28 testes** de conteúdo e navegação e **um teste adicional** sobre os arquivos distribuídos. O roteiro de navegador executou **92 cenários** em Edge local:

- 32 visitas às bibliotecas vazias nos dois idiomas, em desenvolvimento e build, nas larguras de 320, 360, 390, 768, 1024, 1280, 1440 e 1920 px.
- 32 visitas às prévias de biblioteca e artigo, nas mesmas larguras e idiomas.
- 16 visitas adicionais às prévias com altura curta, paisagem móvel ou JavaScript desligado.
- 12 visitas à Home, Features e Roadmap no build, em 390 e 1440 px, nos dois idiomas.

O roteiro avaliou H1 único, transbordamento, aumento do texto a 200%, teclado nas âncoras, navegação, busca, ordenação, cópia e movimento reduzido. A rodada final terminou sem erros inesperados de console ou respostas HTTP de erro. Foram verificados 110 destinos internos, incluindo fragmentos e traduções. Testes adicionais simularam falha no compartilhamento nativo e na área de transferência. [Matriz e medições](qa/stage-13/metrics.json) · [Destinos internos](qa/stage-13/links.json).

## Desempenho

Amostras locais em contextos novos do Edge, com telas emuladas e navegações em paralelo. Os bytes são de transferência observada no carregamento inicial. Desenvolvimento inclui o cliente do Vite e módulos de depuração.

| Página e ambiente | LCP | CLS máximo | Transferência total | Imagens carregadas e bytes |
| --- | ---: | ---: | ---: | ---: |
| Biblioteca vazia, build | 128–320 ms | 0,0591 | 890.499–890.590 B | 2 · 754.082 B |
| Biblioteca preenchida, desenvolvimento | 236–2.604 ms | 0,0504 | 1.380.430–1.399.913 B | 3–4 · 757.654–776.672 B |
| Artigo de exemplo, desenvolvimento | 312–1.736 ms | 0,0379 | 1.445.383–1.474.765 B | 4–5 · 817.028–846.410 B |
| Home, build | 184–396 ms | 0,0057 | 941.539–1.027.174 B | |
| Features, build | 240–428 ms | 0,0802 | 905.228–956.121 B | |
| Roadmap, build | 168–428 ms | 0,0136 | 894.654–894.938 B | |

A maior oscilação da biblioteca vazia em PT-BR foi de aproximadamente 0,340 antes do ajuste da quebra do título. A biblioteca vazia final fez sete requisições. Acrescentou zero bytes de JavaScript editorial e zero bytes de índice de busca. O build isolado da biblioteca preenchida acrescentou 906 bytes de JavaScript inline de filtros. O leitor acrescentou 1.915 bytes de JavaScript inline. Os dois scripts do layout somam 1.613 bytes e são compartilhados com as demais rotas. A biblioteca pesquisa o texto já exibido. As tags adicionais dos cinco exemplos ocuparam 83–86 bytes de texto em atributos HTML.

## Integridade e revisão pendente

Conferidos os 46 hashes SHA-256 do manifesto. A etapa foi implementada no repositório independente do site, sem staging, commit, push, deploy ou configuração de backend. O briefing ficou somente na pasta local ignorada pelo Git.

A composição visual, as novas traduções de interface, os textos editoriais e as capas aguardam aprovação. Safari, iOS e Android físicos, leitores de tela reais e a interface de compartilhamento do sistema em dispositivo físico ainda precisam de verificação. O domínio público e a revisão completa de SEO dependem da etapa 18. O acervo mantém as pendências de acessibilidade audiovisual do filme e de otimização das grandes imagens PNG na etapa 19. A etapa 14, Changelog, aguarda autorização.
