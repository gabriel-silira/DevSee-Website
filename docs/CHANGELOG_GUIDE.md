# Guia do Changelog do aplicativo

O Release Center documenta mudanças verificáveis no DevSee App. O Roadmap descreve os marcos do produto. O diário editorial explica decisões de desenvolvimento. Registre alterações do site nos relatórios das etapas.

## Verificar uma versão

Leia o CHANGELOG, as notas da versão, a configuração do pacote e o histórico do repositório independente do aplicativo em modo de leitura. Confira a tag e, se houver distribuição de um artefato, os metadados da release correspondente. Registre referências que outra pessoa possa verificar. Um commit, uma pauta ou uma etapa do site não comprova uma alteração entregue no aplicativo.

O registro inicial usa a tag `v0.1.0` (commit `d103684`), `devsee_app/pubspec.yaml` na tag (pacote `0.1.0+1`), o README, o CHANGELOG e `docs/RELEASE_NOTES_V0.1.md` do aplicativo. As fontes descrevem Feed, Explorar, Compartilhamento de código, Projetos, DevLogs e Perfil com dados de demonstração e estado local. O Roadmap chama esse marco de `v0.1`. O GitHub registra o APK ARM64 em 27/11/2026 às 21h30 UTC. Essa data pertence à distribuição do artefato. As datas de conclusão do marco e lançamento em produção seguem em aberto. [Release do protótipo](https://github.com/gabriel-silira/DevSee-App/releases/tag/v0.1.0)

## Preparar as notas

1. Em `src/data/changelog.ts`, acrescente um registro com ID e versão únicos, produto `devsee-app`, referências de evidência, título e resumo nos dois idiomas. Comece com `status: "draft"`. Quando houver associação, use o ID de um marco concluído em `src/data/roadmap.ts`. O painel atual lê o marco diretamente dessa configuração.
2. Escolha a classificação pela finalidade documentada do artefato. Use `internal` para o protótipo de interface e `public` para uma versão do produto cuja disponibilidade pública esteja confirmada. Se houver uma primeira beta ou prévia de desenvolvimento confirmada, estenda o enum, os rótulos EN/PT e os testes nessa ocasião. A classificação do produto, a conclusão do marco e a publicação das notas são decisões independentes.
3. Escreva cada item em inglês e português, indicando o que mudou e o alcance real. Use Added para adições, Improved para melhorias, Changed para mudanças de comportamento, Fixed para correções, Removed para remoções e Security para correções de segurança confirmadas e publicáveis. Omita grupos vazios e detalhes sensíveis.
4. Preencha `releaseDate` ou `milestoneDate` apenas com data documentalmente comprovada, no formato ISO de calendário. As duas aparecem com rótulos distintos. A publicação do texto tem seu próprio histórico de revisão no Git.
5. Para relacionar artigos, adicione suas `translationKey` a `related`. A página resolve o slug no catálogo editorial publicado para o idioma da leitura. Pautas, rascunhos e traduções ausentes ficam fora dos links.
6. Execute `npm run dev`. Confira `/changelog-preview` e `/pt-br/changelog-preview` para revisar os rascunhos. O sufixo `/sample` mostra exclusivamente exemplos fictícios de duas versões, textos longos e seis categorias. As rotas oficiais mostram a seleção aprovada.

## Aprovar, publicar e corrigir

Peça ao responsável pelo produto que confira as evidências, a classificação e os dois textos. Só depois da aprovação altere o status para `published`. A página gera HTML estático durante o build. O índice nativo aparece a partir de duas versões elegíveis, com os mesmos fragmentos nos dois idiomas. Hoje a página apresenta apenas o marco e o estado vazio.

Em uma correção, preserve o ID e o fragmento da versão. Atualize as evidências e os dois idiomas, registre o motivo na revisão e obtenha nova aprovação. Se a informação publicada for incerta, devolva o registro para rascunho até a confirmação. Execute `npm run check`, `npm run lint`, `npm run format:check`, `npm run test:i18n`, `npm run build`, `npm run test:editorial-build` e `npm run test:changelog`. Os testes de saída leem o build recém-gerado.
