# Dependências legais e de operação

Os bloqueios abaixo correspondem à abertura pública da Waitlist e ao lançamento do site com a operação prevista. As decisões de escopo e aplicabilidade devem ser registradas antes da publicação definitiva. O lançamento do aplicativo tem políticas próprias.

| Informação necessária | Fato verificado | Decisão ou evidência pendente | Etapa | Bloqueia cadastro | Bloqueia lançamento |
| --- | --- | --- | --- | --- | --- |
| Controlador e operador do site | Créditos editoriais existem | Confirmar pessoa ou entidade responsável, papéis contratuais e identificação publicável | 17–18 | Sim | Sim |
| Contato de privacidade e jurídico | Há perfis institucionais públicos | Aprovar canal e responsável operacional | 17–18 | Sim | Sim |
| Domínio | Desenvolvimento e build locais | Confirmar domínio, escopo de serviços e URLs oficiais | 18–20 | Sim, para fluxo público | Sim |
| Hospedagem e logs | Astro gera HTML estático | Identificar infraestrutura, logs, acesso, retenção e contratos | 20 | Sim | Sim |
| Supabase e segurança | O cadastro público está desativado | Confirmar região, dados, acesso, cópias, exclusão e resposta a incidentes após aprovar a implementação | 17 | Sim | Sim para a operação prevista |
| Campos, finalidades e bases | E-mail e consentimento aparecem em controles desativados | Aprovar o inventário real, necessidade de campos opcionais e base por finalidade | 17–18 | Sim | Sim para a operação prevista |
| E-mail, confirmação e cancelamento | A interface atual não envia dados nem mensagens | Confirmar fornecedor quando aplicável, confirmação, retirada e descadastro, com validação operacional | 17–18 | Sim | Sim para a operação prevista |
| Retenção e exclusão | Não há armazenamento de inscrições | Definir retenção e procedimentos para inscrições, consentimento, logs e backups | 17–20 | Sim | Sim |
| Solicitações de direitos | Canal e procedimento em aberto | Definir recepção, verificação, atendimento e registro | 17–18 | Sim | Sim |
| Compartilhamento e transferências | Links externos são destinos de navegação | Verificar fluxos, destinatários, localização e mecanismos aplicáveis após selecionar fornecedores | 17–20 | Sim | Sim |
| Crianças e adolescentes | Site informativo e cadastro fechado | Avaliar público servido, idade e medidas aplicáveis | 18 | Sim | Sim, avaliação pendente |
| Cookies e armazenamento | O código atual não grava preferências nem cria cookies | Repetir inventário com cabeçalhos, integrações e hospedagem reais | 17–20 | Sim se houver tratamento relevante | Sim, inventário pendente |
| Materiais e propriedade intelectual | Marcas no manifesto e três licenças OFL no repositório | Confirmar titularidade, permissões e exceções antes de aprovar cláusulas | 18 | Se aplicável aos termos da Waitlist | Sim |
| Jurisdição, limitações e consumo | Site informativo com termos em revisão | Revisar disposições pertinentes ao operador, ao público e às funções reais | 18 | Se aplicável aos termos da Waitlist | Sim |
| Aprovação, versão, vigência e divulgações | Páginas informativas em revisão | Concluir revisão jurídica, aprovar traduções, registrar datas e resolver divulgações aplicáveis | 18–20 | Sim | Sim |

Fontes técnicas do inventário em `src/data/waitlist.ts`, `src/components/home/waitlist/WaitlistForm.astro`, `src/styles/typography.css`, `src/components/home/brand-film/BrandFilm.astro`, `src/data/site.ts` e `public/fonts/*-OFL.txt`. Em produção, o estado fechado desabilita campos e botão, sem elemento form ou manipulador de envio. A prévia usa exemplos sintéticos no servidor de desenvolvimento. As páginas usam mídia e fontes locais. Na revisão do código público, não foram identificadas chamadas de inscrição, analytics ou armazenamento persistente. O leitor de DevLogs contém ações voluntárias de copiar e compartilhar, com publicação editorial ainda fechada.

Referência inicial para a revisão jurídica brasileira. [Texto compilado da LGPD no Planalto](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm)
