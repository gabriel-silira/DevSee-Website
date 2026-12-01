# Etapa 03 — Componentes globais e internacionalização

Concluída em 30/11/2026. A fundação temporária do site está disponível em inglês e português brasileiro. As duas páginas compartilham o mesmo conteúdo estrutural, os componentes Astro e o contador de verificação React. O build contém somente essas duas rotas.

## Biblioteca e prévias

A biblioteca tem **22 componentes públicos**. Os dez componentes em `src/components/ui/` são Button, IconButton, TextLink, Icon, Card, Badge, Input, Textarea, Checkbox e Select. Os doze em `src/components/global/` são Container, Section, SectionHeading, Eyebrow, Divider, GradientText, VisuallyHidden, SkipLink, BrandLogo, VersionBadge, StatusBadge e LanguageSwitcher. A tabela do inventário lista o arquivo, todas as variantes e as propriedades de cada componente. Os cinco arquivos originais de marca mantêm a proporção no BrandLogo. [Inventário, variantes e exemplos](COMPONENT_LIBRARY.md)

| Recurso local | Endereço |
| --- | --- |
| Fundações | [Inglês](http://127.0.0.1:4333/) e [português brasileiro](http://127.0.0.1:4333/pt-br/) |
| Referência de componentes | [Inglês](http://127.0.0.1:4333/components) e [português brasileiro](http://127.0.0.1:4333/pt-br/components) |
| Design System da etapa 02 | [Abrir referência](http://127.0.0.1:4333/design-system) |
| Capturas da biblioteca | [Desktop, 1440 px](qa/stage-03/components-1440.png) e [mobile, 360 px](qa/stage-03/components-360.png) |

Para reproduzir esses endereços, execute `npm run dev -- --host 127.0.0.1 --port 4333` na raiz do site.

## Internacionalização

O primeiro segmento da URL resolve o idioma. O inglês usa `/` e `lang="en"`. O português usa `/pt-br/` e `lang="pt-BR"`. Os dicionários tipados têm 38 chaves em nove namespaces. A verificação de tipos, a validação no carregamento e os testes do Node detectam divergências ou conteúdo ausente. O inglês fornece o idioma padrão e a reserva para chaves conhecidas. Uma chave desconhecida nos dois dicionários gera erro explícito.

O seletor troca a página por uma âncora nativa. Com JavaScript disponível, também preserva parâmetros permitidos, inclusive repetidos, e fragmentos declarados compartilhados. Os artigos futuros usam uma `translationKey` com slugs publicados por idioma. Se faltar uma tradução, o seletor identifica o destino como a página inicial do idioma escolhido. O registro já contém os caminhos das páginas planejadas. Sua disponibilidade efetiva governa links e metadados. [Contrato de rotas e SEO](I18N_GUIDE.md)

## Verificações executadas

| Verificação | Resultado |
| --- | --- |
| `npm run check` | 39 arquivos. Zero erros, avisos e sugestões. |
| `npm run lint` e `npm run format:check` | Ambos passaram. |
| `npm run test:i18n` | Cinco testes passaram, cobrindo chaves, locales inválidos, formatação, disponibilidade de rotas, traduções de artigos e SEO condicional. |
| `npm run build` | Duas páginas, `dist/index.html` e `dist/pt-br/index.html`. |
| Desenvolvimento e preview de produção | Ambas as fundações retornaram 200. O Edge verificou idiomas, títulos, descrições, um H1 por documento e o contador hidratado, que chegou a 2 em inglês e português. |
| Troca de idioma | A navegação EN → PT-BR → EN funcionou inclusive com JavaScript desativado. Com JavaScript, a query repetida e a âncora válida sobreviveram à ida e à volta. A âncora desconhecida foi descartada. |
| Exclusão de prévias | Componentes EN/PT e Design System funcionaram em desenvolvimento e retornaram 404 no preview estático. Rotas futuras e idioma desconhecido também retornaram 404. |
| Responsividade | Fundações e catálogo em 320, 360, 768, 1024 e 1440 px. Após corrigir a quebra de títulos e controles, os dois idiomas também couberam em 320 px com texto ampliado para 200%. |
| Console e rede | Nenhum erro inesperado de console, exceção de página ou resposta HTTP de erro na navegação testada. |

### Teclado, semântica e contraste

O Edge percorreu 28 paradas focáveis na referência de componentes. O link de salto veio primeiro e o foco teve contorno sólido de 3 px. Enter e Espaço acionaram as amostras e atualizaram a região de resultado. O botão indisponível e o botão em carregamento usaram o estado nativo desabilitado. O estado de carregamento expôs `aria-busy`.

Os seis controles de exemplo apresentaram IDs distintos e rótulos associados. O campo inválido referenciou tanto a ajuda quanto a mensagem de erro. A seleção e a caixa de marcação responderam ao teclado. Os botões amostrados tiveram altura mínima de 44 px, e a área clicável do rótulo da caixa mediu 44 px.

Nos pares de texto medidos, o contraste variou de **4,70:1 a 17,54:1**. A borda interativa atingiu 8,57:1, a borda de erro 9,64:1 e o foco sobre a superfície 9,67:1. Com movimento reduzido, as durações rápida e padrão foram a 0 ms e a amostra não apresentou animações ativas. A validação usou Edge headless com larguras emuladas. Aparelhos físicos, outros motores de navegador e a experiência auditiva em leitor de tela permanecem fora da cobertura desta etapa.

### JavaScript e dependências

O novo pacote direto é `@lucide/astro` 1.84.0, com SVG estático por ícone. O catálogo renderiza zero ilhas React. Na fundação, cada idioma carrega uma única ilha, o contador preexistente. Os três arquivos JavaScript do build final somam **221.059 bytes sem compressão**, ante 220.958 na etapa 02. O aumento de 101 bytes nos arquivos externos vem do contador atualizado. Há ainda **484 bytes** de JavaScript inline por página para enriquecer o destino do seletor. Esses números medem arquivos e conteúdo de script, não o tráfego comprimido. O navegador dispensa uma biblioteca de tradução em tempo de execução.

## Arquivos e integridade do repositório

| Alteração | Arquivos |
| --- | --- |
| Criados · biblioteca pública | Os 22 arquivos `.astro` relacionados nominalmente acima, um por componente, com caminhos individuais no [inventário](COMPONENT_LIBRARY.md). |
| Criados · suporte interno | `src/components/ui/FieldFrame.astro`, `src/components/ui/field-attributes.ts`, `src/components/ui/field-types.ts`, `src/components/FoundationPage.astro` e `src/data/product.ts`. |
| Criados · idiomas e rotas | `src/i18n/config.ts`, `src/i18n/en.ts`, `src/i18n/pt-br.ts`, `src/i18n/routes.ts`, `src/i18n/utils.ts`, `src/pages/pt-br/index.astro` e `src/dev/components.astro`. |
| Criados · testes e registro | `tests/i18n.test.mjs`, `prompts/03-global-components-i18n.md`, `docs/COMPONENT_LIBRARY.md`, `docs/I18N_GUIDE.md`, `docs/STAGE_03_REPORT.md` e as duas capturas em `docs/qa/stage-03/`. |
| Modificados · código | `astro.config.mjs`, `package.json`, `package-lock.json`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro` e `src/components/FoundationCheck.tsx`. |
| Modificados · documentação | `README.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/CONTENT_GUIDELINES.md`, `docs/SEO_STRATEGY.md`, `docs/DEVELOPMENT_PROGRESS.md` e `docs/DECISIONS.md`. |
| Removidos | Nenhum arquivo. |

Os 42 SHA-256 do manifesto conferiram, correspondendo a 36 arquivos de mídia e seis arquivos de fontes/licenças. O prompt salvo coincide byte a byte com o anexo. A raiz Git continua sendo o repositório independente `devsee-website`, na branch `main`, com índice vazio, zero commits e zero remotos. A etapa não realizou staging, commit, push ou publicação.

## Pendências e progresso

A marca compacta transparente precisa de aprovação para uso no Header. A origem de produção precisa ser definida antes da emissão de canonical, hreflang e x-default absolutos. Os componentes e os testes desta etapa funcionam com os originais aprovados e as rotas locais.

Etapas 00, 01, 02 e 03 concluídas. **Progresso de implementação 3/20.** A etapa 04 — Header, Footer e Layouts — aguarda aprovação explícita.
