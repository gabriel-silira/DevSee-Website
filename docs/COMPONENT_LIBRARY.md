# Biblioteca de componentes

A etapa 03 estabeleceu 22 componentes públicos em `src/components`. Cada linha aponta para sua implementação. As referências executáveis estão em [inglês](http://127.0.0.1:4341/components) e [português](http://127.0.0.1:4341/pt-br/components) no servidor de desenvolvimento.

| Fonte relativa a `src/components/` | Propriedades, variantes e comportamento |
| --- | --- |
| [ui/Button.astro](../src/components/ui/Button.astro) | `variant` primary, secondary, outline ou ghost. `size` sm/md/lg, `fullWidth`, `leading`, `trailing`, `loading`, `disabled`, atributos nativos e slot do rótulo. A ação usa button e aceita `type`. A navegação com `href` usa âncora. No estado indisponível ou carregando, o controle nativo fica desabilitado. |
| [ui/IconButton.astro](../src/components/ui/IconButton.astro) | Mesmo contrato de Button, com `icon` e `label` obrigatórios. O nome acessível descreve a ação. |
| [ui/Icon.astro](../src/components/ui/Icon.astro) | `name`, `size` sm/md/lg (16/20/24 px), `label` e `class`. SVG Lucide estático com traço de 2. `label` identifica ícones informativos. Ícones decorativos ficam ocultos da árvore de acessibilidade. |
| [ui/TextLink.astro](../src/components/ui/TextLink.astro) | `href`, slot de texto, `arrow` left/right/external e atributos de âncora. `target="_blank"` acrescenta aviso localizado, noopener e noreferrer. A altura mínima é o token de alvo. |
| [ui/Card.astro](../src/components/ui/Card.astro) | `surface` default/elevated/glass, `border`, `accent`, `padding` none/compact/card, `radius` sm/md/lg, slot e atributos de div. Coloque ações dentro do card usando links ou botões nativos. |
| [ui/Badge.astro](../src/components/ui/Badge.astro) | `tone` neutral/brand/info/success/warning/error e slot textual. Rótulo estático com cor complementar. |
| [ui/Input.astro](../src/components/ui/Input.astro) | `label`, `type`, `placeholder`, `autocomplete`, `value`, `required`, `optionalLabel`, `hint`, `error`, `disabled`, `id` e atributos de input. Suporta texto, e-mail, senha, busca, URL, telefone, número e campos temporais. |
| [ui/Textarea.astro](../src/components/ui/Textarea.astro) | Campos comuns de formulário, `rows`, `value`, `placeholder` e atributos de textarea. Aceita redimensionamento vertical. |
| [ui/Checkbox.astro](../src/components/ui/Checkbox.astro) | Campos comuns de formulário, `checked`, `name`, `value` e atributos de input. A área clicável inclui o texto do rótulo. |
| [ui/Select.astro](../src/components/ui/Select.astro) | Campos comuns de formulário, `options` com value/label/disabled, `value`, `placeholder` e atributos de select. Use `multiple` com lista de valores para seleção múltipla. |
| [global/Container.astro](../src/components/global/Container.astro) | `size` standard/wide/reading, atributos de div e slot. Limites de 1280/1440/760 px e gutters responsivos da etapa 02. |
| [global/Section.astro](../src/components/global/Section.astro) | `id`, `aria-labelledby`, `size` do container, `space` section/compact, `background` page/surface/ambient e slot. Altura determinada pelo conteúdo. |
| [global/SectionHeading.astro](../src/components/global/SectionHeading.astro) | `heading`, `id`, `level` 1–6, `eyebrow`, `description`, `align` left/center e `gradient`. Escolha o nível segundo a hierarquia do documento. |
| [global/Eyebrow.astro](../src/components/global/Eyebrow.astro) | Slot textual para identificação curta acima de um título. Usa o estilo técnico do tema. |
| [global/Divider.astro](../src/components/global/Divider.astro) | Separador temático nativo `<hr>` com borda decorativa. |
| [global/GradientText.astro](../src/components/global/GradientText.astro) | Slot de texto e `variant` primary/secondary/full. Em cores forçadas usa a cor de texto do sistema. Aplicar sobre fundo escuro e verificar o contraste no tamanho real. |
| [global/VisuallyHidden.astro](../src/components/global/VisuallyHidden.astro) | Slot de texto disponível a tecnologias assistivas. Usado no aviso de abertura de nova aba. |
| [global/SkipLink.astro](../src/components/global/SkipLink.astro) | Primeira ação focável do BaseLayout. Rótulo localizado e destino `#main-content` focalizável por `tabindex="-1"`. |
| [global/BrandLogo.astro](../src/components/global/BrandLogo.astro) | `variant` horizontal/vertical/icon/webnest-logo/webnest-symbol, `width`, `alt`, `loading` e `class`. PNG oficial com dimensões intrínsecas. `alt=""` atende usos decorativos próximos de texto equivalente. |
| [global/VersionBadge.astro](../src/components/global/VersionBadge.astro) | Lê a versão técnica em `src/data/product.ts`. Valor atual `v0.1`. |
| [global/StatusBadge.astro](../src/components/global/StatusBadge.astro) | `status` prototype/completed/next/development/planned/implemented e `locale` opcional. O padrão corresponde ao protótipo atual do app. O dicionário fornece o rótulo visível. |
| [global/LanguageSwitcher.astro](../src/components/global/LanguageSwitcher.astro) | `page`, `anchors`, `queryKeys` e modo `preview` para a referência interna. Indica o idioma atual e expõe as alternativas em âncoras reais. Detalhes no guia de i18n. |

## Composição em Astro

```astro
---
import Section from "@/components/global/Section.astro";
import SectionHeading from "@/components/global/SectionHeading.astro";
import TextLink from "@/components/ui/TextLink.astro";
import Input from "@/components/ui/Input.astro";
---
<Section id="sample" aria-labelledby="sample-title" size="reading">
  <SectionHeading id="sample-title" level={2} heading="Exemplo de campo" />
  <Input label="Título do exemplo" required hint="Use um título curto." />
  <TextLink href="#main-content" arrow="left">Voltar ao conteúdo</TextLink>
</Section>
```

Nas páginas bilíngues, obtenha os rótulos do dicionário antes de passá-los aos componentes. Os campos geram um ID por instância durante a renderização. Um ID explícito deve ser único na página. `FieldFrame.astro`, `field-types.ts` e `field-attributes.ts` compartilham rótulo, indicação de obrigatoriedade, ajuda, erro e associações de acessibilidade. Uma mensagem em `error` ativa `aria-invalid` e inclui seu ID em `aria-describedby` junto da ajuda e das referências fornecidas pelo chamador.

O Astro entrega HTML estático para a biblioteca. As ilhas React recebem apenas propriedades serializáveis e texto já traduzido. Componentes Astro podem ser compostos pelo pai Astro e entregues como filhos estáticos a uma ilha. O contador da fundação é o exemplo de interação hidratada. O catálogo interno usa um pequeno script local para demonstrar cliques nos botões.

Os componentes consomem as classes e variáveis da etapa 02. Os efeitos de vidro são opcionais. Diferencie seleção, carregamento, erro e indisponibilidade com texto, atributos nativos e estado acessível. O desenho de um botão-link ativo preserva navegação, abertura em nova aba e histórico do navegador. [Design System](DESIGN_SYSTEM.md)

## Ícones e arte de marca

`@lucide/astro` 1.84.0 fornece SVG via imports diretos por ícone. Os nomes disponíveis são `arrow-left`, `arrow-right`, `arrow-up-right`, `check`, `chevron-down`, `external-link`, `globe`, `info`, `loader-circle`, `play` e `x`. Acrescente um import e uma entrada no mapa de Icon ao introduzir uma necessidade nova. [Integração oficial](https://lucide.dev/guide/astro)

BrandLogo utiliza somente os cinco PNGs aprovados em `public/brand`. A marca horizontal oficial inclui fundo e slogan. A composição compacta ou transparente ainda requer preparação e aprovação para o futuro Header. [Inventário de assets](ASSET_INVENTORY.md)

## Composição de navegação e layouts

| Componente | Responsabilidade |
| --- | --- |
| `src/layouts/WebsiteLayout.astro` | Compõe Header, conteúdo e Footer. Recebe `title`, `description`, `page`, `anchors` e `queryKeys`. O modo `preview` é usado pelo catálogo interno. |
| `global/header/Header.astro` | Exibe marca, idioma, navegação e CTA. O menu móvel é um disclosure nativo com `details` e `summary`. |
| `global/header/PrimaryNavigation.astro` | Renderiza a mesma lista ordenada em desktop e no painel móvel. |
| `global/NavigationItem.astro` | Resolve ID, rótulo, destino, posição e estado atual. Rotas disponíveis são âncoras e destinos futuros são apresentados como indisponíveis. |
| `global/header/WaitlistCta.astro` | Usa Button com a configuração da seção na Home. A etapa 04 apresenta o estado desabilitado, com cadeado. |
| `global/footer/Footer.astro` | Compõe a marca, os badges do produto, os três grupos de navegação, créditos, idioma e retorno nativo ao topo. |

Os caminhos `global/` acima são relativos a `src/components/`. LanguageSwitcher aceita o rótulo contextual do marco de navegação e o modo de prévia de layouts. O Header e o Footer são HTML estático. [Prévia de composição em português](http://127.0.0.1:4341/pt-br/layouts)

## SmartphoneMockup

Importe `src/components/global/SmartphoneMockup.astro` e passe a captura importada como `src` e a descrição localizada como `alt`. Os metadados da imagem fornecem largura e altura intrínsecas. `size="standard"` limita a moldura a 14rem no celular e 16rem a partir de 48rem. `compact` limita a 13rem. A largura também respeita o espaço disponível. `lighting` ativa a elevação com luz discreta. Use `priority` na imagem principal da Home para carregamento imediato com prioridade alta. O comportamento padrão usa lazy loading. A legenda pertence à figura que usa o mockup.

O TextLink aceita um destino indisponível. Nesse caso, emite um span com semântica de link desabilitado, fora da sequência de Tab. A mesma chamada passa a criar uma âncora quando recebe a URL publicada.

## Etapa 06 — Brand Film

BrandFilm recebe o locale da Home e usa Container e SectionHeading. O play é uma âncora acessível por teclado, inclusive com JavaScript desativado. A reprodução aprimorada transfere o foco ao vídeo nativo. Ao terminar ou falhar, o player volta ao pôster e devolve o foco ao acionador quando o vídeo o detinha.

## Etapa 07 — About e Core Features

AudienceCard recebe um identificador de público e um locale. Resolve a imagem importada, dimensões, texto alternativo e cor do público. FeatureCard recebe um identificador de recurso e um locale. Resolve o ícone decorativo, o recorte da captura real e a hierarquia visual. Ambos usam artigos com H3. Os controles que aparecem nas imagens pertencem à captura do protótipo.

## Etapa 08 — App Showcase

O Showcase reutiliza SmartphoneMockup. O renderizador interno DeviceScreen compartilha dimensões, srcset, qualidade WebP e prioridade entre o Hero, a imagem inicial e as próximas telas. O Hero mantém a API anterior. Na apresentação compacta, seis botões nativos com nomes de tela permitem seleção direta. Em duas colunas, os mesmos botões selecionam o capítulo e o número destaca a posição atual.

## Etapa 09 · Diário e marcos

BuildingInPublic escolhe entre o aviso de ausência de publicações e a composição editorial. DevLogPreview recebe somente uma entrada publicável. A variante featured usa título maior e a coluna principal. A variante de apoio usa divisória e título menor. A imagem é opcional, com dimensões, alt localizado e carregamento tardio.

RoadmapPreview monta uma lista ordenada. MilestoneCard combina VersionBadge (versão explícita ou atual por padrão), StatusBadge e details/summary com a versão no nome acessível. A partir de 64rem disponíveis, quatro colunas compartilham linhas via subgrid para alinhar os controles mesmo com textos de alturas diferentes. Abaixo disso, a sequência é vertical. TextLink segue a disponibilidade de navigationItem.

## Etapa 10 · Home bilíngue

CreatorPanel usa o perfil central, um ícone de função ou BrandLogo e links TextLink na mesma aba. WaitlistSection usa SectionHeading, a marca e WaitlistForm. Input, Checkbox e Button ficam em um fieldset desabilitado com mensagem de disponibilidade, rótulos e descrições associados. A prévia de desenvolvimento usa os mesmos componentes com IDs distintos para cada exemplo.

## Etapa 11 — Features

FeaturesPage usa WebsiteLayout, VersionBadge, StatusBadge, GradientText, Button e TextLink. ExperienceSection resolve cada imagem, texto alternativo e marco a partir de dados tipados. FeatureNavigation usa cinco links de fragmento e indica a localização atual por sublinhado e aria-current.

## Etapa 12 — Roadmap

ThePathForward usa CSS para a geometria, os marcadores e o traço que mantém o gradiente ao fim da animação. VersionExplorer combina links nativos de versão, títulos e badges. Timelines, painéis e visão geral reutilizam os rótulos de marco e os estados existentes.

## Etapa 13 — DevLogs e artigos

Library compõe o cabeçalho editorial, o destaque, os filtros e os cartões. Book é o mesmo desenho do estado vazio da Home. Article reúne o sumário derivado dos títulos MDX, a barra de leitura, o compartilhamento e a navegação editorial. Os componentes Callout, Gallery e Video estão descritos no [guia editorial](EDITORIAL_GUIDE.md).

## Etapa 14 — Changelog

`components/changelog/Page.astro` reúne a abertura, o painel do marco, o índice condicional, a linha do tempo e o estado vazio. `ReleaseEntry.astro` apresenta uma versão com classificação textual, datas verificadas, categorias com ícone decorativo e referências disponíveis. Reutiliza Container, Eyebrow, GradientText, VersionBadge, StatusBadge e TextLink.

## Etapa 15 — Sobre

AboutPage reúne os blocos editoriais de propósito, valores, públicos, criadores, Building in Public e futuro. Reutiliza AudienceCard, CreatorPanel, BrandLogo, VersionBadge, StatusBadge, TextLink e WaitlistCta. Os valores são painéis informativos; somente destinos reais recebem tratamento interativo.

## Etapa 16 — Documentação legal e 404

LegalDocument renderiza o estado, duas apresentações do sumário e a leitura por seções. LegalLinks deriva links da mesma lista que o artigo. Error404Page reutiliza BrandLogo, WebsiteLayout e controles nativos. A animação decorativa é CSS.
