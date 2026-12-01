# Etapa 05 — Immersive Hero

**Tecnicamente concluída em 01/12/2026. Progresso de implementação 5/20. A composição e o novo texto em português aguardam aprovação visual e editorial.**

## Revisão local

[Home em português](http://127.0.0.1:4341/pt-br/) · [Home em inglês](http://127.0.0.1:4341/) · [Preview do build em português](http://127.0.0.1:4342/pt-br/) · [Preview do build em inglês](http://127.0.0.1:4342/)

| Captura real do Edge | Arquivo |
| --- | --- |
| Desktop EN, 1440 e 1920 px | [1440 px](qa/stage-05/hero-en-1440.png) · [1920 px](qa/stage-05/hero-en-1920.png) |
| Mobile EN, 390 px | [390 px](qa/stage-05/hero-en-390.png) |
| Desktop PT-BR, 1440 px | [1440 px](qa/stage-05/hero-pt-br-1440.png) |
| Mobile PT-BR, 320 e 390 px | [320 px](qa/stage-05/hero-pt-br-320.png) · [390 px](qa/stage-05/hero-pt-br-390.png) |
| Movimento reduzido e Home completa | [Movimento reduzido](qa/stage-05/hero-reduced-motion.png) · [Home com rodapé](qa/stage-05/home-current-full.png) |
| Entrada em português | [Gravação MP4 do navegador, 1440 × 900, 1,8 s](qa/stage-05/hero-entrada.mp4) |

As capturas PNG mostram o estado final. Nas capturas do Hero, a imagem vai do topo do Header ao fim da seção, inclusive quando a seção ultrapassa a altura da janela.

## Implementação, conteúdo e movimento

`HomePage.astro` usa WebsiteLayout nas duas rotas. `Hero.astro` reúne o título em Sora, a descrição, as três ações e a figura com legenda localizada. O grid usa o container de 1280 px. A partir de 48rem, o texto fica à esquerda e o telefone à direita. Em telas estreitas, as ações quebram entre linhas e o telefone acompanha a leitura abaixo delas. O próximo elemento é o Footer compartilhado, com o alinhamento corrigido na etapa 04.1.

O inglês reproduz o briefing. O novo título em português é “Veja o que os devs criam.”, com “devs criam.” em gradiente. A descrição, a chamada “CONSTRUINDO EM PÚBLICO” e o texto alternativo do Tiny Rover também aguardam revisão editorial. Os rótulos “Entrar na lista de espera”, “Assistir ao filme” e “Ver o roadmap” vieram do dicionário existente.

O SmartphoneMockup recebe a imagem importada e usa suas dimensões intrínsecas de 1080 × 2400. A captura original permanece no inventário. A moldura é CSS, com borda fina e cantos arredondados. A legenda identifica o protótipo de interface e a versão v0.1. Dois contornos e luz roxa e azul situam o aparelho sobre Midnight Navy. A interface, as cores da marca e o conteúdo do feed vêm dos arquivos aprovados.

A sequência CSS começa pelo ambiente aos 0 ms, seguida da chamada aos 60 ms, título aos 120 ms, descrição aos 180 ms, ações aos 240 ms e aparelho aos 300 ms. Cada entrada usa 500 ms e a curva do Design System. O estado final chega aos 800 ms. A preferência por movimento reduzido entrega o estado final imediatamente. O Hero funciona com JavaScript desativado.

## Destinos das ações

| Ação | Estado nesta etapa | Ativação prevista |
| --- | --- | --- |
| Lista de espera | Botão desabilitado com cadeado | Etapa 10 habilita a seção localizada pelo registro `waitlist`. O backend pertence à etapa 17. |
| Filme | Botão desabilitado com ícone de reprodução | Etapa 06 implementa o player, seu acionamento acessível e o destino estático localizado registrado em `brandFilm`. |
| Roadmap | Link com `aria-disabled` e sem URL | Etapa 12 publica a rota localizada. A prévia da etapa 09 é outra seção da Home. |

## Verificação técnica

| Verificação | Resultado |
| --- | --- |
| `npm run check` | 49 arquivos. Zero erros, avisos e sugestões. |
| `npm run lint` e `npm run format:check` | Concluídos com código zero. |
| `npm run test:i18n` | 8 testes passaram. Inclui navegação, paridade de tradução, títulos e disponibilidade das ações. |
| `npm run build` | Duas páginas HTML estáticas. |
| Matriz no Edge | Desenvolvimento e preview de produção, EN e PT-BR, em 320, 360, 390, 768, 1024, 1280, 1440 e 1920 px. Todas as 32 combinações passaram. |
| Composição | Um H1 por página, cópia e ações na ordem de leitura, imagem decodificada com proporção 9:20, rodapé após a seção, alvos de ação de pelo menos 44 px de altura, nenhuma rolagem horizontal. |
| Acessibilidade | Testes com movimento reduzido, JavaScript desativado, menu móvel nativo, Enter, Escape e SkipLink. Ampliação de fonte a 200% em 320, 768 e 1440 px, nos dois idiomas e ambientes. Ajustes de quebra na legenda e em palavras longas do português. Em 320 e 1440 px, as dez paradas de teclado em cada idioma tiveram foco visível e desobstruído no build. |
| Contraste | Em 1440 px, medição de pixels no build inglês. Mínimo de 5,72:1 no H1, incluindo o gradiente, e 8,33:1 na descrição. O texto secundário sobre a amostra do vidro do Header chegou a 7,42:1 após rolar sobre o Hero. |
| Rotas internas | As cinco prévias do Design System, componentes e layouts retornaram 200 em desenvolvimento e 404 no preview do build. |
| Console e rede | Nenhum erro na matriz de páginas. Uma requisição da imagem do feed por página e nenhum vídeo solicitado. |
| Integridade | Os 46 arquivos com SHA-256 registrado coincidem com o manifesto. Git local em `main`, índice vazio, zero commits e zero remotos. |

## Desempenho e limites da medição

O Astro dimensiona variantes WebP durante o build. O navegador escolhe por `srcset` e `sizes`. A imagem principal possui proporção reservada, carregamento imediato e prioridade alta. A grade e a entrada rodam em CSS. A Home entrega HTML estático e usa apenas o JavaScript de navegação que já existia. A ilha React de verificação saiu da página.

Em 16 carregamentos do preview estático no Edge local, com viewports emulados e densidade 1×, o feed transferiu **21.200 a 31.936 bytes** por página. O LCP observado ficou entre **760 e 920 ms** e o CLS máximo foi **0,0158**. Medições de laboratório em localhost, com uma navegação por combinação e sem simulação de rede móvel. Dispositivos físicos, outros motores, leitor de tela com áudio e métricas de usuários reais ficam fora desses resultados.

## Arquivos e continuidade

Componentes novos em `src/components/home/` e `src/components/global/SmartphoneMockup.astro`. Alterações nas duas rotas, nos dicionários, na disponibilidade de navegação, em TextLink, no fallback de GradientText e nos testes de i18n. Os únicos consumidores de FoundationPage e FoundationCheck eram a página temporária e suas duas rotas. Ambos os componentes, os estilos locais, a tradução temporária e a hidratação do contador foram removidos. A integração React permanece configurada.

O briefing está em [prompts/05-immersive-hero.md](../prompts/05-immersive-hero.md). A próxima etapa, Responsive Brand Film, aguarda autorização explícita.
