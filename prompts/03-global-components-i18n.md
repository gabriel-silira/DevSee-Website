# DevSee Website — Stage 03: Global Components & Internationalization

## 1. Project context

DevSee is a social application for developers, makers, and learners.

The official website is being developed independently using Astro, React, TypeScript, and Tailwind CSS.

Completed milestones:

- Stage 00 — Workspace & Asset Organization.
- Stage 01 — Project Foundation.
- Stage 02 — Design System & Tokens.

Current implementation progress: 2/20.

The technical foundation and the official Design System have been approved.

Your task is to execute Stage 03 exclusively.

## 2. Primary objectives

Implement two foundational systems:

1. A reusable, accessible global component library.
2. A complete internationalization infrastructure supporting English and Brazilian Portuguese.

These systems will be used throughout the Home page, internal pages, navigation, editorial content, and future Waitlist experience.

Do not implement the official website pages yet.

## 3. Required documentation review

Before making changes, read:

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
- docs/DEVELOPMENT_PROGRESS.md
- docs/DECISIONS.md
- docs/STAGE_01_REPORT.md
- docs/STAGE_02_REPORT.md
- docs/asset-manifest.csv
- prompts/02-design-system-tokens.md

Inspect the existing source files, dependency versions, CSS architecture, Tailwind configuration, BaseLayout, development-only Design System preview, and foundation page.

Preserve all approved decisions.

Where this prompt introduces implementation defaults not explicitly defined in the documentation, document them as technical decisions rather than previously approved specifications.

## 4. Preserve the existing Design System

Use the actual tokens implemented during Stage 02.

Official colors:

- Midnight Navy: #0D1020
- Deep Slate: #1B2035
- Neon Purple: #A277FF
- Electric Blue: #568DFF
- Luminous Mint: #58DFB2
- Soft White: #F5F6FF
- Secondary Text: #A8AEC6

Typography:

- Sora for headings.
- Inter for interface and body text.
- JetBrains Mono for technical content.

Preserve the existing:

- Standard container: 1280px.
- Wide container: 1440px.
- Reading container: 760px.
- Twelve-column grid.
- Spacing scale.
- Radius system.
- Semantic color tokens.
- Elevation system.
- Motion tokens.
- Reduced-motion behavior.
- Self-hosted font files.
- Font licenses.
- Keyboard focus styles.

Do not recreate or replace the Design System.

Do not introduce duplicated hardcoded values when an appropriate existing token is available.

## 5. Component architecture

Create a clean and maintainable component architecture.

Recommended structure:

```
src/
├── components/
│   ├── ui/
│   │   ├── Button.astro
│   │   ├── IconButton.astro
│   │   ├── TextLink.astro
│   │   ├── Badge.astro
│   │   ├── Card.astro
│   │   ├── Input.astro
│   │   ├── Textarea.astro
│   │   ├── Checkbox.astro
│   │   ├── Select.astro
│   │   ├── Divider.astro
│   │   └── Icon.astro
│   │
│   └── global/
│       ├── Container.astro
│       ├── Section.astro
│       ├── SectionHeading.astro
│       ├── Eyebrow.astro
│       ├── BrandLogo.astro
│       ├── GradientText.astro
│       ├── VersionBadge.astro
│       ├── StatusBadge.astro
│       ├── LanguageSwitcher.astro
│       ├── VisuallyHidden.astro
│       └── SkipLink.astro
│
├── i18n/
│   ├── config.ts
│   ├── routes.ts
│   ├── utils.ts
│   └── dictionaries/
│       ├── en.ts
│       └── pt-br.ts
│
├── types/
│   └── i18n.ts
│
└── dev/
```

Adapt file names and organization when justified by the existing project architecture.

Do not create empty placeholder components.

Prefer Astro components for static content.

Use React only where genuine client-side state or interaction requires it.

Do not hydrate static components unnecessarily.

## 6. Button component

Implement a reusable button component.

Required variants:

- Primary.
- Secondary.
- Ghost.
- Outline.

Required sizes:

- Small.
- Medium.
- Large.

Support:

- Leading icon.
- Trailing icon.
- Icon-only usage through the dedicated IconButton.
- Full-width layout.
- Disabled state.
- Loading state.
- Native button behavior.
- Navigation links styled as buttons.

Requirements:

- Use native button elements for actions.
- Use anchor elements for navigation.
- Do not create nested interactive elements.
- Preserve keyboard accessibility.
- Provide visible focus states.
- Use existing semantic tokens.
- Respect the established interactive target size.
- Support long localized labels.
- Do not depend on React for static buttons.

When a button represents navigation, preserve normal anchor behavior.

Do not use clickable div elements.

Loading and disabled states must prevent unintended repeated activation where applicable.

## 7. Icon system

Implement a consistent icon system using Lucide icons.

Use an official, compatible Lucide integration if the project does not already contain one.

Install only the required dependency.

Prefer static SVG output when possible.

Requirements:

- Consistent icon sizes.
- Consistent stroke widths.
- Accessible labels for meaningful icons.
- Decorative icons hidden from assistive technologies.
- No unnecessary client-side JavaScript.
- No loading of the entire icon library into the browser.

Lucide icons must not replace the official DevSee or WebNest brand artwork.

Do not introduce additional icon libraries.

## 8. Text links and icon buttons

Implement accessible text links and icon-only buttons.

Support:

- Internal navigation.
- External links.
- Optional directional icons.
- Hover states.
- Focus-visible states.
- Appropriate accessible names.

External links should open normally unless a new tab is explicitly appropriate.

Apply safe relationship attributes when opening new tabs.

Do not communicate link meaning exclusively through an icon or color.

## 9. Card and surface components

Implement a flexible, generic Card component.

Support:

- Default surface.
- Elevated surface.
- Subtle glass surface.
- Optional border.
- Optional accent.
- Configurable padding.
- Configurable radius using approved tokens.
- Content slots.

Interactive cards must use appropriate semantic elements.

Do not make every card clickable.

Do not implement the final Bento Grid, Project cards, DevLog cards, or Roadmap cards.

Those specialized components belong to later stages.

## 10. Badge components

Implement generic Badge, VersionBadge, and StatusBadge components.

Support semantic states such as:

- Neutral.
- Brand.
- Success.
- Warning.
- Error.
- Information.

Support localized development status labels when required.

The current DevSee application milestone remains:

- Version: v0.1.
- Development stage: UI Prototype.

Do not describe the application as publicly released.

Do not introduce unapproved future version statuses.

Do not use color alone to communicate status.

## 11. Form primitives

Implement reusable accessible form components:

- Input.
- Textarea.
- Checkbox.
- Select.

Support:

- Visible labels.
- Required fields.
- Optional fields.
- Helper text.
- Validation errors.
- Disabled states.
- Placeholder text.
- Appropriate autocomplete attributes.
- Native input types.
- Accessible associations between labels, inputs, and descriptions.

Ensure unique IDs when multiple component instances are rendered.

Use aria-invalid and aria-describedby where appropriate.

Validation messages must support both website languages.

Do not implement the actual Waitlist form or connect any form to a backend.

Do not collect or submit personal information during this stage.

## 12. Layout primitives

Implement reusable layout components.

### Container

Support the existing:

- Standard container.
- Wide container.
- Reading container.

Use the Stage 02 layout utilities and responsive gutter tokens.

### Section

Support consistent:

- Vertical spacing.
- Semantic section identifiers.
- Content containers.
- Optional background treatments.

Do not impose fixed heights.

### SectionHeading

Support:

- Optional eyebrow.
- Heading.
- Supporting description.
- Configurable semantic heading level.
- Left or center alignment.
- Optional gradient emphasis.

Maintain a logical heading hierarchy.

### Additional primitives

Implement:

- Eyebrow.
- Divider.
- GradientText.
- VisuallyHidden.
- SkipLink.

Do not create unnecessary abstractions for simple native HTML elements.

## 13. Brand logo component

Implement a reusable BrandLogo component that references the approved existing brand assets.

Support appropriate DevSee horizontal, vertical, and icon variants using the available official files.

Support WebNest branding where required by the approved architecture.

Requirements:

- Preserve original artwork.
- Preserve aspect ratios.
- Provide appropriate alternative text.
- Avoid stretching or distortion.
- Allow configurable display sizes.
- Maintain responsive behavior.

The official original assets remain the source of truth.

Transparent generated variants with unresolved visual artifacts must remain review-only.

Do not promote unapproved logos into production.

Do not recreate, redraw, retouch, or vectorize the logos during this stage.

If the compact transparent logo is not production-ready, document it as a remaining preparation task before Stage 04.

## 14. Internationalization architecture

Implement the official bilingual website infrastructure.

Supported locales:

- en — English.
- pt-br — Brazilian Portuguese.

English is the default locale.

Use Astro's existing internationalization capabilities where appropriate.

Do not introduce React Router or an unnecessary third-party internationalization framework.

The implementation must remain compatible with static output.

Use localized URLs as the authoritative language selection mechanism.

Set the HTML document language correctly:

- English: en.
- Brazilian Portuguese: pt-BR.

Use typed locale definitions and centralized locale configuration.

Ensure that adding future supported languages will not require rewriting the entire architecture.

## 15. Localized routing

Establish a centralized route registry.

Use the following logical route structure unless the approved page specifications define a different localized slug.

| Route | English | Brazilian Portuguese |
|---|---|---|
| Home | / | /pt-br/ |
| Features | /features | /pt-br/features |
| Roadmap | /roadmap | /pt-br/roadmap |
| DevLogs | /devlogs | /pt-br/devlogs |
| DevLog article | /devlogs/:slug | /pt-br/devlogs/:slug |
| Changelog | /changelog | /pt-br/changelog |
| About | /about | /pt-br/about |
| Privacy | /privacy | /pt-br/privacy |
| Terms | /terms | /pt-br/terms |
| Error 404 | Localized error experience | Localized error experience |

Use a consistent trailing-slash policy compatible with the existing Astro configuration.

This route registry is an architectural contract.

Do not create all corresponding pages during Stage 03.

Future routes must be implemented only during their designated stages.

Do not create placeholder public pages for unimplemented features.

Do not expose broken navigation links in the temporary foundation pages.

Ensure support for localized editorial slugs through explicit translation relationships rather than assuming every article shares the same slug.

The 404 experience must eventually preserve the correct HTTP error status.

Do not implement the final 404 page yet.

## 16. Translation dictionaries

Create typed translation dictionaries for English and Brazilian Portuguese.

Organize translations into meaningful namespaces.

Suggested namespaces:

- common
- navigation
- actions
- accessibility
- language
- validation
- status
- metadata

Include translations for shared elements required during upcoming stages:

- Home.
- Features.
- Roadmap.
- DevLogs.
- Changelog.
- About.
- Join the waitlist.
- Watch the film.
- View the roadmap.
- Learn more.
- Back to top.
- Read more.
- Close.
- Loading.
- Required fields.
- Invalid input.
- Development status labels.
- Accessibility labels.

Use the approved content documentation for existing official copy.

Preserve English brand terminology where translation would harm the product identity.

Keep product names such as DevSee and DevLogs consistent.

Do not translate entire future pages prematurely.

Validate matching dictionary keys.

Prevent missing translation keys from appearing as raw identifiers in the public interface.

Define a documented fallback strategy for missing translations.

Missing translations should be detected during development and validation.

## 17. Internationalization utilities

Implement reusable typed utilities for:

- Locale validation.
- Locale detection from pathname.
- Translation lookup.
- Localized route generation.
- Alternate locale lookup.
- Language-switch destination resolution.
- Localized document language.
- Date formatting.
- Number formatting.

Use native Intl APIs where appropriate.

Avoid duplicated locale-specific formatting logic throughout the project.

Do not use browser storage or client-side JavaScript as the primary routing mechanism.

Do not force language redirects based on IP address or browser preferences.

Explicit user language selection must take priority.

## 18. Language Switcher

Implement a reusable LanguageSwitcher component.

Support:

- EN.
- PT-BR.
- Current locale indication.
- Keyboard navigation.
- Accessible labels.
- Responsive presentation.
- Localized equivalent page navigation.

Changing the language should preserve the current logical route whenever an equivalent localized page exists.

Preserve applicable query parameters and hash fragments when they remain meaningful in the destination locale.

For editorial articles, use explicit translation relationships.

If a localized counterpart does not exist, use a documented fallback behavior without presenting an unavailable translation as if it existed.

The language switcher should work with normal browser navigation.

Do not require React hydration for basic language switching.

Do not implement the official Header or its mobile navigation yet.

## 19. Localized foundation verification

Preserve the temporary English foundation page from Stage 01.

Create a minimal Brazilian Portuguese equivalent at:

`/pt-br/`

Both pages must remain temporary development foundation pages.

They should verify:

- Locale resolution.
- Translation dictionaries.
- Correct document language.
- Localized metadata.
- Language switching.
- Shared component rendering.
- Existing React hydration.

Do not implement the official Home design.

Do not remove the Stage 01 React verification component prematurely.

## 20. SEO internationalization foundations

Prepare reusable support for future localized SEO metadata.

Support:

- Localized titles.
- Localized descriptions.
- Canonical URL generation.
- Alternate language relationships.
- hreflang metadata.
- x-default relationships when appropriate.

Do not configure a fictional production domain.

Do not generate canonical URLs that reference localhost in production output.

Do not generate alternate URLs for pages or article translations that do not exist.

When a production site URL has not yet been approved, keep absolute SEO metadata generation conditional and document the limitation.

Do not implement the complete SEO, sitemap, Open Graph, or structured data systems during this stage.

## 21. Development-only component preview

Create a development-only component reference page.

Suggested route:

`/components`

Alternatively, extend the existing development-only Design System preview if that better matches the current architecture.

The reference must be unavailable in production builds.

Display working examples of:

- Button variants and sizes.
- Icon buttons.
- Text links.
- Cards and surfaces.
- Badges and development statuses.
- Form primitives.
- Validation states.
- Section headings.
- Containers.
- Brand logo variants.
- Gradient text.
- Language switching.
- English and Brazilian Portuguese translations.

Use the actual production-ready reusable components.

Do not recreate their styles exclusively for the preview.

The preview is an internal development reference, not a public website page.

Preserve the existing Stage 02 Design System preview.

Do not add a heavy component documentation framework solely for this task.

## 22. Accessibility and performance

Target WCAG 2.2 AA.

Validate:

- Keyboard navigation.
- Visible focus states.
- Logical tab order.
- Accessible names.
- Form label associations.
- Error message associations.
- Native disabled behavior.
- Semantic heading hierarchy.
- Screen reader-compatible status labels.
- Appropriate text and non-text contrast.
- Reduced-motion behavior.
- Interactive target sizes.
- Text enlargement.
- Long Brazilian Portuguese labels.

Ensure that static components do not introduce unnecessary browser JavaScript.

Avoid:

- Excessive React hydration.
- Large component libraries.
- Duplicate styling systems.
- Unnecessary runtime translation dependencies.
- Excessive animation.
- Expensive visual effects without justification.

## 23. Mandatory scope restrictions

During Stage 03, you MUST NOT:

- Implement the official Home.
- Implement the official Header.
- Implement the official Footer.
- Implement mobile navigation.
- Implement the Hero.
- Implement the Brand Film player.
- Implement the App Showcase.
- Implement the Bento Grid.
- Implement the Roadmap animation.
- Implement internal product pages.
- Implement the final legal pages.
- Implement the final 404 experience.
- Implement the Waitlist.
- Configure Supabase.
- Create database tables.
- Configure email delivery.
- Implement authentication.
- Add analytics or tracking.
- Add a personal founder photograph.
- Modify official media assets.
- Select a hosting provider.
- Configure deployment.
- Create Git commits.
- Stage files automatically.
- Create Git remotes.
- Push changes.
- Modify the parent repository.
- Modify the DevSee Flutter application.
- Modify the DevSee Motion project.
- Start Stage 04 automatically.

Focus exclusively on shared components and internationalization.

## 24. Technical validation

Run the existing validation commands:

```
npm run check
npm run lint
npm run format:check
npm run build
```

Resolve genuine issues introduced during Stage 03.

Verify the development server and production preview.

Validate the foundation routes:

- English: /
- Brazilian Portuguese: /pt-br/

Confirm:

- Both routes return successful responses.
- The correct locale is resolved.
- Document language is correct.
- Localized content renders correctly.
- Language switching works in both directions.
- Existing React hydration remains functional.
- Shared components render correctly.
- Translation dictionaries have matching required keys.
- Route utilities resolve localized equivalents correctly.
- Invalid locales are handled safely.
- Missing translation behavior is documented.

Validate responsive behavior at:

- 320px.
- 360px.
- 768px.
- 1024px.
- 1440px.

Inspect browser console and network errors.

Verify keyboard navigation, form states, and reduced-motion behavior.

Verify that development-only preview routes are excluded from production output.

Inspect the resulting client-side JavaScript and document any new runtime dependencies.

Use focused automated checks where practical without introducing the complete future testing infrastructure.

Verify the original media and font checksums against the existing manifest.

Do not invent validation results.

## 25. Documentation

Update the relevant existing documentation:

- README.md
- docs/ARCHITECTURE.md
- docs/DESIGN_SYSTEM.md
- docs/CONTENT_GUIDELINES.md
- docs/SEO_STRATEGY.md
- docs/DEVELOPMENT_PROGRESS.md
- docs/DECISIONS.md

Create:

- docs/COMPONENT_LIBRARY.md
- docs/I18N_GUIDE.md
- docs/STAGE_03_REPORT.md

Save this prompt to:

`prompts/03-global-components-i18n.md`

Document:

- Component inventory.
- Component properties and variants.
- Accessibility requirements.
- Astro and React usage conventions.
- Icon system.
- Component usage examples.
- Locale configuration.
- Route registry.
- Translation dictionary structure.
- Translation key conventions.
- Language-switching behavior.
- Missing translation handling.
- Future localized editorial content support.
- Development preview locations.
- Validation results.
- Remaining limitations.

Preserve previously approved specifications.

## 26. Final report

Write the final report in Brazilian Portuguese.

Include:

### Implementation summary

Describe the completed global component and internationalization systems.

### Component inventory

List every implemented reusable component, including its supported variants and relevant file path.

### Internationalization

Describe:

- Supported languages.
- Actual localized routes.
- Translation dictionary architecture.
- Language-switching behavior.
- Locale fallback strategy.
- Future editorial translation support.

### Development previews

Provide actual local URLs for the Design System and component previews.

Include desktop and mobile screenshots when available.

### Accessibility

Report the actual keyboard, focus, form accessibility, and contrast verification results.

### Technical validation

Report actual results for:

- Type checking.
- Linting.
- Formatting.
- Production build.
- English foundation page.
- Brazilian Portuguese foundation page.
- Language switching.
- React hydration.
- Responsive tests.
- Development-only preview exclusion.
- Client-side JavaScript impact.

### Asset integrity

Confirm whether the existing media and font files retain their verified checksums.

### Repository integrity

Confirm the independent Git repository remains intact and that no staging, commits, remotes, or pushes were performed.

### File changes

List all created, modified, and removed files.

### Pending items

Identify unresolved issues, design decisions requiring approval, and assets requiring preparation before Stage 04.

### Development progress

If all acceptance criteria have been met:

- Stage 00: Complete.
- Stage 01: Complete.
- Stage 02: Complete.
- Stage 03: Complete.
- Implementation progress: 3/20.
- Stage 04 — Header, Footer & Layouts: Ready for approval.

Otherwise, report Stage 03 as partially complete.

## 27. Acceptance criteria

Stage 03 is complete only when:

- The reusable global component library is implemented.
- Components use the existing Design System tokens.
- Components are accessible and responsive.
- English and Brazilian Portuguese locale infrastructure works.
- Translation dictionaries are typed and validated.
- Localized routing utilities work.
- Language switching works in both directions.
- Both localized foundation pages render correctly.
- Localized document metadata is supported.
- Internal component previews are excluded from production.
- Required validation commands pass.
- Existing media assets and fonts remain intact.
- Documentation is updated.
- No final website pages have been implemented.
- No backend or deployment has been configured.
- No Git commits or pushes have occurred.

Stop after completing Stage 03.

Do not start Stage 04.

Wait for explicit user approval before continuing.