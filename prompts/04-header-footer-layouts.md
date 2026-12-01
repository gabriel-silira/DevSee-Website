# DevSee Website — Stage 04: Header, Footer & Layouts

## 1. Project context

DevSee is a social application for developers, makers, and learners.

The official website is being developed independently using Astro, React, TypeScript, and Tailwind CSS.

Completed milestones:

- Stage 00 — Workspace & Asset Organization.
- Stage 01 — Project Foundation.
- Stage 02 — Design System & Tokens.
- Stage 03 — Global Components & Internationalization.

Current implementation progress: 3/20.

Stage 03 successfully established:

- 22 reusable components.
- English and Brazilian Portuguese localization.
- Typed translation dictionaries.
- Centralized route utilities.
- Language switching without JavaScript.
- Localized foundation pages.
- Five passing internationalization tests.
- Accessible shared components.
- Responsive behavior from 320px to 1440px.
- Preservation of all 42 verified media, font, and license checksums.

Your task is to execute Stage 04 exclusively.

## 2. Primary objectives

Implement the official shared website structure:

1. Floating Glass Header.
2. Responsive mobile navigation.
3. Structured Brand Footer.
4. Shared website layouts.
5. Accessible navigation behavior.
6. Integration with the existing internationalization system.

This stage establishes the visual framework surrounding all future website pages.

Do not implement the official Home content or any internal product page yet.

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
- docs/COMPONENT_LIBRARY.md
- docs/I18N_GUIDE.md
- docs/DEVELOPMENT_PROGRESS.md
- docs/DECISIONS.md
- docs/STAGE_02_REPORT.md
- docs/STAGE_03_REPORT.md
- docs/asset-manifest.csv
- prompts/03-global-components-i18n.md

Inspect the existing:

- BaseLayout.
- Global components.
- UI primitives.
- BrandLogo component.
- LanguageSwitcher component.
- Route registry.
- Translation dictionaries.
- Design tokens.
- Motion tokens.
- Foundation pages.
- Development-only previews.
- Existing internationalization tests.

Use the approved documentation as the primary source of truth.

Do not silently replace approved visual or architectural decisions.

## 4. Preserve the Design System

Use the actual design tokens established during Stage 02.

Official palette:

- Midnight Navy: #0D1020.
- Deep Slate: #1B2035.
- Neon Purple: #A277FF.
- Electric Blue: #568DFF.
- Luminous Mint: #58DFB2.
- Soft White: #F5F6FF.
- Secondary Text: #A8AEC6.

Typography:

- Sora — headings and display typography.
- Inter — navigation, interface elements, and body copy.
- JetBrains Mono — technical labels and version information.

Preserve:

- Standard container: 1280px.
- Wide container: 1440px.
- Reading container: 760px.
- Existing radius system.
- Existing spacing scale.
- Semantic color tokens.
- Motion durations and easing.
- Focus-visible styling.
- Layering tokens.
- Reduced-motion preferences.
- Self-hosted fonts.

Reuse the existing components wherever appropriate.

Do not introduce a second styling system.

## 5. Suggested component architecture

Use a maintainable structure similar to:

```text
src/
├── components/
│   ├── global/
│   │   ├── header/
│   │   │   ├── Header.astro
│   │   │   ├── DesktopNavigation.astro
│   │   │   ├── MobileNavigation.astro
│   │   │   └── NavigationLink.astro
│   │   └── footer/
│   │       ├── Footer.astro
│   │       ├── FooterLinks.astro
│   │       ├── FooterBrand.astro
│   │       └── BackToTop.astro
│   └── ui/
├── data/
│   ├── navigation.ts
│   └── site.ts
├── layouts/
│   ├── BaseLayout.astro
│   └── WebsiteLayout.astro
├── i18n/
├── pages/
└── styles/
```

Adapt this structure to the existing conventions.

Avoid duplicated navigation components and unnecessary abstractions.

Prefer Astro components for static content.

Use minimal client-side JavaScript for genuinely interactive behavior.

Do not hydrate the entire Header or Footer unnecessarily.

## 6. Official Header concept

Implement the approved Floating Glass Header.

The Header must communicate:

- Modern technology.
- Premium digital design.
- Visual simplicity.
- Brand recognition.
- Clear navigation.
- Accessibility.

The Header should appear as a refined floating navigation surface over the Midnight Navy website background.

Use:

- Subtle translucent surfaces.
- Controlled backdrop blur.
- Thin semantic borders.
- Appropriate rounded corners.
- Balanced horizontal spacing.
- Subtle elevation.
- Existing motion tokens.

Avoid:

- Excessive neon glow.
- Oversized borders.
- Excessive blur.
- Distracting decorative effects.
- Generic SaaS navigation aesthetics.
- Layout shifts during scrolling.

The Header must remain visually coherent with future immersive website sections.

## 7. Desktop Header structure

The desktop Header should contain:

### Left area

The official DevSee brand identity.

### Center area

Primary website navigation:

- Home.
- Features.
- Roadmap.
- DevLogs.
- Changelog.
- About.

Preserve the approved navigation order if the project documentation specifies a different arrangement.

### Right area

- LanguageSwitcher.
- Primary Waitlist CTA.

English CTA:

Join the waitlist

Brazilian Portuguese CTA:

Use the approved dictionary translation.

Maintain comfortable spacing between navigation elements.

Choose the desktop-to-mobile transition breakpoint according to actual available space, not solely a predefined device width.

The complete Portuguese navigation must fit without overflow or overlapping elements.

## 8. Brand logo handling

Stage 03 reported that the compact transparent DevSee logo still requires visual approval.

This is an unresolved brand asset issue.

Inspect:

- The official original DevSee assets in public/brand/.
- Existing transparent logo candidates in assets-review/.
- The existing BrandLogo component.
- The asset inventory and review status.

Mandatory requirements:

- Preserve original artwork.
- Preserve typography and proportions.
- Preserve original gradients.
- Do not redraw the logo.
- Do not generate a substitute logo.
- Do not remove backgrounds automatically.
- Do not promote review-only assets without approval.

If a production-ready compact logo has not been explicitly approved, use an appropriate approved original asset as a temporary fallback.

Centralize the Header logo reference so that replacing it later requires only a minimal change.

Document which asset is being used and why.

Do not claim that the final compact Header logo has been approved.

The remaining compact logo review must not block implementation of the navigation architecture.

If the fallback compromises the intended appearance, report this clearly and mark final visual approval of the Header as pending.

## 9. Navigation architecture

Create a centralized navigation configuration.

Use the existing typed route registry.

Each navigation item should support:

- Stable identifier.
- Translation key.
- Logical route.
- Localized destination.
- Current availability.
- Active-state behavior.

Use semantic navigation elements.

Provide an accessible primary navigation label.

Use aria-current="page" where appropriate.

For future nested pages, support logical section matching.

For example, a future DevLog article should identify DevLogs as its active parent section without incorrectly marking unrelated destinations.

Avoid duplicating navigation definitions between desktop, mobile, and Footer components.

## 10. Unimplemented destination handling

Most official website pages will not exist during Stage 04.

Do not create fake pages solely to make navigation links work.

Do not introduce broken internal links into the production build.

Do not use empty href values or meaningless "#" destinations.

Establish a documented availability strategy.

The final navigation structure may be demonstrated in the development-only preview, with unavailable destinations clearly identified.

On the current production foundation pages, unavailable destinations must not behave like working links.

When future pages are implemented, their navigation availability should be activated through the centralized configuration.

Preserve the intended final navigation hierarchy without misleading visitors.

## 11. Header scroll behavior

Implement the approved Floating Glass behavior according to the existing Motion System.

The Header should remain available during normal scrolling.

Use the approved positioning approach from the documentation.

If the documentation does not define an exact implementation:

- Prefer a stable sticky or fixed arrangement.
- Maintain sufficient space for page content.
- Use subtle surface and elevation changes when scrolling.
- Avoid unnecessary layout reflows.
- Avoid automatic hiding that makes navigation difficult to discover.

Account for:

- Anchor navigation.
- Keyboard focus.
- Browser zoom.
- Mobile safe areas.
- Small viewport heights.

Ensure focused elements and anchor destinations are not hidden behind the Header.

Do not implement complex scroll animations during this stage.

## 12. Responsive mobile Header

Create a mobile layout containing:

- Official DevSee branding.
- Language access.
- Menu toggle.

The mobile menu should provide the same logical navigation hierarchy as the desktop Header.

Include the Waitlist CTA in the appropriate menu position.

The menu should use:

- A dark semantic surface.
- Consistent typography.
- Comfortable vertical spacing.
- Clear visual separation.
- Appropriate interactive target sizes.
- Existing motion and radius tokens.

Ensure the mobile layout remains usable at 320px and with text enlarged to 200%.

Do not allow horizontal page overflow.

## 13. Mobile navigation behavior

Implement a functional mobile navigation disclosure or panel.

Requirements:

- Accessible menu toggle.
- Correct expanded state.
- Correct association between toggle and navigation panel.
- Keyboard operation.
- Visible focus states.
- Escape-to-close behavior when enhanced with JavaScript.
- Closing when a navigation destination is activated.
- Appropriate handling when switching to desktop layout.
- No hidden focusable controls when the menu is closed.
- No unnecessary focus traps.

If implementing a modal overlay, use appropriate dialog semantics and focus management.

If implementing a nonmodal disclosure, preserve normal keyboard navigation.

Prefer progressive enhancement.

Provide meaningful navigation access when JavaScript is unavailable.

Respect prefers-reduced-motion.

Do not require React hydration unless a clear technical reason exists.

## 14. LanguageSwitcher integration

Integrate the existing LanguageSwitcher into desktop and mobile navigation.

Supported languages:

- EN.
- PT-BR.

English remains the default website language.

Requirements:

- Correct current locale indication.
- Accessible language labels.
- Keyboard navigation.
- Localized equivalent destinations.
- Normal browser navigation.
- No JavaScript dependency for basic language switching.

Preserve the existing route resolution and fallback behavior implemented during Stage 03.

Do not change the approved localized URL architecture.

Avoid unnecessarily redirecting visitors to the Home page when an equivalent localized route exists.

## 15. Waitlist CTA

The primary Header CTA should use the existing Button component and official brand styling.

The actual Waitlist section belongs to Stage 10.

The Waitlist backend belongs to Stage 17.

During Stage 04:

- Establish the visual CTA pattern.
- Prepare its centralized destination configuration.
- Demonstrate the CTA in the internal preview.
- Keep it non-actionable or omit it from active navigation until its actual destination exists.

Do not create a fake Waitlist.
Do not submit or collect email addresses.
Do not configure Supabase.
Do not link to a nonexistent section.

Once Stage 10 implements the Waitlist section, the CTA should be able to target the appropriate localized Home destination and section anchor without restructuring the Header.

## 16. Official Footer concept

Implement the approved Structured Brand Footer.

The Footer should provide a clear conclusion to the website experience.

Use:

- Midnight Navy and existing dark surface tokens.
- Subtle separators.
- Consistent content alignment.
- Generous but controlled spacing.
- Clear typographic hierarchy.
- Restrained brand accents.
- Accessible text links.

The Footer must not become visually heavier than the main content.

## 17. Footer brand area

Include:

- Approved DevSee brand artwork.
- Official slogan: See what devs build.
- Current application development status.

Current milestone:

- Version: v0.1.
- Development stage: UI Prototype.

Reuse the existing VersionBadge and StatusBadge where appropriate.

Source the development status from a centralized configuration.

Do not hardcode separate status values throughout the website.

Avoid duplicating the slogan if the selected logo artwork already contains it.

Do not describe DevSee as a publicly released application.

## 18. Footer navigation groups

Implement the approved three-group navigation structure.

### Product

- Features.
- Roadmap.
- Changelog.

### Company

- About.
- DevLogs.
- Confirmed official social links.

### Legal

- Privacy Policy.
- Terms of Use.

Follow the approved page specifications if additional grouping details already exist.

Use the centralized route registry and translation dictionaries.

Apply the same unavailable-destination strategy as the Header.

Do not activate legal page links before their actual destinations exist.

Do not invent social media accounts or external URLs.

## 19. Founder and WebNest attribution

Preserve the approved attribution:

Founded by @oliveiraslr

Being built by @webnest.br

Use the confirmed Instagram profiles where appropriate:

- https://www.instagram.com/oliveiraslr/
- https://www.instagram.com/webnest.br/
- https://www.instagram.com/devsee.app/

Official WebNest website:

https://webnestbr.vercel.app

Preserve the approved relationship between the founder and WebNest.

Do not imply that they represent separate independent development teams.

Do not invent additional founders, employees, investors, partners, or contributors.

The project owner has explicitly excluded personal founder photography.

Do not add a founder portrait, avatar generated from a person's likeness, or photographic placeholder.

## 20. Footer secondary controls

Include:

- Access to the existing LanguageSwitcher.
- Back-to-top control.
- Dynamic copyright year.
- Appropriate brand attribution.

The Back-to-top control must work without requiring client-side JavaScript.

Optional smooth scrolling must respect reduced-motion preferences.

Generate the copyright year using the appropriate build-time or documented runtime strategy.

Do not hardcode a permanent year.

Do not add unnecessary newsletter forms or unrelated promotional sections.

## 21. Responsive Footer

Implement layouts appropriate for:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Desktop may use a multi-column arrangement.

Mobile should use readable grouped navigation with appropriate spacing.

Do not force multiple narrow columns when localized labels require additional width.

Maintain logical reading order and keyboard focus order across responsive layouts.

Do not introduce horizontal overflow at 320px.

## 22. Shared website layouts

Preserve the existing BaseLayout responsibilities.

The BaseLayout should continue to handle:

- Document structure.
- HTML language.
- Page metadata.
- Global styles.
- Existing localized metadata support.

Implement a shared WebsiteLayout that composes:

1. BaseLayout.
2. SkipLink.
3. Official Header.
4. Main content area.
5. Official Footer.

Requirements:

- Semantic document landmarks.
- One primary main landmark.
- Predictable content width.
- Correct locale propagation.
- Configurable page metadata.
- Support for future full-width immersive sections.
- Support for future standard and editorial containers.
- Footer positioning on short pages.
- Correct anchor navigation.

Avoid imposing a global fixed content width that would prevent future edge-to-edge visual sections.

Prepare the shared architecture without creating unused specialized layouts.

Editorial article layouts and specialized legal layouts should be implemented during their corresponding stages.

## 23. Internationalization updates

Extend the existing typed dictionaries with any necessary Header and Footer translations.

Include:

- Navigation labels.
- Menu toggle labels.
- Primary navigation accessibility labels.
- Footer navigation group labels.
- Language selector labels.
- Back-to-top labels.
- Copyright text.
- Development status labels.
- Unavailable-destination labels where needed.

Preserve official English brand terminology when specified.

Ensure all new translation keys are available in both supported languages.

Do not expose raw translation identifiers.

Add or extend relevant internationalization tests.

## 24. Accessibility and performance

Target WCAG 2.2 AA.

Verify:

- Keyboard navigation.
- Semantic landmarks.
- Accessible navigation labels.
- Active-page indication.
- Menu toggle behavior.
- Focus visibility.
- Appropriate focus order.
- Focus not obscured by the floating Header.
- Text and non-text contrast.
- Touch target sizes.
- Text enlargement to 200%.
- Reduced-motion preferences.
- Language switching without JavaScript.

Test contrast against the actual rendered translucent Header surface.

Do not assume that contrast measurements from Stage 02 automatically apply to every glass surface.

Use a suitable opaque fallback when backdrop-filter is unsupported or when visual clarity requires it.

Keep the Header and Footer lightweight.

Avoid unnecessary dependencies, full-page hydration, and expensive continuous scroll calculations.

## 25. Development-only shared layout preview

Create a development-only preview for the Header, Footer, and shared layout.

Suggested routes:

- /layouts
- /pt-br/layouts

Alternatively, extend the current internal preview system if that better fits the existing architecture.

The preview should demonstrate:

- Desktop Header.
- Mobile Header.
- Active navigation states.
- Floating behavior during scrolling.
- Mobile menu open and closed states.
- Language switching.
- Footer navigation.
- Brand attribution.
- Short and long page content.
- Responsive layouts.

Use representative neutral content strictly for layout testing.

Do not treat demonstration content as the official Home.

Use the actual shared components.

The preview must be excluded from production builds.

Preserve the existing Design System and component previews.

## 26. Integrate the localized foundation pages

Apply the new WebsiteLayout to the existing temporary foundation pages:

- /
- /pt-br/

Preserve the Stage 01 React verification component.

Preserve working language switching.

The foundation content must remain clearly temporary.

The Stage 01 development content and React verification component are scheduled for removal when Stage 05 begins.

Do not implement the Immersive Hero prematurely.

Do not expose broken or nonexistent navigation destinations.

## 27. Scope restrictions

During Stage 04, you MUST NOT:

- Implement the official Home content.
- Implement the Immersive Hero.
- Implement the Brand Film player.
- Implement institutional photography sections.
- Implement the Core Features Bento Grid.
- Implement the App Showcase.
- Implement the Roadmap animation.
- Implement the official internal pages.
- Implement the legal documents.
- Implement the final 404 experience.
- Implement the actual Waitlist.
- Configure Supabase.
- Add authentication.
- Configure email delivery.
- Add analytics or tracking.
- Generate founder photography.
- Replace approved media assets.
- Promote unapproved transparent logos.
- Generate favicon assets prematurely.
- Select hosting.
- Configure deployment.
- Create Git commits.
- Stage files automatically.
- Configure Git remotes.
- Push changes.
- Modify the parent repository.
- Modify the Flutter application.
- Modify the DevSee Motion project.
- Start Stage 05 automatically.

Focus exclusively on the shared website framework.

## 28. Technical validation

Run all existing project validation commands.

At minimum:

```bash
npm run check
npm run lint
npm run format:check
npm run build
```

Run the existing internationalization test suite using its actual configured npm script.

Extend focused tests for:

- Localized navigation destinations.
- Active navigation resolution.
- Navigation availability.
- Footer links.
- Locale switching.
- Shared layout behavior where applicable.

Validate both development and production preview servers.

Verify the Header and Footer at:

- 320px.
- 360px.
- 768px.
- 1024px.
- 1280px.
- 1440px.
- 1920px.

Perform checks with:

- English.
- Brazilian Portuguese.
- Keyboard-only navigation.
- JavaScript disabled.
- Reduced-motion preferences.
- Text enlarged to 200%.

Verify:

- No horizontal overflow.
- No overlapping navigation elements.
- No unexpected layout shifts.
- Correct sticky or floating positioning.
- Correct mobile menu behavior.
- Visible keyboard focus.
- Correct active-page indication.
- Functional language switching.
- Functional back-to-top navigation.
- Correct Footer positioning.
- No broken internal navigation links.
- No unexpected browser console errors.
- No unexpected network errors.
- No production exposure of development-only previews.

Verify all 42 previously recorded media, font, and license checksums.

Do not invent browser test results.

Identify emulated and actual device tests separately.

## 29. Visual review deliverables

Capture actual browser screenshots of the implemented shared layouts.

Save them under:

```text
docs/qa/stage-04/
├── header-desktop-1440.png
├── header-mobile-360.png
├── mobile-menu-open-360.png
├── header-portuguese-1440.png
├── footer-desktop-1440.png
├── footer-mobile-360.png
└── shared-layout-full.png
```

Use additional captures when necessary to document responsive or accessibility behavior.

Only create screenshot files that were actually captured.

Do not generate artificial UI previews.

Clearly identify whether a temporary approved logo fallback is visible in these captures.

## 30. Documentation updates

Update:

- README.md.
- docs/ARCHITECTURE.md.
- docs/DESIGN_SYSTEM.md, if necessary.
- docs/COMPONENT_LIBRARY.md.
- docs/I18N_GUIDE.md.
- docs/ASSET_INVENTORY.md.
- docs/DEVELOPMENT_PROGRESS.md.
- docs/DECISIONS.md.

Create:

- docs/STAGE_04_REPORT.md.
- prompts/04-header-footer-layouts.md.

Document:

- Header architecture.
- Mobile navigation architecture.
- Footer architecture.
- Shared layout responsibilities.
- Responsive breakpoint decisions.
- Navigation availability strategy.
- Internationalization behavior.
- Scroll behavior.
- Accessibility decisions.
- Client-side JavaScript requirements.
- Logo review status.
- Temporary logo fallback.
- Remaining future integration tasks.
- Actual validation results.

Do not mark unresolved visual decisions as approved.

## 31. Final report

Write the final report in Brazilian Portuguese.

Include:

### Implementation summary

Describe the completed Header, mobile navigation, Footer, and shared layouts.

### Visual review

Provide actual local preview URLs and screenshot paths.

### Brand asset status

Identify:

- The exact logo asset currently used.
- Whether it is a temporary fallback.
- Whether the compact transparent logo remains pending.
- Any visual limitations caused by the fallback.

### Navigation

Explain:

- Desktop behavior.
- Mobile behavior.
- Active-page handling.
- Unavailable-destination handling.
- Waitlist CTA status.
- Language switching.

### Validation

Report actual results for:

- Type checking.
- Linting.
- Formatting.
- Build.
- Internationalization tests.
- Responsive tests.
- Keyboard navigation.
- JavaScript-disabled behavior.
- Reduced-motion behavior.
- Text enlargement.
- Link integrity.
- Browser console and network checks.
- Development-only preview exclusion.

### Asset and repository integrity

Confirm whether all 42 existing checksums remain unchanged.

Confirm that the independent Git repository remains intact.

Report whether any staging, commits, remotes, pushes, or deployments occurred.

### File changes

List all created, modified, and removed files.

### Pending items

Clearly distinguish:

- Technical blockers.
- Visual approval requirements.
- Expected future integration work.

### Development progress

If all technical acceptance criteria are met:

- Stage 00: Complete.
- Stage 01: Complete.
- Stage 02: Complete.
- Stage 03: Complete.
- Stage 04: Technically complete, with any unresolved visual approval explicitly identified.
- Implementation progress: 4/20.
- Stage 05 — Immersive Hero: Ready for user review and approval.

If mandatory technical requirements remain incomplete, report partial completion instead.

## 32. Acceptance criteria

Stage 04 is technically complete when:

- The official Floating Glass Header is implemented.
- Desktop navigation is responsive and accessible.
- Mobile navigation works correctly.
- Language switching is integrated.
- The Structured Brand Footer is implemented.
- The shared WebsiteLayout works.
- Both localized foundation pages use the shared layout.
- Existing Design System tokens and components are reused.
- Unimplemented destinations are handled safely.
- No broken navigation links are introduced.
- Required validation commands pass.
- Development-only previews are excluded from production.
- Existing media and fonts remain intact.
- Documentation is updated.
- No backend or deployment has been configured.
- No Git commits or pushes have occurred.
- Stage 05 remains unimplemented.

Final visual approval of the compact Header logo is a separate user-controlled requirement.

Do not claim final visual approval on behalf of the project owner.

Stop after completing Stage 04.

Do not start Stage 05.

Wait for explicit user approval before continuing.