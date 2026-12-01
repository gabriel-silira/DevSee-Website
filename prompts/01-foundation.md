# DevSee Website — Stage 01: Project Foundation

## 1. Project context

DevSee is a social application for developers, makers, and learners.

The official website has completed its visual planning, architectural planning, documentation preparation, and asset organization.

Stage 00 — Workspace & Asset Organization has been completed successfully.

Current implementation progress: 0/20.

The workspace contains approved project documentation, original brand assets, institutional imagery, application screenshots, Brand Film videos, and implementation specifications.

Your task is to execute Stage 01 exclusively.

## 2. Approved technology stack

- Astro as the primary framework.
- React for interactive components and islands.
- TypeScript with strict type checking.
- Tailwind CSS and standard CSS for styling.
- Motion and SVG for future animations.
- MDX and Astro Content Collections for future editorial content.
- Astro internationalization for English and Brazilian Portuguese.
- Supabase for future Waitlist integration.
- npm as the package manager.
- Independent Git repositories.
- Hosting provider not yet selected.

Use a static-first architecture.

Do not replace any approved core technology.

## 3. Mandatory documentation review

Before implementing anything, read:

- AGENTS.md
- README.md
- docs/PROJECT_OVERVIEW.md
- docs/ARCHITECTURE.md
- docs/DESIGN_SYSTEM.md
- docs/MOTION_SYSTEM.md
- docs/PAGE_SPECIFICATIONS.md
- docs/ASSET_INVENTORY.md
- docs/CONTENT_GUIDELINES.md
- docs/SEO_STRATEGY.md
- docs/WAITLIST_SPEC.md
- docs/DEVELOPMENT_PROGRESS.md
- docs/DECISIONS.md
- docs/STAGE_00_REPORT.md
- docs/asset-manifest.csv
- prompts/00-workspace-organization.md
- prompts/01-foundation.md

Treat these documents as the project's source of truth.

This prompt supersedes conflicting Stage 01 execution instructions, but does not replace previously approved product and visual specifications.

Do not silently resolve conflicting architectural decisions. Document any unresolved conflicts.

## 4. Workspace and environment verification

Confirm that the current working directory is the DevSee Website workspace.

Stage 00 reported the following environment:

- Operating system: Windows
- Node.js: 24.19.0
- npm: 12.2.3
- Git: 2.51.0

Verify these values again.

Inspect:

- Existing directory structure.
- Available documentation.
- Asset manifest.
- Existing Git repository boundaries.
- Existing application files, if any.
- Existing package and configuration files, if any.

Do not overwrite existing user work.

Do not update global Node.js, npm, Git, or system configurations.

## 5. Independent Git repository

Stage 00 identified that the website directory is currently untracked inside a parent Git repository named DevSee.

The website must have its own independent repository.

Before initializing Git:

1. Identify the current Git root.
2. Confirm that the website directory has no existing independent Git repository.
3. Confirm that the parent repository is not already tracking files inside the website directory.
4. Verify that initializing a nested local repository will not overwrite or interfere with existing Git metadata.

If these conditions are satisfied, initialize an independent local Git repository inside the website directory.

Use main as the initial branch.

Create an appropriate .gitignore.

Exclude, where applicable:

- node_modules/
- dist/
- .astro/
- Coverage reports.
- Temporary build files.
- Local environment files.
- Local logs.
- Operating system artifacts.
- Editor-specific temporary files.
- Local deployment metadata.
- Temporary testing artifacts.

Preserve .env.example if it is created later.

Do not automatically exclude approved production assets.

Do not modify the parent repository, its Git configuration, its .gitignore, or its existing tracked files.

Do not create a remote repository.

Do not configure a GitHub remote.

Do not commit, stage, or push files.

If repository isolation cannot be established safely, report the issue and request approval for any necessary parent repository changes.

## 6. Astro project initialization

Initialize Astro directly inside the existing DevSee Website directory.

Do not create an additional nested application directory.

The workspace already contains important documentation and media assets.

Preserve:

- docs/
- prompts/
- public/
- src/assets/
- assets-originals/
- assets-review/
- AGENTS.md
- Existing README.md content.

Do not use initialization commands that overwrite or remove these files.

If necessary, initialize a temporary Astro scaffold outside the workspace and carefully merge only the required framework files.

Use stable, mutually compatible dependency versions supported by the installed Node.js environment.

Do not blindly select prerelease, beta, or experimental packages.

## 7. Initial dependencies

Install only dependencies necessary for the foundation.

Configure:

- Astro.
- Official Astro React integration.
- React.
- React DOM.
- TypeScript.
- Required React type definitions.
- Tailwind CSS using the integration method appropriate for the installed Astro and Tailwind versions.
- Astro type checking.
- Prettier.
- Astro-compatible Prettier support.
- ESLint with appropriate Astro and TypeScript support.

Verify compatibility using official documentation and package metadata.

Do not install the complete future technology stack prematurely.

The following integrations belong to later stages:

- Supabase.
- Email providers.
- Anti-spam services.
- Advanced animation libraries.
- Three.js.
- MDX content implementation.
- Analytics.
- Deployment adapters.
- Full browser testing infrastructure.

Do not add Redux, React Router, a CMS, or an unnecessary component library.

## 8. Application configuration

Create and configure the necessary foundation files.

Expected files may include:

- package.json
- package-lock.json
- astro.config.mjs
- tsconfig.json
- .gitignore
- ESLint configuration
- Prettier configuration
- src/env.d.ts, if required by the installed toolchain.

Use configuration conventions appropriate for the actual installed versions.

Requirements:

- Strict TypeScript configuration.
- Official Astro React integration.
- Working Tailwind CSS integration.
- Static output by default.
- No hosting-specific adapter.
- No production domain configuration.
- No hardcoded credentials.
- No unnecessary experimental features.
- Consistent formatting.
- Reproducible dependency installation.

Configure useful TypeScript import aliases where appropriate, such as:

- @/components
- @/layouts
- @/assets
- @/data
- @/lib
- @/styles

Ensure the aliases resolve correctly.

## 9. Initial source structure

Create only the directories and files necessary for the current stage.

Recommended foundation structure:

```text
devsee-website/
├── AGENTS.md
├── README.md
├── docs/
├── prompts/
├── public/
├── assets-originals/
├── assets-review/
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── screenshots/v0.1/
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   └── index.astro
│   ├── styles/
│   │   └── global.css
│   └── env.d.ts
├── astro.config.mjs
├── tsconfig.json
├── package.json
├── package-lock.json
└── .gitignore
```

The final structure may vary according to the installed Astro version.

Do not create dozens of empty components or directories.

Future components and routes will be implemented during their corresponding stages.

## 10. Base layout

Create a minimal BaseLayout.astro.

The layout must establish a valid semantic HTML document with:

- HTML document declaration.
- Configurable document language.
- UTF-8 character encoding.
- Responsive viewport metadata.
- Configurable page title.
- Optional page description.
- Global stylesheet.
- Main content slot.
- Accessible semantic document structure.

The base layout must remain intentionally minimal.

Do not implement:

- The official Header.
- The official Footer.
- The floating glass navigation.
- The Hero.
- The Waitlist.
- The complete SEO system.
- The final typography system.
- Final animation behavior.

These elements belong to later stages.

## 11. Foundation development page

Create a temporary index.astro page solely to verify that the application works.

Display:

- DevSee Website.
- Stage 01 — Project Foundation.
- Astro + React + TypeScript.
- A short indication that the website is under development.

Use the approved Midnight Navy background (#0D1020) and Soft White foreground (#F5F6FF) for this temporary page.

Keep the composition minimal.

Do not treat this page as the final Home.

Add one small, accessible React island to verify that React hydration and TypeScript work correctly.

The verification component may contain a simple button with local state.

This component is a temporary development verification tool, not a DevSee product feature.

Document that it must be removed when the actual Home implementation begins.

## 12. Global CSS foundation

Create the minimum global styles required to establish the application foundation.

Include:

- Tailwind integration.
- Box-sizing consistency.
- Basic margin normalization.
- Responsive document behavior.
- Accessible default focus behavior.
- Basic background and foreground colors.

Do not implement the complete approved Design System.

Do not create the final design tokens, button variants, card styles, typography scales, spacing system, gradients, or motion tokens during this stage.

These belong to Stage 02.

## 13. npm scripts

Configure and verify appropriate npm scripts for:

- dev
- build
- preview
- check
- lint
- format
- format:check

Use commands supported by the installed dependencies.

Ensure that npm scripts work correctly on Windows.

Do not introduce unnecessary platform-specific shell dependencies.

Do not claim a test suite exists if no actual tests have been implemented.

## 14. Asset preservation

Preserve all assets validated during Stage 00.

The workspace currently contains:

- 36 media files.
- 19 assets intended for website use.
- 8 review-only media assets.
- Six authentic DevSee v0.1 screenshots.
- Three institutional images.
- Original brand assets.
- Brand Film web editions.
- Video posters.
- Preserved original media.

Do not:

- Recompress existing screenshots.
- Re-encode videos.
- Replace official logos.
- Move review-only assets into production directories.
- Generate new promotional images.
- Add a founder photograph.
- Modify existing image contents.
- Generate fictional application screens.

Check the asset manifest before and after implementation.

Report any unexpected checksum changes.

## 15. Security and scope restrictions

During Stage 01, you MUST NOT:

- Implement the final Home page.
- Implement any internal product page.
- Implement the official Header or Footer.
- Implement the complete Design System.
- Implement internationalized routes.
- Implement the Roadmap animation.
- Implement the Error 404 animation.
- Implement the Waitlist.
- Configure Supabase.
- Create database tables.
- Add authentication.
- Configure email delivery.
- Configure analytics or tracking.
- Select a hosting provider.
- Configure production deployment.
- Publish the website.
- Modify the DevSee Flutter application.
- Modify the DevSee Motion project.
- Add a founder portrait.
- Change previously approved project decisions.
- Start Stage 02 automatically.

Do not introduce secrets or credentials.

## 16. Local validation

After implementation, run:

```bash
npm run check
npm run lint
npm run format:check
npm run build
```

Resolve genuine configuration and foundation issues before completing the stage.

Then start the development server and verify:

- The temporary foundation page loads.
- Astro renders successfully.
- React hydration works.
- The React verification button responds to interaction.
- Tailwind CSS works.
- No unexpected browser console errors occur.
- No network errors prevent page rendering.
- The page remains usable at desktop and mobile viewport widths.

Also verify the production build using the preview server or another suitable local method.

Use an available local browser when possible.

Do not invent browser verification results.

If browser automation or visual inspection is unavailable, report that limitation explicitly.

## 17. Documentation updates

Update relevant documentation without removing approved specifications.

Update:

- README.md
- docs/ARCHITECTURE.md
- docs/DEVELOPMENT_PROGRESS.md
- docs/DECISIONS.md

Record:

- Actual installed dependency versions.
- Configuration decisions.
- Repository initialization status.
- Development commands.
- Build verification results.
- Type-checking results.
- Linting results.
- Known limitations.
- Remaining preparation tasks.

Save this Stage 01 prompt to:

`prompts/01-foundation.md`

Preserve any relevant existing specifications from the previous Stage 01 prompt.

Create:

`docs/STAGE_01_REPORT.md`

Do not mark Stage 02 as started.

## 18. Final report

Write the final report in Brazilian Portuguese.

Include the following sections:

### Implementation summary

Explain what was implemented.

### Git status

Report:

- Website repository root.
- Initial branch.
- Parent repository status.
- Whether an independent local repository was created.
- Whether any commits or remotes exist.
- Any unresolved repository isolation concerns.

### Technology stack

Provide the actual installed package versions.

### Project structure

Display the actual resulting directory tree.

Exclude generated dependency trees such as node_modules/.

### File changes

List all created and modified files.

### Validation results

Report the actual result of:

- Type checking.
- Linting.
- Formatting verification.
- Production build.
- Development server.
- React hydration.
- Tailwind integration.
- Desktop and mobile verification.

### Asset integrity

Confirm whether the original assets and screenshots remain unchanged.

Report unexpected modifications or checksum mismatches.

### Local access

Provide the actual local development URL if the server was successfully started.

### Known limitations

Report any warnings, missing tools, unresolved issues, or incomplete validation.

### Development progress

If all mandatory acceptance criteria have been met:

- Stage 00: Complete.
- Stage 01: Complete.
- Implementation progress: 1/20.
- Stage 02 — Design System & Tokens: Ready for approval.

Otherwise, report Stage 01 as partially complete and explain what remains.

## 19. Acceptance criteria

Stage 01 is complete only when:

- Astro is successfully initialized.
- React integration works.
- TypeScript strict checking is configured.
- Tailwind CSS works.
- The temporary foundation page renders.
- React hydration is verified.
- Required npm scripts are operational.
- Type checking passes.
- Linting passes.
- Formatting verification passes.
- Production build succeeds.
- Existing media assets are preserved.
- The documentation remains consistent.
- Independent Git repository boundaries are established safely.
- No production backend is configured.
- No hosting provider is selected.
- No deployment occurs.
- No Git commits or pushes occur.
- The official Home and internal pages remain unimplemented.

Stop after completing Stage 01.

Do not proceed to Stage 02.

Wait for explicit user approval before continuing.

## Preserved starter guidance

Keep the production 404 check for the hosting stage. Add an environment example only when actual configuration requires it. Preserve the existing workspace and starter documentation.
