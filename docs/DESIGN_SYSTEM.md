# Design system

## Identidade oficial
| Token | HEX | Uso |
|---|---|---|
| Midnight Navy | #0D1020 | Fundo |
| Neon Purple | #A277FF | CTA e destaque |
| Electric Blue | #568DFF | Destaque secundário |
| Luminous Mint | #58DFB2 | Progresso, confirmação |
| Soft White | #F5F6FF | Texto principal |
| Deep Slate | #1B2035 | Cards |
| Secondary Text | #A8AEC6 | Texto secundário |

Brand gradient Purple → Blue → Mint. Logo: olho geométrico roxo/azul, símbolo </> mint, Dev branco, See gradiente, fundo navy; preservar proporções. Usar assets oficiais, não redesenhar símbolo em SVG aproximado. A logo horizontal disponível contém fundo e tagline; para header compacto, solicitar versão sem fundo/tagline ou usar composição aprovada sem distorcer. Ícone isolado/ favicon pendente. WebNest mantém sua própria identidade.

Tipografia: Sora títulos, Inter texto/UI, JetBrains Mono código e metadados. Fontes locais se licenças e arquivos verificados, fallback de sistema, font-display swap. Títulos responsivos com clamp; corpo editorial 17–18px e line-height 1.75. Evitar texto com contraste baixo e gradientes que prejudiquem leitura.

## Layout (defaults propostos)
Base 4px; grid 12 colunas; containers 1280px padrão / 1440px amplo / 720–760px leitura; seções 96–160px desktop e 56–80px mobile; radius 8/12/24px. Bordas 1px discretas, focus ring alto contraste. Botões primary roxo com texto navy, secondary outline, tertiary link; CTA consistente. Cards Surface, Feature, Status. Componentes: SectionHeading, Button/Link, Card, StatusIndicator, Modal, Input/ConsentCheckbox, Error/Success feedback, LanguageSwitcher, VideoPlayer, Breadcrumb, BackToTop.

Status distinguíveis por texto e cor: Completed mint, Up next/ In development purple, Planned cinza; UI Prototype blue e Implemented mint para features. Não marcar próximos marcos concluídos. Elementos semânticos, contraste WCAG AA, foco visível, teclado e estados disabled/error/loading; alvo confortável ~44px quando viável. Layout a partir de 320px, sem overflow horizontal. Hover apenas enhancement, não acesso obrigatório. Não exibir conteúdo fictício como real.

## Fundação implementada na Etapa 02

A identidade oficial acima orienta as primitivas. O CSS em `src/styles/` é a referência executável. Use os papéis semânticos nos componentes Astro e React. A página de consulta local é `/design-system` durante `npm run dev`.

| Arquivo | Contrato |
| --- | --- |
| `tokens.css` | Paleta, papéis de interface, gradientes, escalas de texto e espaço, dimensões, superfícies e camadas. `@theme static` exporta variáveis também para CSS comum. |
| `typography.css` | Três faces locais com `font-display: swap`, fontes de base e utilitário `editorial-copy`. |
| `utilities.css` | `layout-container`, `layout-wide`, `layout-reading` e `layout-grid`. |
| `motion.css` | Tempos, curvas, utilitários de duração e preferência de movimento reduzido. |
| `global.css` | Imports, caminhos de detecção do Tailwind v4, fundo, primeiro plano, seleção e foco. O Preflight fornece box sizing e mídia fluida. |

### Cores, superfícies e camadas

Os nomes das sete primitivas usam `--color-` seguido do nome oficial em inglês e kebab-case. Os papéis `page`, `surface`, `elevated`, `foreground`, `secondary`, `muted`, `accent`, `accent-secondary`, `highlight` e `on-accent` definem as combinações de leitura. O fundo elevado mistura 97% de Deep Slate com 3% de Soft White.

Use `border` para separadores decorativos, `border-elevated` para delimitar planos e `border-interactive` para a borda que identifica campos e controles. `border-highlight` evidencia a marca. `focus` produz um contorno externo de 3 px com afastamento de 4 px sobre o fundo escuro. `hover`, `active`, `selected` e `disabled` correspondem aos estados de interação. Use rótulo, marca de seleção, semântica nativa ou estado ARIA junto da cor. A altura mínima de controle é `--target-size` (44 px).

`success` usa menta e `info` usa azul. As duas novas cores funcionais, separadas da paleta de marca, são `warning` (#F4C879) e `error` (#FF9EA9). A tabela de contraste do relatório identifica os fundos adequados para cada uma.

Os fundos `bg-brand-primary`, `bg-brand-secondary`, `bg-brand-full` e `bg-ambient` partem das primitivas. Use o ambient sobre navy. Prefira texto sólido para informações essenciais. Ao usar lettering em gradiente, meça a menor razão ao longo dos glifos contra o fundo real, inclusive pontos intermediários. A arte oficial da marca já incorpora seu próprio tratamento.

Raios `rounded-sm/md/lg/xl/pill` equivalem a 8, 12, 24, 32 px e cápsula. A espessura padrão é `--border-width`. Use `shadow-subtle/standard/floating/overlay` conforme a elevação e `shadow-glow-purple/blue/mint` para destaque pontual. O par `bg-glass` e `border-glass-border` aceita `backdrop-blur-glass-sm/lg` (6/14 px). O fundo de sobreposição usa `bg-overlay`. Valide a leitura sobre o conteúdo que aparece por trás de superfícies translúcidas.

A pilha `--layer-*` reserva decoration (0), content (1), elevated (2), sticky (10), navigation (20), dropdown (30), overlay (40), dialog (50) e notification (60). Aplique no mesmo contexto de empilhamento quando a ordem entre elementos for relevante.

### Tipografia

Com a raiz padrão de 16 px, os tamanhos abaixo correspondem às classes `text-*`. A escala fluida usa `clamp()`. Cada papel reúne tamanho, entrelinha, peso e tracking no tema. As famílias são selecionadas por `font-display`, `font-sans` ou `font-mono`.

| Papel | Família de uso | Tamanho, px | Entrelinha | Peso | Tracking |
| --- | --- | ---: | ---: | ---: | --- |
| display | Sora | 48–88 | 1.08 | 600 | -0.055em |
| h1 | Sora | 40–72 | 1.1 | 600 | -0.045em |
| h2 | Sora | 32–56 | 1.15 | 600 | -0.04em |
| h3 | Sora | 24–32 | 1.25 | 600 | -0.025em |
| h4 | Sora | 20–24 | 1.3 | 600 | -0.02em |
| body-lg | Inter | 18–20 | 1.6 | 400 | normal |
| body | Inter | 16 | 1.6 | 400 | normal |
| body-sm | Inter | 14 | 1.5 | 400 | normal |
| caption | Inter | 12 | 1.5 | 400 | .01em |
| eyebrow | JetBrains Mono | 12 | 1.5 | 600 | .09em |
| technical | JetBrains Mono | 13 | 1.55 | 500 | .015em |
| code | JetBrains Mono | 14 | 1.6 | 400 | normal |
| editorial | Inter | 17–18 | 1.75 | 400 | normal |

`editorial-copy` limita a medida a 65ch e separa parágrafos consecutivos por 1em. Preserve quebra natural e altura intrínseca para os dois idiomas. As três famílias são variáveis, em estilo normal, com fallback local Segoe UI/sans-serif ou Consolas/monospace. As licenças, a procedência e a cobertura de caracteres estão no [inventário](ASSET_INVENTORY.md).

### Espaçamento e layout

A unidade `--spacing` vale 0,25rem. A escala `--space-N` e os utilitários numéricos do Tailwind medem N unidades. Os passos de referência são 1, 2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 20, 24, 32 e 40. Use `gap-inline`, `p-component`, `p-card`, `gap-grid`, `py-section`, `gap-layout` e `px-gutter` para expressar intenção. As ligações `@theme inline` consultam o valor semântico no breakpoint corrente.

| Regra | Base | md (768 px) | lg (1024 px) |
| --- | --- | --- | --- |
| Gutter mínimo externo | 20 px | 32 px | 48 px |
| Padding de card / gap do grid | 20 / 16 px | 24 / 24 px | 24 / 24 px |
| Separação de layout | 32 px | 32 px | 64 px |
| Seção | 56–80 px | 56–80 px | 96–160 px |

Os containers centralizados têm largura útil máxima de 1280 px (padrão), 1440 px (amplo) e 760 px (leitura), limitada também pela largura disponível menos dois gutters. O grid usa 12 colunas `minmax(0, 1fr)`. Vale a convenção mobile-first nativa do Tailwind: sm 40rem, md 48rem, lg 64rem, xl 80rem e 2xl 96rem.

### Exemplos de consumo

```astro
<section class="layout-container py-section">
  <h2 class="font-display text-h2 text-foreground">Typography</h2>
  <p class="font-sans text-body text-secondary">Texto de apoio.</p>
</section>
```

```tsx
<code className="font-mono text-code text-highlight">v0.1</code>
```

```css
.specimen {
  background: var(--color-surface);
  border: var(--border-width) solid var(--color-border);
  padding: var(--space-card);
}
```

As classes literais em páginas, componentes, layouts e amostras são detectadas pelo Tailwind. Para futuros diretórios de código, atualize os caminhos `@source`. Os resultados de contraste, variação responsiva e testes no navegador estão no [relatório da etapa](STAGE_02_REPORT.md).

## Componentes que consomem a fundação

A etapa 03 implementa botões, links, ícones, campos, superfícies, badges, marcas e primitivas de layout usando os tokens desta especificação. A biblioteca documenta variantes, estados, exemplos e propriedades. O catálogo de componentes está disponível em inglês e português no servidor de desenvolvimento. [Inventário e API dos componentes](COMPONENT_LIBRARY.md) · [Medições da etapa 03](STAGE_03_REPORT.md)

## Header e Footer implementados

A barra flutuante usa `--color-glass`, `--color-glass-border`, `--blur-glass-sm` e o raio grande. O fundo opaco `--color-surface` é o padrão antes de aplicar o blur via `@supports`. A sombra muda ao sair do topo. O estado de movimento reduzido atribui duração zero à transição. O foco da tecla Tab mantém a cor e o afastamento documentados. O Footer usa o fundo da página, separadores finos e grupos que se reorganizam conforme a largura disponível. [Capturas e medições sobre o vidro renderizado](STAGE_04_REPORT.md)
