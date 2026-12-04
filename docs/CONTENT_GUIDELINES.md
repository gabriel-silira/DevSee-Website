# Content guidelines

EN como idioma principal; PT-BR equivalente, tradução humana revisada. Tom direto, curioso, honesto; explicar o que existe versus o que queremos construir. Não inventar dados, métricas, datas, usuários, equipe, autores ou release notes. Slogan oficial “See what devs build.”; créditos Founder @oliveiraslr e development brand @webnest.br. Em Meet the Creators e Behind DevSee, usar símbolo neutro para o fundador, o handle aprovado e a identidade oficial WebNest. A exclusão de retrato pessoal foi aprovada.

## DevLogs
5 pautas propostas, não publicadas:
- #001 The beginning of DevSee. — Concept; slug `the-beginning-of-devsee`.
- #002 Designing the DevSee identity. — Design; slug `designing-the-devsee-identity`.
- #003 Building our first prototype. — Development; slug `building-our-first-prototype`.
- #004 Creating our first brand film. — Motion Design; slug `creating-our-first-brand-film`.
- #005 Building the DevSee website. — Development; slug `building-the-devsee-website`, escrever após desenvolvimento.

MDX frontmatter: id, slug, locale, translationKey, title, description, category, tags, milestoneId, authorId, cover (real), ogImage, publishedAt (real, obrigatório para published), updatedAt opcional, featured, status draft/published. Tempo de leitura calculado do texto. Validação de schema, drafts excluídos das rotas/sitemap/RSS, related apenas published. Categorias definidas na página. Capas 1600×900 WebP 16:9; OG 1200×630; Sora, JetBrains Mono, fundo navy e cor de categoria. Capturas reais com alt/legenda, sem dados sensíveis.

## Changelog
App somente. Campos id/version/milestoneId, title, stage, date real, summary, changes por categoria (Added/Improved/Changed/Fixed/Removed/Security), locale, relatedDevLogs, media opcional. Verificar versão com tags/código do app, não assumir v0.1.0. Não inventar entradas. Não divulgar vulnerabilidades não corrigidas, segredos, commits internos ou dados pessoais. Codex pode preparar rascunho das diferenças Git; humano aprova. Versões planejadas só no Roadmap.

## Legal (estrutura proposta, não aconselhamento jurídico final)
Privacy: Introduction; Data Controller; Information We Collect; How We Use Your Data; Legal Basis; Data Storage & Security; Third-Party Services; International Transfers; Cookies & Local Storage; Data Retention; Your Privacy Rights; Children’s Privacy; Policy Updates; Contact.
Terms: Introduction; Scope & Acceptance; Website Usage; Development Status; Waitlist Participation; Beta Access; Intellectual Property; Acceptable Use; Third-Party Links; Availability; Limitations; Changes to Terms; Applicable Law; Contact.
Descrever somente tratamento real; LGPD como referência inicial, avaliar outras leis conforme público/serviços; revisão jurídica antes de publicar. Não inventar controlador, contato, políticas de menores, bases legais, retenção, transferências, cookies ou garantias. Sem exclusão de direitos obrigatórios. EN/PT-BR equivalentes e versão/data de vigência; manter histórico no Git. Não coletar inscrições de produção antes de documentos aprovados.

## Texto compartilhado em inglês e português

As 38 chaves iniciais em `src/i18n/en.ts` e `src/i18n/pt-br.ts` cobrem metadados da fundação, ações, navegação, acessibilidade, validação e status. Mantenha os rótulos das duas línguas na mesma alteração. Identificadores de componentes e variantes podem aparecer literalmente como amostras no catálogo técnico. A versão atual e o identificador de status do app vêm de `src/data/product.ts`, com tradução do status na renderização.

A relação editorial futura usa `translationKey` para agrupar traduções publicadas com slugs próprios. O destino alternativo exige uma entrada efetivamente disponível. A seleção de idioma informa quando encaminha para o início por falta de tradução. [Guia de internacionalização](I18N_GUIDE.md)

## Texto do Hero

O inglês segue literalmente o briefing da etapa 05. Em português, a composição usa “CONSTRUINDO EM PÚBLICO · V0.1”, “Veja o que os devs criam.” e “Uma rede social para desenvolvedores e makers descobrirem projetos, compartilharem código e acompanharem jornadas reais de desenvolvimento.” O destaque recai em “devs criam.”. A descrição localizada da imagem identifica o post do Tiny Rover. Título, descrição, chamada de status e texto alternativo em português seguem para revisão editorial.

Os rótulos de ação já existentes são “Entrar na lista de espera”, “Assistir ao filme” e “Ver o roadmap”. A legenda usa o status do produto e a versão centralizados. A captura mantém o conteúdo original e o Footer conserva o slogan oficial em inglês.

## Etapa 06 — Brand Film

A seção usa “THE OFFICIAL BRAND FILM”, “This is DevSee.” e a descrição aprovada na especificação. As propostas em português são “O FILME DA MARCA”, “Esta é a DevSee.” e “Todo projeto começa em algum lugar. É aqui que começa a nossa jornada.” O título da obra permanece “DevSee — The Beginning”. Play, carregamento e erro usam chaves de film. Os controles nativos seguem o idioma do navegador.

## Etapa 07 — About e Core Features

Os títulos e frases de About e Core Features em inglês seguem a especificação e o briefing. As descrições dos três públicos e dos seis recursos adotam as propostas editoriais. Os textos, títulos de seção, rótulos e descrições alternativas em português seguem para revisão. A frase de encerramento destaca “One community.” e “Uma comunidade.”. As capturas mantêm o idioma original. O rótulo do protótipo usa status e versão centralizados. [Texto bilíngue para revisão](STAGE_07_REPORT.md#revisão-editorial)

## Etapa 08 — App Showcase

O Showcase usa a abertura aprovada “A CLOSER LOOK / Take a look inside.” e a proposta “UM OLHAR MAIS DE PERTO / Conheça a DevSee por dentro.”. O identificador v0.1 acompanha a descrição de protótipo em cada idioma. Os seis textos de capítulo, alternativas às imagens e rótulos de navegação seguem para revisão editorial. As capturas conservam a interface original. [Texto bilíngue](STAGE_08_REPORT.md#revisão-editorial)

## Etapa 09 · Revisão editorial

A regra de publicação da Home prevalece sobre a sugestão de mostrar pautas futuras. As cinco continuam planejadas. #001 é a preferência de destaque, seguida das demais em ordem editorial. Na ausência de artigos, a Home informa “No DevLogs have been published yet.” ou “Ainda não publicamos nenhum DevLog.”. A conclusão do protótipo não publica um artigo. O estado planned pertence ao planejamento, draft fica fora da Home e published exige tradução com destino real e data verificada.

Os títulos e textos de apoio em inglês vêm de PAGE_SPECIFICATIONS. O aviso, as traduções, os resumos e os detalhes de cada marco são propostas para [revisão bilíngue](STAGE_09_REPORT.md). A versão v1.0 permanece um objetivo planejado. Segurança, privacidade e acessibilidade acompanham todas as versões.

## Etapa 10 · Home bilíngue

Os créditos usam os mesmos perfis e verbos que o rodapé. Preservar “Founded by @oliveiraslr” e “Being built by @webnest.br”. WebNest é a marca de desenvolvimento do fundador. A abertura segue BEHIND DEVSEE em inglês e propõe “Conheça os criadores” em português. A descrição dos papéis, o convite e o aviso de inscrições fechadas aguardam aprovação editorial. O texto provisório de consentimento menciona atualizações e possíveis convites beta por e-mail. [Revisão bilíngue](STAGE_10_REPORT.md).

## Etapa 11 — Features

O texto inglês da abertura, os cinco títulos e a hierarquia de Projetos e DevLogs seguem PAGE_SPECIFICATIONS. Os novos parágrafos, a chamada da navegação e as traduções propostas em português aguardam revisão. Os textos situam as seis capturas no protótipo v0.1. O diário de um projeto no app e o futuro diário editorial do site têm públicos e finalidades distintos.

## Etapa 12 — Roadmap

O roadmap comunica a evolução do aplicativo. A descrição de abertura em inglês vem da especificação. As mensagens sobre escopo variável, segurança e privacidade durante o desenvolvimento, convites beta e objetivo de lançamento seguem para revisão, assim como o texto novo em português. O protótipo concluído representa interfaces com dados locais.

## Etapa 13 — DevLogs e artigos

As cinco pautas existem em MDX com estado planned nos dois idiomas. Categorias, campos e fluxo de aprovação estão no [guia editorial](EDITORIAL_GUIDE.md). Os exemplos de desenvolvimento são fictícios, identificados na interface e excluídos da publicação.

## Etapa 14 — Changelog

Cada nota pública do aplicativo exige evidência e aprovação das duas versões linguísticas. Descreva interfaces de demonstração e operações de sessão com seu alcance real. A distribuição do APK do protótipo e o lançamento do produto em produção têm significados distintos. [Procedimento editorial do Changelog](CHANGELOG_GUIDE.md).

## Etapa 15 — Sobre

Na página Sobre, a ideia do produto, o estágio de protótipo, os públicos e os créditos se baseiam no overview e nas evidências das etapas 07, 10 e 14. Missão, visão de futuro, descrição dos valores e novas traduções têm revisão editorial pendente. O exemplo do circuito ilustra uma motivação de design. A narrativa não atribui esse episódio à biografia do fundador. [Registro de conteúdo](STAGE_15_REPORT.md).

## Etapa 16 — Documentação legal e 404

Os fatos do site e da Waitlist aparecem em páginas provisórias. Propostas de cláusulas e lembretes de revisão ficam na prévia de desenvolvimento. Controller, contato, bases, retenção e jurisdição dependem de confirmação. [Registro de dependências](LEGAL_DEPENDENCIES.md).
