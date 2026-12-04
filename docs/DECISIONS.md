# Decision register

## Aprovado pelo usuário
- Astro + React + TypeScript; repositórios independentes; hospedagem a definir posteriormente.
- Home: Immersive Experience; About B; Core Features Bento; Showcase C; Building in Public B; Roadmap Preview A; Meet the Creators C; Waitlist C com headline E; Footer B. Header floating glass e Brand Film responsivo fazem parte do plano consolidado.
- Features C / A; Roadmap C / A + The Path Forward; DevLogs B / A; DevLog Article C; Changelog B / A exclusivamente App (sem seletor App/Website); About C / A; Legal B; 404 C / A + Searching for Signal como parte da proposta aprovada.
- Identidade aprovada e slogan preservados. EN e PT-BR. App v0.1 é UI prototype, não public release.

- Meet the Creators e Behind DevSee usam símbolo neutro para o fundador, @oliveiraslr e identidade oficial WebNest. Retrato pessoal excluído.
- Stage 00 adota public/brand para originais, src/assets para derivados importáveis e assets-review para candidatos.

## Propostas técnicas de referência
Tailwind + CSS, Motion + SVG, MDX, content collections, Lucide, Zod, Shiki, npm, Vitest, Playwright, axe-core. Supabase privado para Waitlist. URLs PT-BR prefixadas; idioma EN na raiz. Metas de qualidade e etapas conforme documentação. Nomes de arquivos, tokens de espaçamento, duração de microinterações e detalhes de implementação podem ser refinados sem mudar o conceito aprovado; registrar ajustes.

## A decidir antes de lançamento
- Hosting, domínio e adapter de produção, custos e limites de distribuição de mídia, redirects/status HTTP.
- Projeto Supabase (separação de dados/ambientes), provider de e-mail (Resend candidato), anti-spam (Turnstile candidato), rate limit persistente.
- Identidade formal do controlador, e-mail de privacidade e remetente, políticas de retenção e menores, transferência internacional, bases legais e revisão jurídica, textos legais EN/PT-BR.
- Assets pendentes: variantes transparentes revisadas, favicon e ícones web, fontes e licenças, capas e OG. Conferir vídeo, áudio e licenças. Não usar candidatos em produção até aprovação.
- Confirmar nome técnico da versão no Git (v0.1 ou v0.1.0), mudanças efetivamente entregues, datas e autores de artigos, status dos próximos marcos.
- Analytics (nenhum rastreamento não essencial por padrão), canais sociais adicionais, textos finais, testes e data real de lançamento.

Não existe autorização para publicar, alterar repositórios remotos ou definir unilateralmente essas pendências.

## Decisões da Etapa 01

O pedido aprovado desta etapa antecipou a integração básica do Tailwind 4 pelo Vite. Os tokens e o design system continuam na Etapa 02. O repositório local do site usa main e permanece independente do app. A página temporária e o contador React serão substituídos quando começar a Home. O lockfile fixa a resolução das dependências, com TypeScript 6.0 compatível com as ferramentas instaladas.

## Decisões de implementação da Etapa 02

Mantivemos as sete cores oficiais e os papéis das três famílias. Entre os valores de partida do prompt e os já registrados no Design System, prevaleceram o container padrão de 1280 px, a grade de 12 colunas, os raios de 8/12/24 px e a leitura editorial a 17–18 px com entrelinha 1,75. O limite de leitura adotado é 760 px, dentro da faixa documentada.

Os novos defaults técnicos incluem gutters de 20/32/48 px, raio adicional de 32 px e cápsula, tokens funcionais de aviso e erro, mistura elevada de 97% Deep Slate, primitivas de elevação e níveis de empilhamento. Escolhemos cinco durações dentro das faixas do Motion System e stagger de 60 ms. As três fontes usam o subconjunto latino variável WOFF2 com licença OFL. A prévia é injetada por comando Astro e mantém as amostras fora da árvore de rotas públicas. [Especificação e exemplos](DESIGN_SYSTEM.md)

## Decisões de implementação da etapa 03

Preservamos as duas línguas aprovadas, a URL como seleção explícita, o design system da etapa 02 e o estado real do produto. São defaults desta implementação o catálogo privado em dois idiomas, os SVGs via imports por ícone de `@lucide/astro`, a política de caminhos com a barra nas raízes e o fallback informado para a Home do idioma solicitado. As âncoras estáticas permitem trocar o idioma sem JavaScript. O aprimoramento de URL conserva parâmetros permitidos e fragmentos compartilhados nas páginas equivalentes.

Os componentes de formulário geram IDs por instância e aceitam IDs explícitos. Os testes de i18n usam o runner do Node já instalado. As datas usam UTC por padrão para builds reproduzíveis. O logo compacto transparente segue pendente de aprovação para o Header. [Resultados e limites de validação](STAGE_03_REPORT.md)

## Decisões da etapa 04

O conceito Floating Glass e a organização do rodapé vieram das especificações aprovadas. Os defaults técnicos desta etapa são o disclosure nativo não modal, a consulta de largura no container da barra (70rem), o painel com rolagem própria em alturas reduzidas e a mudança de sombra observada por IntersectionObserver. Em viewports de até 14rem de altura a barra permanece no fluxo, dando espaço ao conteúdo. O ano do copyright corresponde ao ano UTC do build.

Para preservar a hierarquia planejada, os destinos indisponíveis aparecem com semântica desabilitada e sem URL. A Waitlist aguarda a existência da seção na Home localizada. Os perfis externos e a atribuição usam os endereços expressamente confirmados na etapa. O ícone oficial do app é o fallback temporário do Header. A aprovação visual do logo transparente cabe ao responsável pelo projeto. [Relatório e capturas](STAGE_04_REPORT.md)

## Decisão da etapa 04.1

O responsável autorizou o uso das variantes transparentes existentes. O Header usa o horizontal compacto no desktop e o olho isolado na apresentação móvel. O Footer usa o horizontal transparente com o slogan em texto até existir um horizontal transparente com slogan incorporado. A aprovação visual da composição segue pendente. [Relatório](STAGE_04_1_REPORT.md)

## Decisões da etapa 05

O Hero ocupa duas colunas a partir de 48rem. No celular, texto e ações precedem o smartphone. A legenda de status flutua abaixo da moldura para manter a navegação do aplicativo visível. Os dois contornos e a luz ao redor do aparelho são decorativos e usam CSS.

O filme ganha um destino localizado quando o player acessível existir na etapa 06. A seção deverá funcionar como destino estático e a ação poderá abrir o player compartilhado. A lista de espera usa o registro da seção da etapa 10. O CTA de roadmap aponta para a página completa prevista na etapa 12, conforme a especificação aprovada. A prévia da etapa 09 terá seu próprio lugar na Home. Até a publicação dos destinos, os três controles informam indisponibilidade. [Relatório da etapa](STAGE_05_REPORT.md)

## Etapa 06 — Brand Film

O briefing da etapa 06 definiu navegação nativa para a seção pelo CTA do Hero. Isso substitui a proposta anterior de modal. A edição vertical atende janelas em retrato de até 48rem, com largura visual máxima de 23rem. Após o play, a edição permanece selecionada mesmo em pausa, rotação ou tela cheia. Ao terminar, a próxima sessão usa a condição atual. O MP4 é a primeira escolha pelo tamanho e compatibilidade. O WebM horizontal é alternativa quando o navegador informa não suportar H.264/AAC.

## Etapa 07 — About e Core Features

A grade desktop reserva sete colunas para Projects e cinco para DevLogs, seguidas por quatro cards de três colunas. Tablet usa duas colunas e celular usa uma. Os cards informativos mantêm a leitura na ordem do documento. O destino de “Explore all features” vem de `navigationItem("features", …)` e será ativado pela publicação da página localizada na etapa 11. O destino interno About também permanece reservado para sua futura página.

## Etapa 08 — App Showcase

O modo desktop requer simultaneamente 48rem de largura no componente e 32rem de altura livre abaixo do cabeçalho medido. O telefone fica sticky apenas dentro dos capítulos. O modo compacto usa seleção manual por botões, também disponível em janelas baixas e com ampliação de texto. A estrutura estática oferece um link para cada captura antes da ativação do controlador. A imagem inicial usa lazy loading. As seguintes são solicitadas sob demanda e podem reaproveitar as variantes já carregadas pelo Hero ou Bento.

## Etapa 09 · 03/12/2026

PAGE_SPECIFICATIONS e DEVELOPMENT_PROGRESS exigem apenas artigos publicados na Home. As cinco ideias em CONTENT_GUIDELINES ficam internas. A ilustração temporária, a tradução e a composição vazia são propostas para aprovação. Quando houver publicações, priorizar #001 se disponível no idioma e usar a primeira publicada como alternativa. A prévia de roadmap segue a tabela de escopos mais detalhada da especificação. O estado next mantém o rótulo existente “Próximo”. Os detalhes nativos preservam a seleção sem hidratação. O Hero continua aguardando a página completa do roadmap.

## Etapa 10 · Home bilíngue

Mantivemos a atribuição compartilhada, o texto BEHIND DEVSEE e os oito interesses previstos na especificação. A lâmpada representa a visão do fundador. A arte oficial identifica a marca de desenvolvimento. O destino da lista está ativo e o cadastro aguarda as etapas 16 e 17. A prévia dos estados usa exemplos sintéticos estáticos. A composição visual, os novos textos e a tradução aguardam revisão.

## Etapa 11 — Features

Foram mantidos os títulos aprovados de Code Sharing e Community. A navegação móvel usa links que quebram em linhas. Projetos e DevLogs têm a mesma prioridade. A versão e o estado funcional vêm do roadmap existente. A otimização das três marcas PNG fica registrada para a etapa 19, com dimensões responsivas, derivados WebP transparentes e comparação de fidelidade visual.

## Etapa 12 — Roadmap

Os fragmentos usam as versões da especificação (#v0.1 a #v1.0). Links nativos sustentam o fallback. Durante a seleção aprimorada o histórico e a tradução acompanham a versão e o controle conserva o foco. A abertura é executada uma vez por visita e conserva o gradiente preenchido. A trajetória horizontal muda para vertical em contêineres estreitos e os dez detalhes continuam disponíveis sem JavaScript.

## Etapa 13 — DevLogs e artigos

A biblioteca usa as seis categorias da especificação aprovada. O registro editorial foi migrado para MDX com estado por idioma. O conteúdo aprovado é estático e os filtros consultam o DOM. A ausência de publicações produz um estado vazio localizado. Os exemplos reutilizam o pôster do filme apenas na prévia identificada.

## Etapa 14 — Changelog

O marco público do Roadmap continua `v0.1`. A tag `v0.1.0` e o pacote `0.1.0+1` identificam o protótipo verificado. A publicação do APK não altera a classificação do marco. As primeiras notas ficam em rascunho até aprovação. O site adota um histórico único do aplicativo e navegação por fragmentos nativos.

## Etapa 15 — Sobre

A página institucional combina os fatos verificados do protótipo com textos sobre a intenção do produto. As ilustrações aprovadas representam os três públicos. O fundador mantém a lâmpada abstrata e o perfil confirmado. A WebNest aparece como marca de desenvolvimento do fundador. A página direciona a Roadmap, DevLogs, Changelog e Waitlist sem alterar a disponibilidade editorial ou o cadastro.

## Etapa 16 — Documentação legal e 404

A publicação legal usa fatos em revisão até que exista documento efetivo com versão, aprovação e vigência. O erro 404 preserva a URL desconhecida e a resposta real no fallback Astro. A hospedagem futura precisa selecionar o documento localizado apropriado com status 404.
