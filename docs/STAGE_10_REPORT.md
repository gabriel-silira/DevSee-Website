# Etapa 10 — Criadores e interface da lista de espera

**03/12/2026 · Tecnicamente concluída · Home 11/11 · Site 10/20.** Aguardando aprovação visual e editorial. A etapa 11 depende de autorização.

## Revisão local

| Ambiente | Inglês | Português |
|---|---|---|
| Home em desenvolvimento | [Criadores](http://127.0.0.1:4341/#meet-the-creators) · [Lista](http://127.0.0.1:4341/#waitlist) | [Criadores](http://127.0.0.1:4341/pt-br/#meet-the-creators) · [Lista](http://127.0.0.1:4341/pt-br/#waitlist) |
| Build estático | [Home EN](http://127.0.0.1:4342/) | [Home PT-BR](http://127.0.0.1:4342/pt-br/) |
| Estados de desenvolvimento | [Galeria EN](http://127.0.0.1:4341/waitlist-preview) | [Galeria PT-BR](http://127.0.0.1:4341/pt-br/waitlist-preview) |

A ordem de leitura é Header, Hero, Brand Film, About, Core Features, App Showcase, Building in Public, Roadmap Preview, Meet the Creators, Waitlist e Footer.

## Identidade e conteúdo

O painel da visão apresenta a ideia do fundador e seu perfil público. A lâmpada é um ícone de função. O painel de execução usa a marca de desenvolvimento do próprio fundador. Credenciais, descrições e links vêm dos dicionários e da configuração compartilhada com o rodapé. Os links abrem na mesma aba. [Fundador](https://www.instagram.com/oliveiraslr/) · [Instagram da WebNest](https://www.instagram.com/webnest.br/) · [Site da WebNest](https://webnestbr.vercel.app).

A WebNest usa public/brand/webnest-logo-transparente.png. O convite usa public/brand/devsee-simbolo-transparente.png com alt vazio junto ao título. As marcas preservam alfa, cores e proporções. Nenhuma fotografia ou representação pessoal do fundador foi introduzida.

| Texto | EN | PT-BR para revisão |
|---|---|---|
| Criadores | Behind every great idea. | Por trás de toda grande ideia. |
| Visão e execução | Founded by @oliveiraslr / Being built by @webnest.br | Fundado por @oliveiraslr / Em desenvolvimento por @webnest.br |
| Lista | The future starts with builders. | O futuro começa com quem constrói. |
| Disponibilidade | Waitlist registrations are not open yet. | As inscrições para a lista de espera ainda não estão abertas. |

A revisão inclui o texto de apoio de cada painel, os avisos, os rótulos da galeria e a redação provisória de consentimento nos grupos creators, waitlist, examples e interests dos dicionários. Os painéis se empilham em larguras menores. O convite limita a largura dos campos e admite quebra do texto longo.

## Lista de espera e ações

O Header, o Hero e o Footer levam à lista do idioma atual. O filme está ativo. As páginas completas de recursos, roadmap e DevLogs aguardam, respectivamente, as etapas 11, 12 e 13. As pautas editoriais continuam planejadas.

O formulário visual usa campo de e-mail, mensagem sobre acesso beta, consentimento desmarcado e botão desabilitado. O HTML público não aceita entrada nem contém formulário enviável, endpoint ou nomes de parâmetros. Nenhum e-mail ou interesse é coletado, armazenado ou transmitido. A redação de consentimento e a futura política de privacidade aguardam revisão na etapa 16. A inscrição efetiva exige o fluxo de servidor da etapa 17.

Os doze exemplos estáticos cobrem inscrições fechadas, estado inicial, entrada válida, e-mail inválido, falta de consentimento, envio, pendência, sucesso, duplicidade, falha de conexão, erro inesperado e cancelamento. A duplicidade apresenta a mesma mensagem genérica da pendência. A galeria aceita apenas dados sintéticos predefinidos. Os oito interesses opcionais são web, aplicativos móveis, eletrônica, robótica, jogos, IA, código aberto e outros. Só pertencem à experiência posterior à confirmação.

## Verificação técnica

Passaram npm run check (71 arquivos, zero erros, avisos ou sugestões), npm run lint, npm run format:check, npm run build (duas páginas) e npm run test:i18n (17 testes anteriores e cinco novos). Os adicionais cobrem os créditos e URLs, navegação e cadastro independentes, validação nativa de e-mail e consentimento, paridade dos estados e isolamento de rotas de desenvolvimento.

O Edge local passou em 32 combinações de desenvolvimento/build, EN/PT-BR e 320, 360, 390, 768, 1024, 1280, 1440 e 1920 px. Verificamos foco por teclado, âncoras desobstruídas, rótulos, descrição do consentimento, texto a 200%, quebra de linha e ausência de rolagem horizontal. As âncoras do Header e do Hero funcionaram inclusive com JS desligado e movimento reduzido em 320 e 1440 px. A Home preservou o título principal, navegação do Showcase, roadmap, filme e prioridade da imagem do Hero. A rede não registrou envio de dados nem vídeo antes do play. As prévias funcionaram em desenvolvimento e responderam 404 no build.

## Desempenho

| Medida local | Etapa 09 | Etapa 10 |
|---|---|---|
| LCP na matriz do build | 824–1.212 ms | 868–1.396 ms |
| CLS máximo | 0,0167 | 0,0167 |
| JavaScript adicional das novas seções | 0 bytes | 0 bytes |

Medição em localhost, DPR 1 e um contexto novo por combinação. A maior amostra de LCP subiu 184 ms. A amostragem isolada a 1440 px registrou 992 e 1.080 ms em EN e 940, 972 e 960 ms em PT-BR. Uma leitura EN retornou zero na janela de observação e foi excluída. O elemento observado foi uma imagem. Essas amostras não permitem atribuir a diferença máxima a uma única causa.

A integração acrescentou **uma URL de imagem** ao percurso. Em 390 e 1440 px, o símbolo DevSee já havia transferido 410.329 bytes ao abrir a Home e foi reutilizado na lista. Ao visitar as seções apareceu a requisição da WebNest, com 410.724 bytes transferidos. Os quatro scripts inline da Home somaram 5.488 bytes, incluindo 2.730 do Showcase. Nenhuma ilha ou biblioteca nova.

## Capturas e gravações

| Seção | Desktop 1440 px | Celular 390 px | Celular 320 px |
|---|---|---|---|
| Criadores | [en](qa/stage-10/creators-en-1440.png) · [pt-br](qa/stage-10/creators-pt-br-1440.png) | [en](qa/stage-10/creators-en-390.png) · [pt-br](qa/stage-10/creators-pt-br-390.png) | [en](qa/stage-10/creators-en-320.png) · [pt-br](qa/stage-10/creators-pt-br-320.png) |
| Lista | [en](qa/stage-10/waitlist-en-1440.png) · [pt-br](qa/stage-10/waitlist-pt-br-1440.png) | [en](qa/stage-10/waitlist-en-390.png) · [pt-br](qa/stage-10/waitlist-pt-br-390.png) | [en](qa/stage-10/waitlist-en-320.png) · [pt-br](qa/stage-10/waitlist-pt-br-320.png) |

[Home completa EN](qa/stage-10/home-complete-en.png) · [Home completa PT-BR](qa/stage-10/home-complete-pt-br.png) · [Destino do Hero](qa/stage-10/hero-waitlist-anchor.png) · [Estados EN](qa/stage-10/waitlist-preview-states-en.png) · [Estados PT-BR](qa/stage-10/waitlist-preview-states.png).

As gravações mostram a navegação real pelo Hero e pelo Header, a rolagem da Home e a galeria de estados em desenvolvimento. [Desktop](qa/stage-10/desktop.mp4) · [Celular](qa/stage-10/mobile.mp4) · [Estados](qa/stage-10/states.mp4).

## Integridade e pendências

Conferidos todos os 46 SHA-256 do manifesto. O briefing ficou na pasta prompts ignorada pelo Git. Alterações locais na main do repositório independente, sem stage, commit, push ou deploy.

A aprovação visual e das traduções continua pendente. A acessibilidade audiovisual do filme, Safari, dispositivos físicos e leitores de tela reais ainda exigem validação. O resultado representa testes locais com viewports emulados.
