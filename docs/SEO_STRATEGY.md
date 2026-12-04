# SEO, AEO, GEO and QA

Objetivo: conteúdo indexável, claro e fiel ao estado do app. HTML semântico pré-renderizado, um H1 adequado, hierarquia, alt text, links internos reais, metadados title/description/OG/Twitter específicos de rota e locale. Canonical absoluta autorreferente por idioma, hreflang en e pt-BR, x-default quando aplicável. Domínio definitivo pendente; não publicar canonical fictícia. Sitemap XML com rotas indexáveis publicadas e alternates quando implementados; RSS somente artigos published; robots.txt permitir site público e não depender dele para proteger informação. Preview/drafts não indexáveis e não expostos; 404 noindex e HTTP 404 real, sem soft 404. APIs não indexáveis. Não publicar arquivos de docs nem assets de revisão.

Dados estruturados: Organization e WebSite com identidade confirmada; BlogPosting para DevLogs com dados reais; BreadcrumbList somente quando corresponde à navegação. Validar JSON-LD. Não inventar ratings, usuário, datas ou perfis. AEO/GEO: definições claras e fatos verificáveis, conteúdo textual acessível sem JS, informações coerentes entre páginas. `llms.txt` opcional, não garantia de visibilidade. Search Console/Bing Webmaster após domínio/deploy aprovado.

Metas: Lighthouse Performance ≥90; Accessibility/Best Practices/SEO ≥95 (mobile e desktop, ambiente de produção e metodologia registrados); LCP ≤2,5s, INP ≤200ms, CLS ≤0,1 como metas de experiência real, avaliar p75 quando houver tráfego. WCAG 2.2 AA como objetivo, testes automáticos não substituem revisão manual. A partir de 320px, teclado, foco, skip link, contraste, zoom, sem rolagem horizontal, reduced motion, modal com focus trap e restore, mensagens de erro/estado acessíveis. Links e i18n completos, sem erros de console conhecidos.

Mídia: preferir poster WebP, proporção reservada, preload none e selecionar uma edição do vídeo antes de carregar; sem áudio automático. Não baixar ambos os vídeos no load inicial. Lazy load abaixo da dobra, fonts locais licenciadas/subset e font-display swap; imagens dimensionadas. Testar conexões/dispositivos, rota inexistente e artigo inválido com resposta HTTP real. Não prometer notas até executar testes. Sem analytics ou rastreadores não essenciais até aprovação.

## Fundação bilíngue implementada

As páginas iniciais em `/` e `/pt-br/` entregam títulos, descrições e atributos de idioma localizados em HTML estático. `localizedSeo` exige uma origem de produção configurada em `Astro.site` e um caminho disponível. Para cada contraparte real, gera a relação hreflang apropriada. O inglês fornece x-default quando disponível. O build atual omite URLs SEO absolutas enquanto o domínio aguarda aprovação. As prévias de componentes e tokens ficam fora do build. [Guia de i18n](I18N_GUIDE.md)

## Etapa 11 — Features

Features emite um H1 e título e descrição específicos por idioma. As páginas usam o contrato de rotas publicadas para canonical e hreflang. A emissão absoluta aguarda a configuração do domínio público.

## Etapa 12 — Roadmap

As duas páginas do Roadmap usam WebsiteLayout, o H1 localizado, título Roadmap — DevSee e descrições específicas por idioma. Os metadados absolutos dependem do domínio de produção. Fragmentos identificam versões dentro da mesma página.

## Etapa 13 — DevLogs e artigos

Artigos publicados emitem título, descrição, autor, data e BlogPosting com base no MDX. Com origem HTTPS pública configurada, são emitidos canonical, alternates das traduções publicadas e imagem social absoluta quando há capa aprovada. As prévias locais recebem noindex e ficam fora do build.

## Etapa 14 — Changelog

As rotas oficiais `/changelog` e `/pt-br/changelog` usam títulos e descrições localizados e a política central de canonical e alternates condicionada a um domínio público configurado. As prévias locais de rascunhos e exemplos recebem `noindex` e ficam fora do build.

## Etapa 15 — Sobre

About e Sobre possuem título e descrição localizados, uma H1 e links para páginas implementadas. Usam a política comum de canonical e alternates condicionada ao domínio público. A atribuição pública limita-se aos perfis aprovados. A revisão abrangente de domínio, SEO e compartilhamento continua na etapa 18.

## Etapa 16 — Documentação legal e 404

Documentos legais provisórios e respostas 404 recebem noindex, sem canonical nem alternates de cabeçalho. A etapa 18 deve incluir no sitemap apenas documentos legais efetivos que estiverem autorizados para indexação. A etapa 20 valida os status HTTP e a apresentação localizada na infraestrutura final.
