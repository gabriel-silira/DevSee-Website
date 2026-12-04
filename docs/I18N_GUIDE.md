# Guia de internacionalização

O inglês é o idioma padrão. A URL seleciona o idioma e o Astro pré-renderiza HTML próprio para cada versão. A fundação compartilha conteúdo e componentes em `src/components/FoundationPage.astro` e mantém o contador React com rótulos localizados.

| Responsabilidade | Fonte |
| --- | --- |
| Códigos de URL, autônimos, `lang`, idioma padrão, `isLocale`, `localeFromPath`, `documentLanguage` e `alternateLocales` | `src/i18n/config.ts` |
| Dicionário base e sua estrutura TypeScript | `src/i18n/en.ts` |
| Traduções com `satisfies Dictionary` | `src/i18n/pt-br.ts` |
| `t`, validação de conteúdo, `formatDate` e `formatNumber` | `src/i18n/utils.ts` |
| `PageRef`, caminhos, equivalência, disponibilidade e SEO | `src/i18n/routes.ts` |
| Configuração nativa do Astro, prévias internas | `astro.config.mjs` |
| Metadados e idioma do documento | `src/layouts/BaseLayout.astro` |

## URLs e disponibilidade

| Registro | EN | PT-BR | Situação |
| --- | --- | --- | --- |
| home | `/` | `/pt-br/` | Fundação publicada no build local |
| features | `/features` | `/pt-br/features` | Implementada no build estático |
| roadmap | `/roadmap` | `/pt-br/roadmap` | Implementada no build estático |
| devlogs | `/devlogs` | `/pt-br/devlogs` | Biblioteca implementada |
| changelog | `/changelog` | `/pt-br/changelog` | Contrato futuro |
| about | `/about` | `/pt-br/about` | Contrato futuro |
| privacy | `/privacy` | `/pt-br/privacy` | Contrato futuro |
| terms | `/terms` | `/pt-br/terms` | Contrato futuro |
| article | `/devlogs/:slug` | `/pt-br/devlogs/:slug` | Somente tradução editorial marcada publicada pelo chamador |
| notFound | Recurso inexistente | Recurso inexistente sob o prefixo | Status HTTP 404. Experiência visual em etapa futura. |

Use `localizedPath(locale, route)` para montar um caminho previsto e `publishedPath(locale, page)` para decidir se pode exibir um link. O registro `published` declara as páginas disponíveis por idioma. As raízes terminam em barra e os demais caminhos gerados seguem a especificação sem barra final. `trailingSlash: "ignore"` aceita as duas grafias quando o servidor resolve a rota. A detecção considera o primeiro segmento completo. Um segmento desconhecido usa inglês para textos de fallback. URLs inexistentes recebem 404.

## Traduções

Use namespaces `common`, `navigation`, `actions`, `accessibility`, `language`, `validation`, `status`, `metadata` e `foundation`. Chaves curtas em camelCase representam o significado e ficam estáveis se a redação mudar. DevSee e DevLogs conservam a grafia de marca.

```ts
const locale = localeFromPath(Astro.url.pathname);
const title = t(locale, "metadata", "title");
const count = formatNumber(locale, 1234.5);
const date = formatDate(locale, new Date("2026-11-30T00:00:00Z"));
```

O detector e a consulta de tradução recorrem ao inglês quando recebem idioma desconhecido. Valide entradas externas com `isLocale` antes de passá-las aos geradores de rota. Para uma chave conhecida, a consulta usa o inglês como reserva. A chave ausente nos dois idiomas provoca erro explícito. O tipo da chave detecta erros de digitação e o carregamento dos dicionários verifica entradas ausentes e vazias no desenvolvimento e no build. Execute `npm run test:i18n` para conferir também a igualdade exata dos conjuntos de chaves. Datas usam UTC por padrão para consistência no build. Opções do Intl permitem selecionar outro fuso ou formato de exibição.

Para acrescentar um idioma, amplie `locales`, registre o dicionário validado em `utils.ts`, disponibilize as entradas Astro das páginas traduzidas e atualize a disponibilidade e os testes. O componente de idioma e os alternates usam o registro central.

## Troca de idioma e artigos

O seletor fornece âncoras na resposta HTML. Em páginas equivalentes, um script aprimora o href com os parâmetros atuais, inclusive repetidos, e fragmentos estáveis autorizados pelo chamador. `queryKeys` restringe parâmetros com significado específico de página. O padrão conserva todos na troca equivalente. Na fundação, os IDs compartilhados são `main-content`, `page-title` e `foundation-check`. Com JavaScript desativado, a âncora continua levando ao documento correspondente. A localização básica independe de cookies, storage, detecção do navegador e hidratação React.

Cada artigo futuro irá compor seu `PageRef` a partir da mesma `translationKey` e do mapa de slugs de entradas publicadas. Exemplos usados nos testes têm destinos distintos nos dois idiomas. Uma contraparte ausente leva à fundação/Home do idioma solicitado e recebe rótulo explícito de tradução indisponível e destino inicial. O fallback descarta o contexto da página anterior. Rascunhos ficam fora de `publishedSlugs`.

## Metadados

BaseLayout renderiza título, descrição e o atributo HTML `lang` (`en` ou `pt-BR`). `localizedSeo` recebe `Astro.site` e um `PageRef`. Quando houver origem de produção HTTPS aprovada e contraparte existente, gerará canonical autorreferente e alternates válidos, com x-default apontando para o inglês se disponível. O domínio segue pendente. O build atual omite esses links absolutos. As referências internas usam noindex e ficam fora da saída estática.

## Navegação do Header e do Footer

O namespace `shell` contém os rótulos de navegação, abertura e fechamento de menu, indisponibilidade, grupos, seletores de idioma e créditos. Os destinos internos usam as chaves de `navigation` e o registro de publicação. Para disponibilizar uma página nova, implemente a rota e declare os idiomas reais em `src/i18n/routes.ts`. A seção Waitlist possui uma chave de disponibilidade própria em `src/data/navigation.ts`.

O WebsiteLayout repassa a identidade lógica da página, `anchors` e `queryKeys` aos dois seletores. Os IDs `page-top`, `main-content` e `site-footer` são comuns aos layouts. O Header identifica a página exata com `aria-current="page"`. Um artigo usa `location` no item DevLogs quando a seção está disponível. Os seletores do cabeçalho e do rodapé navegam entre as mesmas páginas por âncoras. No catálogo de layouts, alternam entre suas duas prévias de desenvolvimento.

## Home da etapa 05

O namespace `hero` reúne a chamada de status, as duas partes do H1, a descrição e o texto alternativo. A separação entre `lead` e `emphasis` permite escolher o trecho em gradiente em cada língua. As ações continuam no namespace `actions` e a legenda usa `status[product.status]`. A descrição editorial também alimenta os metadados da Home. O teste de paridade percorre as chaves das duas traduções.

## Etapa 11 — Features

O grupo experience contém o título, as chamadas e os parágrafos exclusivos de Features. Os nomes de recursos, textos alternativos, marcos e estados vêm dos grupos existentes. O seletor mantém a página equivalente. Com JavaScript ele também preserva os cinco fragmentos conhecidos.

## Etapa 12 — Roadmap

O grupo path contém os textos do Hero, da visão geral e dos controles do explorador. Os dez nomes e escopos continuam no grupo roadmap. O seletor de idioma reconhece os dez fragmentos. Com scripting desativado, o link estático abre a página equivalente.

## Etapa 13 — DevLogs e artigos

As traduções de artigos compartilham number e translationKey. Cada slug pertence a um idioma e cada versão recebe aprovação individual. O seletor usa as traduções disponíveis e oferece a Home localizada na ausência de equivalente. Os rótulos de busca, ordenação, cópia, compartilhamento, sumário e estados vazios ficam no grupo editor.

## Etapa 14 — Changelog

O grupo `changelog` dos dicionários concentra a interface do Release Center. A estrutura de dados exige título, resumo e cada item de alteração nos dois idiomas. Identificadores de versão e fragmentos são compartilhados. Datas de calendário usam o formatador UTC do projeto. A troca de idioma preserva o fragmento elegível com JavaScript e oferece a rota equivalente em HTML.

## Etapa 15 — Sobre

O grupo `institution` guarda a nova narrativa de `/about` e `/pt-br/about`. Públicos, alternativas das imagens, criadores, status, navegação e Waitlist usam suas traduções compartilhadas. Os fragmentos de seção são equivalentes nos dois idiomas. Os novos textos e a tradução dos títulos institucionais aguardam aprovação.

## Etapa 16 — Documentação legal e 404

O modelo legal mantém textos EN e PT-BR no mesmo registro e compartilha identificadores de seção. A troca de idioma preserva âncoras conhecidas com JavaScript. O 404 usa o idioma do caminho em desenvolvimento. Na prévia estática, o seletor oferece explicitamente o documento de erro equivalente.
