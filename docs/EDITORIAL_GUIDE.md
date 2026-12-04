# Guia editorial dos DevLogs

## Criar uma pauta e sua tradução

Comece em `src/content/devlogs/en/` ou `src/content/devlogs/pt-br/`. Cada arquivo MDX representa uma versão localizada. As duas versões compartilham o número e a chave de tradução. Cada idioma pode escolher seu próprio slug. Use números com pelo menos três dígitos entre aspas. Escolha slugs em minúsculas, com letras ASCII, números e hífens.

O exemplo abaixo prepara uma pauta. Substitua o número, a chave, o slug e os textos pelos dados reais.

```yaml
---
number: "006"
translationKey: "chave-estavel"
locale: "pt-br"
slug: "slug-localizado"
title: "Título de trabalho"
description: "Resumo da pauta"
category: "development"
status: "planned"
---
```

| Campo | Uso |
| --- | --- |
| `number`, `translationKey` | Identidade permanente. Preserve o par ao traduzir, revisar ou mudar o título. |
| `locale`, `slug` | Idioma da pasta e endereço local único. Preserve slugs já publicados para manter os links. |
| `title`, `description` | Título e resumo localizados. Alimentam a Home, a biblioteca, a busca e os metadados. |
| `category` | `concept`, `design`, `development`, `motion`, `announcements` ou `experiments`. Os rótulos traduzidos ficam nos dicionários. |
| `tags`, `featured`, `milestoneId` | Tags opcionais, indicação de destaque e vínculo opcional com um ID do roadmap do aplicativo. |
| `authorId` | Use `founder` para a atribuição confirmada a @oliveiraslr ou `devsee` para uma publicação institucional aprovada. |
| `publishedAt`, `updatedAt` | Datas verificadas, no formato `"AAAA-MM-DD"`. O schema valida a cronologia. |
| `cover`, `coverAlt`, `credit` | Caminho relativo a uma imagem editorial aprovada, descrição no idioma do arquivo e crédito quando necessário. Use arte 16:9, preferencialmente WebP de 1600 × 900. |
| `status` | `planned` reserva a pauta. `draft` permite revisar o texto localmente. `published` inclui aquela tradução no build público. |

## Escrever e revisar

O template fornece o H1. Comece o corpo em H2 e use H3 para subtópicos. O Astro gera identificadores para as âncoras. Quando há pelo menos dois títulos H2/H3, o template oferece um sumário. A estimativa de leitura usa aproximadamente 200 palavras por minuto e é omitida para conteúdo vazio.

Use Markdown para parágrafos, listas, tabelas, citações, links e blocos de código com linguagem. Para identificar um arquivo, envolva o bloco em `<figure>` e inclua um `<figcaption>` com o nome. O destaque é gerado no build e o botão de copiar aparece no navegador.

Importe os componentes diretamente no MDX local. Um exemplo concreto está em [projeto.mdx](../src/dev/examples/pt-br/projeto.mdx).

- `Callout` aceita `kind="info"`, `important`, `decision` ou `lesson` e conteúdo no slot.
- `Gallery` aceita `images`, uma lista de objetos com imagem local importada em `src`, descrição em `alt` e legenda em `caption`. Uma imagem produz uma figura individual. Duas ou mais permitem comparação e abertura do original.
- `Video` aceita caminhos locais em `src` e `poster`, legenda em `caption` e transcrição em `transcript`. Forneça `captions` para a faixa VTT e `described` para a edição com audiodescrição quando aplicáveis. Confirme direitos, acessibilidade e descrição do conteúdo antes de aprovar a mídia.

Para revisar um rascunho, use `status: "draft"`, rode `npm run dev` e abra `/journal-preview/<slug>` ou `/pt-br/journal-preview/<slug>`. A biblioteca de revisão agrupa rascunhos e exemplos sintéticos. Os arquivos em `src/dev/examples/` demonstram as interações com datas de teste e um pôster já existente. As rotas de revisão são injetadas exclusivamente pelo servidor de desenvolvimento.

## Publicar, atualizar ou retirar

1. Revise texto, tradução, atribuição e mídias. A aprovação de uma tradução é independente da outra.
2. Preencha a data real de publicação e o autor confirmado, conclua o corpo e marque aquela versão como `published`. O validador verifica campos, unicidade, correspondência entre número e chave e proporção da capa.
3. Rode `npm run check`, `npm run lint`, `npm run format:check`, `npm run test:i18n`, `npm run build` e `npm run test:editorial-build`. Abra `npm run preview` para conferir a rota, os links e a apresentação final.
4. Confira o destaque e a busca na biblioteca e a prévia na Home. O primeiro destaque explícito na ordem de publicação tem prioridade. Na ausência dele, aparece o artigo mais recente. A Home mostra até dois apoios. Datas iguais são desempatadas pelo número do DevLog.
5. Para alterar uma matéria, edite o mesmo MDX, preserve a chave, o número e o slug e registre `updatedAt` quando houver uma revisão publicada. Para retirar uma tradução, volte para `draft` e gere o build novamente. Os links são recalculados. A troca de idioma conduz à Home correspondente quando falta uma tradução publicada.

## Pautas atuais

| DevLog | Assunto | Estado EN e PT-BR |
| --- | --- | --- |
| 001 | A origem da DevSee | Planejado |
| 002 | O desenho da identidade visual | Planejado |
| 003 | A construção do primeiro protótipo | Planejado |
| 004 | A criação do primeiro filme de marca | Planejado |
| 005 | A construção do site | Planejado |

Os textos finais, as datas, a atribuição de cada artigo e as cinco capas aguardam aprovação individual.
