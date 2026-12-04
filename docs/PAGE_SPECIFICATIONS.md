# Page specifications — approved visual plan

Aprovados os layouts e headlines listados abaixo. Supporting copy em inglês conforme propostas de planejamento, passível de revisão editorial EN/PT-BR; slogan oficial inalterado. Sem imagens de referência genéricas em produção. Header/Footer compartilhados. IDs de âncora estáveis. Mobile acessível, sem scroll trap.

## Home `/` — 11 seções
| # | Seção | Direção / conteúdo |
|---|---|---|
| 1 | Header | Floating Glass Navigation sticky; logo, Home/Features/Roadmap/DevLogs/Changelog/About, EN/PT, Join the waitlist, menu mobile |
| 2 | Hero | Immersive Experience C; BUILDING IN PUBLIC · V0.1; **See what devs build.**; “A social app for developers and makers to discover projects, share code, and follow real building journeys.”; texto esquerda, phone Home Feed direita + cards; Join the waitlist → #waitlist, Watch the film → modal, View the roadmap → /roadmap |
| 3 | Brand Film | THE OFFICIAL BRAND FILM; **This is DevSee.**; “Every project starts somewhere. This is where our journey begins.”; DevSee — The Beginning; Brand Film · v0.1; player comum modal/seção, poster e fontes por viewport |
| 4 | About | A Community of Builders B; WHY WE’RE BUILDING DEVSEE; **Great things are built together.**; “From your first line of code to your next big idea, DevSee is a place to share the journey.”; Developers purple, Makers blue, Learners mint; “Different skills. Different ideas. One community.”; link /about |
| 5 | Core Features | THE DEVSEE EXPERIENCE; **More than just a feed.**; Bento 6 cards (Projects e DevLogs prioritários, Code Sharing, Social Feed, Explore, Community); “Everything you need to discover, share, and document your building journey.”; protótipo explícito; /features |
| 6 | App Showcase | Scroll-driven Experience C; A CLOSER LOOK; **Take a look inside.**; “Explore our first UI prototype and get a glimpse of what we’re building.”; sticky phone e 6 telas reais: Home Feed, Explore, Code Sharing, Projects, DevLogs, Profile; tabs mobile; sem download |
| 7 | Building in Public | Behind the Build B; BUILDING IN PUBLIC; **The story behind the build.**; “We’re sharing the ideas, decisions, challenges, and milestones behind DevSee. Follow our journey from the first prototype to the public release.”; destaque + menores somente published; /devlogs |
| 8 | Roadmap Preview | Connected Milestones A; THE ROAD AHEAD; **What’s next for DevSee?**; “From our first prototype to a thriving community of builders. Explore where we are, what’s next, and where we’re heading.”; v0.1–v0.4, horizontal desktop/vertical mobile, seleção detalhes; /roadmap |
| 9 | Meet the Creators | Vision & Execution C; BEHIND DEVSEE; **Behind every great idea.**; “DevSee starts with a simple vision: creating a space where builders can share their journey. Meet who’s bringing that vision to life.”; fundador @oliveiraslr + WebNest @webnest.br (mesmo fundador); símbolo neutro para o papel do fundador e identidade oficial WebNest; /about e WebNest |
| 10 | Waitlist | The Beginning of Something Bigger C; THE NEXT CHAPTER; **The future starts with builders.**; e-mail + consentimento; interesses opcionais após inscrição; updates e possíveis convites beta; sem garantia; #waitlist |
| 11 | Footer | Structured Brand Footer B; marca/slogan; Product (Features, Roadmap, Changelog, Waitlist), Company (About, DevLogs, WebNest), Legal (Privacy, Terms); Instagram confirmado; versão App central; EN/PT; créditos; copyright dinâmico; back to top |

## Features `/features` — Product Experience C
DESIGNED FOR BUILDERS; **Your projects. Your code. Your journey.** “Discover a new way to share what you build, document your progress, and connect with people who share your curiosity.” Hero concisa, navegação secundária sticky por âncora/scroll, Projects (Give your ideas a place to grow.), DevLogs (Every step tells a story.), Code Sharing (Let your code tell a story.), Discover (Find your next inspiration.), Community (Build alongside curious minds.). Destaque Projects/DevLogs, demonstrações reais, grid complementar. Mostrar status/versão planejada de cada feature (auth/profile v0.2; posts/feed/code v0.3; projects/devlogs v0.4; social v0.5; advanced discovery v0.6). Diferenciar UI existente de backend planejado. CTA waitlist compacto + roadmap. MyGarden apenas se material real e autorizado.

## Roadmap `/roadmap` — Interactive Product Roadmap C
THE ROAD AHEAD; **The future is being built.** “Explore our vision for DevSee, follow our progress, and discover what’s coming next.” Hero The Path Forward, Overview (current v0.1 UI Prototype, next v0.2 Identity, Building in Public, target v1.0), timeline global, Version Explorer com detalhes e links #v0.4 etc., princípios, community feedback com CTA Waitlist e DevLogs. Sem votos, datas públicas, percentuais ou promessas. Desktop timeline horizontal e menu/visão detalhe; mobile vertical/seletor. Dados compartilhados com Features/Home/Footer/Changelog.

| Marco | Nome | Escopo planejado / realizado |
|---|---|---|
| v0.1 | The Beginning | UI prototype concluído: design system, telas, navegação, dados locais |
| v0.2 | Identity | Up next: auth, perfis, Supabase, onboarding |
| v0.3 | Share | Posts, snippets, feed, mídias |
| v0.4 | Build | Projetos, páginas, DevLogs, milestones |
| v0.5 | Connect | Follow, likes/comments, notificações, salvos |
| v0.6 | Discover | Busca avançada, filtros, discovery, recomendações |
| v0.7 | Trust | Report, moderação, privacidade, revisão segurança |
| v0.8 | Refine | Performance, acessibilidade, UX, correções |
| v0.9 | Early Access | Beta fechado, feedback, estabilidade |
| v1.0 | The Launch | Primeira versão pública estável, suporte |

Escopos futuros sujeitos a mudança. Segurança/privacidade/acessibilidade desde início, não apenas v0.7/v0.8.

## DevLogs `/devlogs` — Editorial Development Journal B
THE DEVSEE JOURNAL; **Every build has a story.** “Explore the ideas, decisions, challenges, and milestones behind DevSee. We’re sharing the journey, not just the result.” Hero compacta, Featured DevLog com capa real, busca local, filtros por categoria, ordenação newest/oldest, grid 3 desktop / 1 mobile e empty state/reset. CTA compacto. Categorias Concept, Design, Development, Motion Design, Announcements, Experiments. Não publicar drafts, métricas, datas ou autores inventados. Ver CONTENT_GUIDELINES.

## DevLog Article `/devlogs/:slug` — Immersive Editorial C
Template dinâmico MDX; título próprio, breadcrumb, categoria/ID/marco, autor confirmado, data real e tempo de leitura calculado, capa 16:9. Artigo largura ~720px com sumário sticky e links de âncora, seção ativa, reading progress abaixo do header, mobile sumário recolhível; esconder sumário em artigos curtos. Componentes MDX: quote, callout, code copy/highlight, figure/alt/caption, gallery/zoom, comparison, video, table, palette, timeline, link. Tags, autor, share (copy link, LinkedIn, WhatsApp, native quando disponível), previous/next publicados, related por tags/categoria/versão, CTA waitlist compacto. Sem comentários ou likes. Dados estruturados BlogPosting, OG individual.

## Changelog `/changelog` — Release Center B
PRODUCT EVOLUTION; **Every update moves us forward.** “Explore what’s new, what’s improved, and how DevSee evolves with every release.” Latest milestone, busca, filtros, histórico lateral desktop e seletor mobile, detalhes e grupos Added, Improved, Changed, Fixed, Removed, Security (somente grupos com conteúdo). Related DevLogs e referência ao roadmap, CTA. **Somente App**, não criar seletor App/Website. v0.1 UI Prototype (not publicly released). Versão técnica v0.1.0 só se confirmada no Git. Links estáveis por versão; não criar entradas para versões planejadas; datas e detalhes verificados. Alterações produzidas por análise de Git + revisão humana.

## About `/about` — Purpose, People & Future C
THIS IS DEVSEE; **Built for people who love to build.** “DevSee is being created to bring developers, makers, and learners together through curiosity, creativity, and the joy of building.” Hero com símbolo oficial; Our Story (It started with a simple idea.); The Problem (The result is only part of the story.); Mission & Vision (Make the building journey worth sharing. / A world connected by building.); Our Values (6 conforme overview); Who We Build For (Developers/Makers/Learners); Behind DevSee (Behind every great idea.; fundador @oliveiraslr com símbolo neutro e WebNest @webnest.br com identidade oficial); Building in Public (We’re sharing the journey, not just the result.; links DevLogs/Roadmap/Changelog); Our Future (Our journey is just beginning.; CTA waitlist). Não inventar história, biografia, comunidade ativa ou concorrentes.

## Privacy `/privacy` e Terms `/terms` — Legal Documentation Center B
Template compartilhado: breadcrumb sem rota Legal inexistente, eyebrow TRANSPARENCY & TRUST, título Privacy Policy / Terms of Use, sumário sticky, navegação entre ambos, escopo Website & Waitlist, versão/data efetiva reais, PT/EN, impressão limpa, mobile sumário recolhível. Mint privacy, purple terms. Sem CTA comercial e animação cinematográfica. Textos definitivos pendentes de arquitetura real e revisão jurídica; bloquear publicação de rascunho incompleto. Ver WAITLIST_SPEC e CONTENT_GUIDELINES.

## 404 — DevSee Lost Signal C
ERROR 404 · PAGE NOT FOUND; **We couldn’t see that page.** “The page you’re looking for may have moved or no longer exists. But there’s still plenty to discover.” Logo oficial substitui zero, Searching for Signal. Back to home principal; Explore the roadmap secundário; Features/DevLogs/About como links; Header/Footer; sem formulário. Identificação e navegação disponíveis desde início, mobile empilhado. Noindex e status HTTP 404 real no ambiente publicado; preservar idioma. Sem redirect automático.

## Etapa 10 · Home bilíngue

Após #roadmap-preview, #meet-the-creators apresenta a origem da ideia e a marca que a desenvolve. Header, Hero e Footer usam #waitlist na Home do idioma atual. O visitante encontra o estado de inscrições fechadas. A prévia de estados fica reservada a astro dev.

## Etapa 11 — Features

Projetos e DevLogs abrem a apresentação com espaço maior para texto e telas em lados alternados. Descobrir reúne duas telas e mantém os escopos separados de feed e busca. O convite final leva à lista localizada da Home. O link de roadmap aguarda a etapa 12.

## Etapa 12 — Roadmap

O Hero dispõe os dez marcos em uma linha horizontal ou vertical conforme o espaço do componente. A cronologia detalhada agrupa versão, estado, resumo e escopo em linhas legíveis. O explorador usa links de versão com fragmentos como #v0.4 e oferece acesso às experiências associadas em Features.

## Etapa 13 — DevLogs e artigos

As duas bibliotecas públicas exibem o estado vazio enquanto as pautas aguardam publicação. A biblioteca preenchida e o artigo completo têm prévias exclusivas de desenvolvimento. O sumário passa a uma coluna lateral em janelas de pelo menos 64rem de largura e 36rem de altura.

## Etapa 14 — Changelog

O painel do marco atual tem versão, nome, escopo e status. O histórico vazio informa que as primeiras notas estão em preparação. Com várias versões elegíveis, o índice usa links por versão na lateral em desktop e acima do histórico em telas menores. A página termina com o link localizado para o Roadmap. Busca e filtros adicionais ficam para uma necessidade real do acervo.

## Etapa 15 — Sobre

A Home mantém `#about` e oferece links para `/about` nas seções About e Meet the Creators. A página institucional usa o símbolo transparente oficial na abertura, reserva espaço para a narrativa e o marco atual, apresenta os valores antes das três ilustrações de públicos e encerra com o caminho para a Waitlist da Home.

## Etapa 16 — Documentação legal e 404

Os documentos provisórios exibem fatos e estado Em revisão. O índice alterna entre barra lateral e disclosure nativo. O 404 mantém Home e Roadmap em destaque, com links adicionais de recuperação para Features, DevLogs e Sobre.
