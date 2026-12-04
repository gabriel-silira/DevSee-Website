# Inventário de mídia

A Etapa 00 verificou 36 arquivos de mídia, incluindo oito materiais de revisão. O manifesto registra formato, dimensões, bytes, SHA-256, procedência e uso. [Manifesto de mídia](asset-manifest.csv)

| Grupo | Arquivos | Pasta |
| --- | ---: | --- |
| Originais de marca | 5 | public/brand |
| Brand Film e pôsteres do Starter Pack | 5 | public/videos e public/posters |
| Capturas Flutter Web v0.1.0+1 | 6 WebP + 6 PNG | src/assets/screenshots/v0.1 e assets-originals/screenshots/v0.1 |
| Ilustrações institucionais geradas por IA | 3 WebP + 3 PNG | src/assets/images e assets-originals/photography |
| Revisão interna | 7 variantes de marca + 1 mosaico | assets-review |

Developers, Makers e Learners usam iluminação roxa, azul e menta, respectivamente. As três imagens representam os públicos de forma ilustrativa. A composição de Meet the Creators e Behind DevSee usa símbolo neutro, o handle aprovado e a identidade WebNest, com exclusão de retrato pessoal.

Os três PNGs DevSee em public/brand coincidem com os originais aprovados e com os SHA-256 da especificação do app. O logo do Starter identificado como candidato WebNest é idêntico ao logo original fornecido, presente uma vez no site. O símbolo W coincide com o arquivo original WebNest. O ícone e os logos DevSee recuperados pelo Starter têm hashes próprios e estão em revisão. Os PNGs transparentes gerados podem apresentar resíduos nas bordas, com prioridade para revisar a versão horizontal compacta, o olho isolado e as versões vertical e WebNest. Os três vídeos e dois pôsteres são as edições do Starter Pack. Há edições distintas no projeto Remotion, preservadas no local de origem.

Os WebP das capturas mantêm o hash do manifesto de captura e os PNGs têm 1080 × 2400 px. Para as ilustrações, foram criados WebP qualidade 94 a partir dos PNGs intactos. O registro de captura e o mosaico ficam em assets-review/screenshots/v0.1. Navegadores e dispositivos reais, seleção responsiva e revisão audiovisual final pertencem às próximas etapas.

## Fontes locais da Etapa 02

As três famílias usam os WOFF2 variáveis latinos da distribuição oficial Google Fonts, em estilo normal. Cada binário acompanha a licença SIL Open Font License 1.1 e o aviso de copyright de sua família em `public/fonts/`. O manifesto conserva o registro histórico de pendência da Etapa 00 e acrescenta os seis arquivos verificados com URL de origem, tamanho e SHA-256.

| Família | Arquivo | Peso | Bytes | Licença oficial |
| --- | --- | --- | ---: | --- |
| Sora | `sora-latin.woff2` | 100–800 | 33.652 | [Sora OFL](https://github.com/google/fonts/blob/main/ofl/sora/OFL.txt) |
| Inter | `inter-latin.woff2` | 100–900 | 48.256 | [Inter OFL](https://github.com/google/fonts/blob/main/ofl/inter/OFL.txt) |
| JetBrains Mono | `jetbrains-mono-latin.woff2` | 100–800 | 40.404 | [JetBrains Mono OFL](https://github.com/google/fonts/blob/main/ofl/jetbrainsmono/OFL.txt) |

O FontTools abriu cada WOFF2, leu o eixo `wght` e confirmou entradas na tabela `cmap` para os 132 caracteres testados. A amostra incluiu o ASCII imprimível, acentos do português em caixa alta e baixa, cedilha, ordinais, aspas tipográficas, travessão e reticências. Os três binários somam 122.312 bytes. [Folha de estilos oficial de origem](https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=JetBrains+Mono:wght@100..800&family=Sora:wght@100..800&display=swap)

## Pendências

- Logo compacto transparente
- Símbolo DevSee isolado revisado
- Variantes transparentes de produção
- Favicon
- Apple Touch Icon
- Resoluções web adicionais
- Capas editoriais
- Imagens Open Graph
- Capturas adicionais, se necessárias

## Aplicação provisória na etapa 04

O cabeçalho usa o PNG oficial `public/brand/devsee-app-icon.png`, exibido a 44 × 44 px. O arquivo tem fundo quadrado incorporado. A variante do BrandLogo está em `siteIdentity.headerLogo`, em `src/data/site.ts`. O rodapé usa `public/brand/devsee-horizontal.png` a até 264 × 88 px. O slogan faz parte da arte e do texto alternativo. O ícone compacto mantém o olho legível no cabeçalho, onde o slogan do horizontal ficaria pequeno demais.

A variante compacta transparente continua em revisão visual. O fallback aparece nas capturas. As sete variantes de marca em `assets-review` continuam internas. Os 42 hashes do manifesto foram conferidos e o manifesto permaneceu intacto.

## Etapa 04.1 — Variantes transparentes

A autorização do responsável permitiu publicar cópias idênticas dos quatro PNGs transparentes de `assets-review/`. Os originais, as cópias de revisão e as 42 entradas verificadas anteriormente foram preservados.

| Uso | Arquivo em `public/brand/` | Variante de BrandLogo |
| --- | --- | --- |
| Header desktop e Footer | `devsee-logo-horizontal-transparente.png` | `compact-transparent` |
| Header móvel | `devsee-simbolo-transparente.png` | `symbol-transparent` |
| DevSee vertical para uso futuro | `devsee-logo-vertical-slogan-transparente.png` | `vertical-transparent` |
| Logo WebNest para uso futuro | `webnest-logo-transparente.png` | `webnest-transparent` |
| Símbolo WebNest para uso futuro | `webnest-symbol.png`, original que já tem transparência | `webnest-symbol` |

O horizontal transparente disponível contém o olho e a palavra DevSee. O horizontal com slogan incorporado existe nos originais opacos. O Footer usa o PNG transparente e exibe o slogan oficial como texto inglês uma única vez. A versão horizontal transparente com slogan incorporado segue pendente de fornecimento e aprovação. [Comparação e relatório](STAGE_04_1_REPORT.md)

## Etapa 06 — Brand Film

As três edições e os dois pôsteres foram verificados novamente com FFprobe, leitura das dimensões WebP e SHA-256. As resoluções, tamanhos, codecs e prioridades de reprodução constam no [inventário do filme](STAGE_06_REPORT.md).

## Etapa 07 — About e Core Features

As três ilustrações institucionais geradas por IA em `src/assets/images/` têm 1122 × 1402 px e representam situações de programação, robótica e estudo. Os cards apresentam o quadro completo. As seis capturas de `src/assets/screenshots/v0.1/` têm 1080 × 2400 px. O enquadramento dos trechos do Bento é feito por CSS. Os arquivos de origem mantêm seus hashes.

## Etapa 09 · Tratamento editorial provisório

Não há capas editoriais aprovadas. A ilustração linear de livro aberto em BuildingInPublic é um SVG decorativo embutido exclusivo do estado sem publicações. Desaparece quando há destaque. As marcas, capturas e pôsteres continuam aprovados para os usos existentes. Qualquer seleção como capa requer revisão na etapa 13. Nenhuma mídia externa ou alteração no manifesto. Evidências de navegador em [qa/stage-09](qa/stage-09/).

## Etapa 10 · Home bilíngue

O painel da WebNest usa public/brand/webnest-logo-transparente.png e o convite usa public/brand/devsee-simbolo-transparente.png. Os dois PNGs com alfa têm 1254 × 1254 pixels, dimensões intrínsecas e carregamento tardio nas novas seções. O ícone Lucide de lâmpada identifica o papel do fundador. O manifesto preserva os 46 hashes originais.

## Etapa 13 — DevLogs e artigos

As capas definitivas dos cinco DevLogs estão pendentes. A prévia editorial utiliza o pôster horizontal já inventariado e duas capturas do protótipo. As 46 assinaturas SHA-256 conferem. Capturas e gravações da interface ficam em docs/qa/stage-13.
