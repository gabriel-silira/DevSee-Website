# Etapa 11 — Features

**03/12/2026 · Tecnicamente concluída · Site 11/20 · Home 11/11.** Aprovação visual e editorial pendente. A etapa 12 aguarda autorização.

## Revisão local

| Ambiente | EN | PT-BR |
|---|---|---|
| Desenvolvimento | [Features](http://127.0.0.1:4341/features) | [Recursos](http://127.0.0.1:4341/pt-br/features) |
| Build estático | [Features](http://127.0.0.1:4342/features) | [Recursos](http://127.0.0.1:4342/pt-br/features) |

[Hero desktop EN](qa/stage-11/features-hero-en-1440.png) · [Hero desktop PT-BR](qa/stage-11/features-hero-pt-br-1440.png) · [Hero celular EN](qa/stage-11/features-hero-en-390.png) · [Hero celular PT-BR](qa/stage-11/features-hero-pt-br-390.png).

[Página completa EN](qa/stage-11/features-full-en.png) · [Página completa PT-BR](qa/stage-11/features-full-pt-br.png) · [Navegação desktop](qa/stage-11/features-navigation-desktop.png) · [Navegação móvel](qa/stage-11/features-navigation-mobile.png) · [Convite final](qa/stage-11/features-waitlist-cta.png).

[Gravação desktop](qa/stage-11/desktop.mp4) · [Gravação móvel](qa/stage-11/mobile.mp4). Ambas registram a navegação pelo CTA da Home, seleção de seção, troca de idioma, rolagem e retorno à lista.

## Produto

| Experiência | Apresentação e marcos de produção | Captura |
|---|---|---|
| Projetos | Ideia, evolução e marcos do projeto. v0.4 Build. | [Projetos](qa/stage-11/features-projects-1440.png) |
| DevLogs | Diário de testes, decisões e aprendizados de cada projeto. v0.4 Build. | [DevLogs](qa/stage-11/features-devlogs-1440.png) |
| Compartilhamento de código | Trecho real de código acompanhado do raciocínio técnico. v0.3 Share. | [Código](qa/stage-11/features-code-sharing-1440.png) |
| Descobrir | Feed Social e Explorar têm capturas e marcos próprios. Posts em v0.3 Share e busca e descoberta em v0.6 Discover. | [Descobrir](qa/stage-11/features-discover-1440.png) |
| Comunidade | Fundação dos perfis em v0.2 Identity, conexões em v0.5 Connect. | [Comunidade](qa/stage-11/features-community-1440.png) |

As duas primeiras experiências recebem prévias maiores, texto mais detalhado e composição alternada. As seis telas originais preservam o conteúdo e a proporção do protótipo v0.1, que usa dados locais. O registro tipado associa cada seção às telas e marcos. A versão e o status vêm do roadmap. v0.2 continua sendo a próxima etapa e os marcos posteriores permanecem planejados.

## Navegação, texto e metadados

WebsiteLayout fornece o Header, o Footer e o seletor de idioma. O registro de rotas ativa os links globais e “Explore all features”. As cinco âncoras aceitam fragmentos diretos e navegação pelo histórico. Uma barra sticky no desktop usa a altura real do Header. No celular, os links quebram em linhas, sem exigir deslize lateral. JavaScript aprimora o destaque da seção com aria-current, sublinhado e peso tipográfico. O foco permanece sob controle do visitante. A rolagem usa a preferência de movimento do sistema.

O CTA final aponta para a seção da lista de espera da Home localizada. O formulário segue fechado. Roadmap, DevLogs editoriais, Changelog, About e páginas legais continuam aguardando suas etapas.

O título em inglês é “Features — DevSee” e em português “Recursos — DevSee”. A descrição também serve como abertura localizada. A emissão de canonical e hreflang absolutos depende da configuração do domínio definitivo. Os novos parágrafos, títulos traduzidos, os rótulos de navegação e as descrições da interface aguardam aprovação editorial. As telas preservam o idioma original.

## Resultados locais

| Medição | Features | Home |
|---|---|---|
| LCP | 96–748 ms | 816–1.084 ms |
| CLS máximo | 0,0233 | 0,0167 |
| JavaScript inline do documento | 2.325 bytes | 5.488 bytes |

Em Features, o script próprio da navegação mede **712 bytes minificados**, ou **436 bytes** ao comprimir o trecho isolado em gzip. Ele viaja no HTML. Os outros dois scripts pertencem ao layout. Houve zero requisições externas de JS no build. Ao percorrer a página, foram oito imagens por navegação (seis telas e duas marcas) e **884.514–905.428 bytes** transferidos. As marcas somam 754.082 bytes com os cabeçalhos registrados. Recursos de vídeo e pôsteres não foram solicitados. As três marcas PNG já identificadas continuam no backlog da etapa 19 para derivados WebP transparentes, dimensionamento responsivo e verificação de fidelidade.

As amostras são locais no Edge, com contexto novo por combinação. A matriz de Features usou movimento reduzido para verificar o alinhamento das âncoras. Na Home, a etapa 10 registrou LCP de 868–1.396 ms e CLS máximo de 0,0167. A composição das duas páginas é diferente. [Amostras de Features](qa/stage-11/metrics.json) · [Amostras da Home](qa/stage-11/home-metrics.json).

## Validação e limites

Passaram check, lint, format:check, build estático com quatro páginas e os 23 testes de test:i18n. A matriz de Features cobriu 32 combinações de desenvolvimento/build, EN/PT-BR e 320, 360, 390, 768, 1024, 1280, 1440 e 1920 px. Conferidos título único, textos alternativos, proporções, item ativo, navegação por teclado, rolagem e texto a 200% sem transbordamento horizontal. A correção das quebras no título reduziu o deslocamento provocado pela troca de fonte em telas estreitas.

Doze combinações adicionais no build cobriram viewport baixo, paisagem móvel e 320 px, com JavaScript ligado e desligado. Verificados fragmento direto, Voltar, menu, troca de idioma e retorno à lista. Na Home, 16 navegações verificaram as métricas, o Footer e os campos desativados. Em 390 e 1440 px também foram exercitados o filme, o Showcase e o link de Features. A etapa não coleta dados pessoais.

Os 46 checksums do manifesto foram preservados. O repositório tem alterações locais sem stage, commit, push ou deploy. O ajuste local de rolagem suave anterior à etapa foi preservado. O briefing está na pasta prompts ignorada pelo Git.

Safari, iOS, Android físico e leitores de tela reais continuam pendentes, assim como a acessibilidade audiovisual do filme, a revisão visual global da Home e a aprovação das animações.
