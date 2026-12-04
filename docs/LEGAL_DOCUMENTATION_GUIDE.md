# Guia da documentação legal

A Política de Privacidade e os Termos de Uso abrangem o site informativo e a Waitlist. As duas rotas de cada documento usam o mesmo template, sumário nativo e identificadores de seção. O texto de cada seção tem versões EN e PT-BR no mesmo registro estruturado em `src/data/legal.ts`. Traduza o sentido e preserve o ID para manter links e âncoras existentes.

| Estado | Uso |
| --- | --- |
| `draft` | Rascunho interno |
| `underReview` | Informações factuais enquanto o documento definitivo é preparado |
| `approved` | Texto aprovado aguardando vigência e ativação |
| `effective` | Documento aprovado, versionado e com vigência confirmada |

A seleção pública usa `visibleDocument`. Um candidato só substitui os fatos quando está em vigor, com versão, referência de aprovação e data válida. O template mostra a data de vigência e, se registrada, a última atualização. A referência interna nunca aparece no HTML. As páginas provisórias recebem noindex.

## Revisão e publicação

1. Compare as operações reais do site com o [registro de decisões pendentes](LEGAL_DEPENDENCIES.md). Atualize o inventário antes de escrever sobre uma nova coleta, fornecedor ou finalidade.
2. Rode `npm run dev`. Acesse `/legal-preview/privacy` e `/legal-preview/terms`, com o prefixo `/pt-br` quando necessário. Use `/legal-preview/examples/approved` e `/legal-preview/examples/effective` para verificar a apresentação com exemplos fictícios. Os textos internos ficam em `src/dev/legal-topics.ts`.
3. Revise o conteúdo e a equivalência dos idiomas. Registre a referência da aprovação e sua versão. Quando a data de vigência confirmada chegar, passe o registro revisado para a seleção pública como `effective`. Preserve versões e decisões no histórico do repositório. Use data de atualização apenas para uma alteração identificável.
4. Valide os links do Footer e da Waitlist, os fragmentos nos dois idiomas, o estado editorial e o build. `npm run test:legal` usa os arquivos do build. A ativação de documentos e a abertura de inscrições são decisões independentes. As inscrições exigem a aprovação legal e a validação do fluxo real.
