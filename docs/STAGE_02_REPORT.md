# Etapa 02 — Design System e tokens

Concluída em 30/11/2026. O site dispõe de uma fundação visual escura compartilhada por Astro, React e Tailwind CSS 4. As sete cores oficiais, as três famílias locais e os tokens responsivos estão disponíveis aos futuros componentes. A página temporária e o contador React da Etapa 01 continuam funcionando.

## Prévia interna

A prévia reúne paleta e papéis semânticos, quatro gradientes, treze papéis tipográficos com textos EN/PT-BR, escala visual de espaçamento, raios, superfícies, bordas, sombras, estados nativos, movimento e grid. Para reproduzir o endereço usado na validação, execute `npm run dev -- --host 127.0.0.1 --port 4331`. [Abrir a prévia local](http://127.0.0.1:4331/design-system)

Capturas da primeira dobra no Edge, em [1440 × 900](qa/stage-02/preview-1440.png) e [360 × 800](qa/stage-02/preview-360.png).

## Inventário de tokens e tipografia

| Fonte | Conteúdo |
| --- | --- |
| `src/styles/tokens.css` | Primitivas e papéis de cor, estados, gradientes, família/tamanho/peso/entrelinha/tracking, espaçamentos, medidas, camadas, superfícies e efeitos. |
| `src/styles/typography.css` | Declarações WOFF2, fallback, fontes de base e ritmo editorial. |
| `src/styles/motion.css` | Tempos de interação, hover e entrada, curvas, stagger e redução de movimento. |
| `src/styles/utilities.css` | Três containers responsivos e grid de 12 colunas. |
| `src/styles/global.css` | Integração Tailwind/Preflight, composição dos módulos e defaults de documento, seleção e foco. |

| Família e uso | Arquivo em `public/fonts` | Eixo wght | Bytes |
| --- | --- | --- | ---: |
| Sora · títulos | `sora-latin.woff2` | 100–800 | 33.652 |
| Inter · texto e UI | `inter-latin.woff2` | 100–900 | 48.256 |
| JetBrains Mono · código e metadados | `jetbrains-mono-latin.woff2` | 100–800 | 40.404 |

As três fontes latinas verticais são servidas pela mesma origem, sob demanda, com `font-display: swap`. Cada uma inclui sua licença SIL OFL 1.1. O FontTools verificou o eixo e 132 caracteres EN/PT-BR nos três arquivos. O Edge registrou as três faces como carregadas e confirmou as famílias efetivamente usadas na renderização dos glifos. [Fontes, licenças e procedência](ASSET_INVENTORY.md) · [Escalas e exemplos de uso](DESIGN_SYSTEM.md)

## Acessibilidade

Razões entre a luminância relativa do texto e do fundo. As cores foram resolvidas no navegador, amostradas em sRGB e calculadas com a fórmula de contraste WCAG. Os valores exibidos são arredondados.

| Texto ou indicador | Page | Surface | Elevated |
| --- | ---: | ---: | ---: |
| Principal | 17,54:1 | 14,95:1 | 13,85:1 |
| Secundário / muted | 8,57:1 | 7,31:1 | 6,77:1 |
| Roxo primário | 5,95:1 | 5,07:1 | 4,70:1 |
| Azul / informação | 5,98:1 | 5,10:1 | 4,72:1 |
| Menta / sucesso / foco | 11,34:1 | 9,67:1 | 8,96:1 |
| Aviso | 12,04:1 | 10,26:1 | 9,50:1 |
| Erro | 9,64:1 | 8,21:1 | 7,61:1 |

O botão com texto navy atingiu 5,95:1 no roxo padrão, 7,16:1 em hover e 4,86:1 pressionado. Sobre o azul, o navy atingiu 5,98:1 e, sobre a menta, 11,34:1. Soft White sobre roxo (2,95:1), azul (2,93:1) ou menta (1,55:1) fica abaixo inclusive do mínimo de 3:1 para texto grande. Use `text-on-accent` nesses preenchimentos. A borda decorativa alcançou apenas 1,65–2,09:1 nos três fundos. Para identificar controles, use `border-interactive`, que mediu 6,77–8,57:1. A primeira mistura de superfície elevada ficou em 4,17:1 com roxo. Ajustamos somente a superfície até chegar a 4,70:1.

Tab percorreu o índice, seleção, campo, botão, link e controle de movimento com contorno sólido de 3 px. As setas alternaram a seleção, o campo recebeu texto, Enter acionou o botão e Espaço alternou o movimento. O controle desabilitado foi pulado. A seleção tem indicador nativo ou texto de estado e `aria-pressed`. O botão mediu 44 px de altura. Com movimento reduzido, a duração passou de 320 ms para 0 ms e o checkbox continuou operável.

## Validação técnica

| Verificação | Resultado observado |
| --- | --- |
| Ambiente | Astro 7.4.13, React 19.3.1, TypeScript 6.0.3 com a configuração strict do Astro e Tailwind CSS 4.3.5 via Vite. |
| `npm run check` | Cinco arquivos, zero erros, avisos ou sugestões. |
| `npm run lint` e `npm run format:check` | ESLint e Prettier terminaram com código zero. |
| `npm run build` | Uma página, `dist/index.html`. |
| Servidor de desenvolvimento | HTTP 200 em `/design-system`. O contador da fundação chegou a 2 por clique e Enter em `/`. |
| `npm run preview` | HTTP 200 em `http://127.0.0.1:4332/`. O contador também chegou a 2. `/design-system` e `/design-system/` responderam 404. O diretório da rota está ausente em `dist`. |
| Tailwind | No CSS de produção foram encontrados `.text-accent`, `.font-mono`, `.text-display`, `.gap-4`, `.rounded-md`, `.shadow-glow-purple`, `.layout-container`, `.bg-brand-full` e `.duration-slow`. |
| Estilos computados | As sete cores coincidiram com a paleta. As amostras usaram três imagens lineares e uma composição radial. A régua preservou os 15 passos de 4 a 160 px inclusive em 320 px. |
| Console e rede | Nenhuma exceção de página, erro de console ou falha inesperada de rede durante os testes de navegação, fontes e interação. |

### Resultados responsivos no Edge

| Viewport, px | Display, px | Container, px | Margem externa efetiva por lado, px | Grupos por linha |
| ---: | ---: | ---: | ---: | ---: |
| 320 | 48 | 280 | 20 | 1 |
| 360 | 48 | 320 | 20 | 1 |
| 768 | 66,4 | 704 | 32 | 2 |
| 1024 | 79,2 | 928 | 48 | 4 |
| 1440 | 88 | 1280 | 80 | 4 |

Os cinco cenários mantiveram 12 trilhas, sem overflow horizontal do documento ou dos textos da escala. Em 1440 px, o limite de 1280 px determinou a margem efetiva de 80 px. As verificações usaram Edge headless com viewports emulados. A cobertura desta etapa se limita às amostras e à página de fundação. Aparelhos físicos, leitores de tela, Safari e Firefox ficaram fora deste ensaio.

## Integridade e arquivos

Os 36 SHA-256 originais conferiram antes e depois da implementação. Os seis novos arquivos de fontes/licenças também conferiram, totalizando 42 entradas verificadas. As capturas de QA ficam na documentação. O prompt salvo coincide byte a byte com o anexo.

| Alteração | Arquivos |
| --- | --- |
| Criados · código | `src/styles/tokens.css`, `src/styles/typography.css`, `src/styles/utilities.css`, `src/styles/motion.css`, `src/dev/design-system.astro` |
| Criados · fontes | `public/fonts/sora-latin.woff2`, `public/fonts/inter-latin.woff2`, `public/fonts/jetbrains-mono-latin.woff2`, `public/fonts/sora-OFL.txt`, `public/fonts/inter-OFL.txt`, `public/fonts/jetbrains-mono-OFL.txt` |
| Criados · registros | `prompts/02-design-system-tokens.md`, `docs/STAGE_02_REPORT.md`, `docs/qa/stage-02/preview-360.png`, `docs/qa/stage-02/preview-1440.png` |
| Modificados · código | `astro.config.mjs`, `src/styles/global.css` |
| Modificados · documentação | `README.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/MOTION_SYSTEM.md`, `docs/ASSET_INVENTORY.md`, `docs/asset-manifest.csv`, `docs/DEVELOPMENT_PROGRESS.md`, `docs/DECISIONS.md` |
| Removidos | Nenhum. |

## Decisões e progresso

Os valores já documentados de 1280 px para o container padrão, 8/12/24 px para os raios principais e 17–18 px para leitura editorial orientaram a implementação. As extensões de escala, as duas cores funcionais, as misturas e os tempos são defaults técnicos registrados. A rota é injetada pelo Astro exclusivamente no comando de desenvolvimento. O trabalho usou o repositório independente existente e manteve o índice Git vazio, sem commits ou remotos. [Registro de decisões](DECISIONS.md)

Etapas 00, 01 e 02 concluídas. Progresso de implementação **2/20**. A Etapa 03 — Componentes globais e i18n — aguarda aprovação explícita.
