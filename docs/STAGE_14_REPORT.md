# Etapa 14 — Changelog do aplicativo

**Conclusão técnica em 04/12/2026. Progresso do site em 14/20.** A composição visual e o conteúdo aguardam aprovação. A etapa 15 (About) aguarda autorização.

## O que está disponível

O Release Center apresenta o marco atual do aplicativo, seu histórico de versões e o caminho para o Roadmap. A abertura inglesa usa “Every update moves us forward.” e a descrição aprovada. O painel lê o marco centralizado, apresenta o protótipo de interface concluído e abre o detalhe `#v0.1` do Roadmap. Header desktop, menu mobile, Footer e seletor de idioma usam o registro central de rotas. Permanecem os controles globais da Waitlist, com inscrições indisponíveis.

| Evidência consultada em leitura | O que confirma |
| --- | --- |
| Roadmap e configuração de produto do site | Marco atual v0.1, The Beginning / O começo, concluído |
| Git do aplicativo | Tag v0.1.0, commit d103684 |
| pubspec.yaml da tag e cópia local Flutter | Pacote 0.1.0+1 |
| README, CHANGELOG e docs/RELEASE_NOTES_V0.1.md do aplicativo | Interfaces de Feed, Explorar, Compartilhamento de código, Projetos, DevLogs e Perfil com dados locais |
| API pública do GitHub, release v0.1.0 — UI Prototype | APK ARM64, publicação do registro de distribuição em 27/11/2026 às 21h30min27s UTC |

A release no GitHub distribui o protótipo. A classificação do marco continua **protótipo interno de interface**. A data de conclusão do marco e uma data de lançamento comercial ou em produção não foram verificadas. O Changelog omite ambas. [Registro do artefato](https://github.com/gabriel-silira/DevSee-App/releases/tag/v0.1.0)

**Há um rascunho e zero notas aprovadas.** As seis interfaces constam na categoria Added/Adicionado. As demais categorias aguardam alterações verificáveis. O histórico oficial informa que as primeiras notas estão em preparação. As cinco pautas editoriais continuam planejadas.

## Estrutura e manutenção

O esquema TypeScript com Zod exige produto, identificadores válidos, versão, textos EN/PT, classificação, status, mudanças e evidências. Os marcos relacionados são validados contra os marcos concluídos do Roadmap. A ordenação usa a data de lançamento verificada ou, na ausência desta, a data de conclusão documentada do marco. Registros sem data vêm a seguir. O desempate usa os segmentos numéricos da versão, preservando a distinção entre v0.10 e v0.1.

A composição de página é compartilhada pelos dois idiomas. O artigo de versão usa HTML semântico, categorias em ordem fixa, listas, ícones decorativos e links nativos. O índice aparece com duas ou mais versões. Referências editoriais usam a chave de tradução e só apontam para artigos publicados no idioma da página. A classificação pública é exercitada apenas com exemplos fictícios na prévia de desenvolvimento. A interface, a tradução portuguesa da abertura e as duas versões das notas requerem revisão do responsável. [Guia de manutenção](CHANGELOG_GUIDE.md)

## Validação e distribuição estática

Passaram `npm run check` (106 arquivos Astro/TypeScript, zero erros, avisos ou sugestões), `npm run lint`, `npm run format:check`, `npm run build`, `npm run test:i18n` (28 testes), `npm run test:editorial-build` (1 teste) e `npm run test:changelog` (5 testes). Foram geradas dez páginas.

| Página | Inglês | Português |
| --- | --- | --- |
| Home | `/` | `/pt-br/` |
| Features | `/features` | `/pt-br/features` |
| Roadmap | `/roadmap` | `/pt-br/roadmap` |
| DevLogs | `/devlogs` | `/pt-br/devlogs` |
| Changelog | `/changelog` | `/pt-br/changelog` |

Os testes examinaram HTML, JavaScript, JSON e XML do build em busca de textos privados e caminhos de prévia. As dez rotas excluem artigos inéditos, rascunhos de versão e exemplos sintéticos.

## Navegador e desempenho

O Edge local passou **88 cenários e 106 destinos internos**, incluindo fragmentos, sem erros inesperados de console ou rede. A matriz cobriu as duas línguas em desenvolvimento e no build servido localmente, com larguras de 320, 360, 390, 768, 1024, 1280, 1440 e 1920 px. Incluiu orientação horizontal 844 × 390, desktop baixo, movimento reduzido, navegação sem JavaScript, textos a 200%, histórico longo, categorias, estados vazios e regressão das quatro páginas anteriores. Nenhum cenário apresentou rolagem horizontal da página.

Verificações adicionais em ambos os idiomas exercitaram o foco visível do link de salto, ativação pelo teclado, âncoras abaixo do Header, menu mobile nativo, links do Roadmap, troca de idioma entre versões de exemplo e ampliação de viewport 2× por emulação do Edge. As gravações desktop e mobile foram decodificadas em 1440 × 900 e 390 × 844.

Medições locais com contexto novo, usando PerformanceObserver e Resource Timing, sem limitação artificial de rede. As medições não representam tráfego de produção.

| Página | LCP na matriz | CLS máximo na carga inicial | Requisições | Transferência em bytes |
| --- | ---: | ---: | ---: | ---: |
| Changelog | 148–568 ms | 0 | 8 | 891.402–891.533 |
| Home | 204–500 ms | 0,003 | 10–13 | 941.550–1.027.193 |
| Features | 132–264 ms | 0,077 | 8–9 | 905.241–956.139 |
| Roadmap | 140–332 ms | 0,016 | 8 | 894.669–894.954 |
| DevLogs | 128–352 ms | 0,006 | 7 | 890.511–890.606 |

Em uma série adicional de 18 cargas do Changelog, o LCP variou de **116 a 432 ms**, com **CLS zero** nas 18. A antecipação das três fontes já utilizadas estabilizou a primeira pintura. O Changelog acrescenta **0 bytes de JavaScript de página**. O HTML contém os dois scripts globais existentes, com 1.613 bytes inline no total. A página não faz consultas à API do GitHub no navegador.

## Revisão visual

- [Versão local em português](http://127.0.0.1:4362/pt-br/changelog) e [versão local em inglês](http://127.0.0.1:4362/changelog).
- [Rascunho real em português](http://127.0.0.1:4361/pt-br/changelog-preview) e [rascunho em inglês](http://127.0.0.1:4361/changelog-preview).
- [Exemplos sintéticos de desenvolvimento](http://127.0.0.1:4361/pt-br/changelog-preview/sample) e [versão inglesa](http://127.0.0.1:4361/changelog-preview/sample).
- Desktop [EN](qa/stage-14/changelog-en-1440.png) e [PT-BR](qa/stage-14/changelog-pt-br-1440.png). Mobile [EN](qa/stage-14/changelog-en-390.png) e [PT-BR](qa/stage-14/changelog-pt-br-390.png). Páginas completas [EN](qa/stage-14/changelog-full-en.png) e [PT-BR](qa/stage-14/changelog-full-pt-br.png).
- [Marco atual](qa/stage-14/changelog-current-milestone.png), [histórico](qa/stage-14/changelog-release-history.png) e [estado vazio](qa/stage-14/changelog-empty-state.png).
- Apenas exemplos fictícios nas capturas de [categorias](qa/stage-14/changelog-category-preview.png) e [notas longas](qa/stage-14/changelog-long-release-preview.png).
- Gravações de rolagem [desktop](qa/stage-14/desktop.webm) e [mobile](qa/stage-14/mobile.webm).

## Integridade e pendências

Os 46 hashes SHA-256 registrados conferem. As alterações desta etapa estão no repositório independente do site, com índice Git vazio. O briefing está na pasta local ignorada `prompts/`. O aplicativo foi consultado em leitura. As alterações já existentes no checkout pai foram preservadas. Nenhuma operação de commit, push, tag ou deploy foi realizada nesta etapa.

Ainda aguardam revisão visual, aprovação editorial das notas e das novas traduções, testes em Safari, aparelhos físicos iOS/Android, leitores de tela reais e acessibilidade audiovisual do filme. A escolha do domínio e a otimização das imagens grandes permanecem nas etapas previstas.
