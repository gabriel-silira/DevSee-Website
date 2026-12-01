# Etapa 01 — Fundação do site

Concluída em 30/11/2026. A rota local `/` usa HTML estático do Astro, um layout com idioma e metadados configuráveis, CSS global e uma ilha React para testar interação por mouse e teclado. A página e o contador são temporários. Removê-los quando começar a implementação da Home.

## Git e ambiente

Raiz do repositório independente: `C:/Users/gabsi/OneDrive/Área de Trabalho/DevSee/devsee-website`. Antes de inicializar, a raiz Git era DevSee, a pasta do site era não rastreada e não continha metadados Git próprios. O comando `git init -b main .` criou o repositório local. Índice vazio, zero commits e zero remotos. No repositório pai, o resumo antes e depois indicou 211 exclusões preexistentes na árvore de trabalho e três entradas não rastreadas, incluindo o diretório do site. Nenhum arquivo do site está no índice do pai. Não foi necessário editar o Git pai.

Windows NT 10.0.26200, Node 24.19.0, npm 12.2.3 e Git 2.51.0.windows.1.

## Dependências diretas verificadas com npm ls

| Pacote | Versão instalada |
| --- | --- |
| astro | 7.4.13 |
| @astrojs/react | 7.1.9 |
| react e react-dom | 19.3.1 |
| typescript | 6.0.3 |
| @types/react | 19.3.3 |
| @types/react-dom | 19.3.0 |
| @astrojs/check | 0.9.12 |
| tailwindcss e @tailwindcss/vite | 4.3.5 |
| eslint | 10.16.0 |
| @eslint/js | 10.0.1 |
| eslint-plugin-astro | 3.2.3 |
| typescript-eslint | 8.74.0 |
| prettier | 3.10.1 |
| prettier-plugin-astro | 1.1.2 |

O lockfile registra as versões resolvidas. TypeScript 6.0 atende às faixas de compatibilidade declaradas por @astrojs/check e typescript-eslint. O alias `@/*` corresponde a `src/*` e foi exercitado nos imports de layout, componente e CSS. O Astro gera os tipos em `.astro/types.d.ts`. A integração React usa `client:load` apenas no botão de verificação. Tailwind usa o plugin oficial para Vite e o Preflight para normalização. [React no Astro](https://docs.astro.build/en/guides/integrations-guide/react/) · [Tailwind para Astro](https://tailwindcss.com/docs/installation/framework-guides/astro)

## Estrutura resultante

```text
devsee-website/
├── .git/                          (metadados locais)
├── .gitignore, .prettierignore, .prettierrc.json
├── AGENTS.md, README.md
├── astro.config.mjs, eslint.config.mjs, tsconfig.json
├── package.json, package-lock.json
├── assets-originals/{photography,screenshots/v0.1}/
├── assets-review/                  (inclui screenshots/v0.1/)
├── docs/
├── prompts/
├── public/{brand,posters,videos}/
└── src/
    ├── assets/{images,screenshots/v0.1}/
    ├── components/FoundationCheck.tsx
    ├── layouts/BaseLayout.astro
    ├── pages/index.astro
    └── styles/global.css
```

Diretórios gerados localmente e ignorados pelo Git: `.astro/`, `node_modules/` e `dist/`.

## Arquivos da etapa

Criados: `.gitignore`, `.prettierignore`, `.prettierrc.json`, `astro.config.mjs`, `tsconfig.json`, `eslint.config.mjs`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/components/FoundationCheck.tsx`, `src/pages/index.astro`, `package.json`, `package-lock.json`, `docs/STAGE_01_REPORT.md`.

Atualizados: `README.md`, `docs/ARCHITECTURE.md`, `docs/DEVELOPMENT_PROGRESS.md`, `docs/DECISIONS.md` e `prompts/01-foundation.md`.

## Validação técnica

| Verificação | Resultado |
| --- | --- |
| npm run check | Quatro arquivos analisados, zero erros, avisos ou sugestões. |
| npm run lint | ESLint concluiu com código zero. |
| npm run format e npm run format:check | Prettier formatou o código e as configurações da fundação. A verificação passou. |
| npm run build | Uma página estática gerada em dist/index.html. |
| npm run dev | HTTP 200 em http://127.0.0.1:4321/. |
| npm run preview | HTTP 200 em http://127.0.0.1:4322/ com o build estático. |
| Edge em 1440 × 900 e 360 × 800 | Nos dois servidores, a ilha hidratou. Um clique e Enter levaram o contador de 0 a 2. |
| Tailwind e layout | Grid aplicado, título com 60 px no desktop e 36 px no celular, cores computadas #0D1020 e #F5F6FF, sem overflow horizontal nas duas larguras. |
| Console e rede | Nenhum erro de console, exceção de página, requisição falha ou resposta HTTP de erro nos quatro cenários. |
| Integridade de mídia | Todos os 36 SHA-256 conferiram antes e depois com o manifesto da Etapa 00. |

A validação de navegador usou o Edge local em modo headless. A largura móvel foi emulada. Os resultados cobrem a fundação, sem ensaio em aparelho físico ou infraestrutura de testes instalada no projeto. A execução local usa `npm ci` para restaurar o lockfile e `npm run dev` para iniciar. A produção e a hospedagem seguem pendentes. A Etapa 00 e a Etapa 01 estão completas. Progresso de implementação **1/20**. Etapa 02 aguarda aprovação.
