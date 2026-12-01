# DevSee Website — Stage 02: Design System & Tokens

## 1. Project context

DevSee is a social application for developers, makers, and learners.

The official website is being developed as an independent project using Astro, React, TypeScript, and Tailwind CSS.

Completed milestones:

- Stage 00 — Workspace & Asset Organization.
- Stage 01 — Project Foundation.

Current implementation progress: 1/20.

Stage 01 successfully established:

- Astro 7.4.13.
- React 19.3.1.
- TypeScript 6.0.3 with strict type checking.
- Tailwind CSS 4.3.5.
- Independent local Git repository.
- Static-first architecture.
- Working React hydration.
- Validated production build.
- Responsive foundation page.
- Preserved media assets.

Verify these reported versions and configurations against the actual workspace before making changes.

Your task is to execute Stage 02 exclusively.

## 2. Primary objective

Implement the official DevSee Design System foundation, establishing reusable design tokens and consistent visual rules that will support every future website page and component.

The Design System must communicate:

- Creativity.
- Technology.
- Curiosity.
- Community.
- Premium digital experiences.
- Modern visual simplicity.
- Accessibility.

The visual identity should feel distinctive, refined, immersive, and intentional.

Avoid generic SaaS template aesthetics, excessive neon effects, unnecessary gradients, and excessive glassmorphism.

## 3. Required documentation review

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
- docs/DEVELOPMENT_PROGRESS.md
- docs/DECISIONS.md
- docs/STAGE_00_REPORT.md
- docs/STAGE_01_REPORT.md
- docs/asset-manifest.csv

Inspect the existing Astro configuration, Tailwind integration, global stylesheet, BaseLayout, temporary development page, and package scripts.

The approved documentation remains the primary source of truth.

Where this prompt proposes implementation details that are not explicitly documented, use them as initial technical defaults and document the decision.

Do not silently override previously approved specifications.

## 4. Design System architecture

Create a centralized, maintainable token architecture.

Recommended structure:

```
src/
└── styles/
    ├── global.css
    ├── tokens.css
    ├── typography.css
    ├── utilities.css
    └── motion.css
```

Adapt this structure if necessary to match the existing architecture.

Requirements:

- One authoritative source for each token.
- CSS custom properties.
- Semantic token aliases.
- Tailwind CSS integration.
- Clear separation of tokens and component styles.
- Predictable naming conventions.
- Minimal global stylesheet complexity.
- No duplicated color values across unrelated files.
- Compatibility with Astro and React components.

Use Tailwind CSS v4 configuration conventions appropriate for the installed version.

Do not downgrade or unnecessarily replace the existing toolchain.

## 5. Official color palette

Implement the following approved brand colors exactly.

| Token | Color |
|---|---|
| Midnight Navy | #0D1020 |
| Deep Slate | #1B2035 |
| Neon Purple | #A277FF |
| Electric Blue | #568DFF |
| Luminous Mint | #58DFB2 |
| Soft White | #F5F6FF |
| Secondary Text | #A8AEC6 |

Establish primitive tokens and semantic aliases.

Semantic roles should include:

- Page background.
- Surface background.
- Elevated surface.
- Primary foreground.
- Secondary foreground.
- Muted foreground.
- Primary accent.
- Secondary accent.
- Highlight accent.
- Default border.
- Interactive border.
- Focus ring.
- Overlay.
- Disabled state.

Do not modify the approved brand colors.

Additional functional colors may be introduced for accessibility and interface states, provided they are documented separately from the official brand palette.

The dark visual identity is the primary website experience.

Do not implement an unapproved light theme.

## 6. Gradient system

Implement reusable gradients for:

### Primary brand gradient

Neon Purple to Electric Blue.

### Secondary gradient

Electric Blue to Luminous Mint.

### Full brand gradient

Neon Purple to Electric Blue to Luminous Mint.

### Ambient gradients

Subtle radial gradients suitable for dark backgrounds, atmospheric sections, and controlled visual emphasis.

Requirements:

- Consistent with the approved visual identity.
- Reusable through semantic tokens or utilities.
- Accessible when applied to text.
- Controlled intensity.
- No excessive glow.
- No gradients applied indiscriminately to every component.

Do not apply website CSS gradients to modify the official logo assets.

Preserve the original brand artwork.

## 7. Typography system

Use the approved typefaces:

### Sora

For headlines, display typography, and section titles.

### Inter

For body copy, navigation, interface labels, buttons, and general content.

### JetBrains Mono

For source code, technical information, version numbers, and technical labels.

Prefer self-hosted WOFF2 fonts.

Verify licensing and obtain fonts only from trustworthy official sources.

Include the relevant license files.

Use variable fonts where appropriate.

Avoid loading unnecessary font weights and styles.

Support all required characters for English and Brazilian Portuguese.

Configure suitable fallback font stacks and font-display behavior.

If official font files cannot be obtained or validated, preserve the approved font-family names and report the fallback limitation.

Do not silently substitute different branding fonts.

## 8. Typography scale

Establish a responsive semantic typography scale.

Include:

- Display.
- H1.
- H2.
- H3.
- H4.
- Large body.
- Standard body.
- Small body.
- Caption.
- Eyebrow.
- Technical label.
- Code.

Proposed starting values:

| Role | Suggested size |
|---|---|
| Display | 48–88px |
| H1 | 40–72px |
| H2 | 32–56px |
| H3 | 24–32px |
| H4 | 20–24px |
| Large body | 18–20px |
| Standard body | 16px |
| Small body | 14px |
| Caption | 12px |

Use fluid typography where appropriate, preferably with CSS clamp().

Treat these values as initial implementation defaults unless the approved documentation specifies alternatives.

Define corresponding:

- Line heights.
- Font weights.
- Letter spacing.
- Paragraph spacing.
- Readable maximum text widths.

Ensure long Portuguese translations remain readable.

Avoid clipping, truncation, or fixed-height text containers that break when localized.

## 9. Spacing system

Establish a consistent spacing scale based on a 4px foundation.

Suggested values:

- 4px
- 8px
- 12px
- 16px
- 20px
- 24px
- 32px
- 40px
- 48px
- 64px
- 80px
- 96px
- 128px

Define semantic spacing tokens for:

- Inline elements.
- Component padding.
- Card padding.
- Grid gaps.
- Section spacing.
- Page gutters.
- Layout separation.

Use responsive values where appropriate.

Maintain generous whitespace on desktop and efficient spacing on mobile.

Avoid arbitrary spacing values unless justified and documented.

## 10. Layout system

Define reusable layout constraints.

Suggested initial values:

- Standard content container: 1200px.
- Wide content container: 1440px.
- Editorial reading container: 760px.
- Mobile horizontal gutters: 20px.
- Tablet horizontal gutters: 32px.
- Desktop horizontal gutters: 48px.

Use responsive container behavior.

Define consistent breakpoint conventions using the existing Tailwind system.

Support:

- Mobile devices.
- Tablets.
- Laptops.
- Desktop displays.
- Large desktop displays.

Ensure the website remains usable at a minimum viewport width of 320px.

Do not implement the actual website page layouts during this stage.

## 11. Border and radius system

Create reusable border radius tokens.

Suggested scale:

- Small: 6px.
- Medium: 10px.
- Large: 16px.
- Extra large: 24px.
- Extra-extra large: 32px.
- Full: pill or circular shape.

Define semantic border colors for:

- Standard surfaces.
- Elevated surfaces.
- Interactive elements.
- Focus states.
- Brand highlights.

Avoid excessive rounding on every element.

Use radius values intentionally based on hierarchy and component purpose.

## 12. Shadows, elevation, and visual effects

Define a controlled elevation system suitable for dark surfaces.

Include:

- Subtle elevation.
- Standard elevation.
- Floating elevation.
- Overlay elevation.
- Soft purple glow.
- Soft blue glow.
- Soft mint glow.
- Glass surface background.
- Glass border.
- Backdrop blur levels.

Visual effects must not compromise text readability.

Do not apply expensive backdrop filters indiscriminately.

Glassmorphism should be reserved for appropriate elements such as the future floating Header and selected overlays.

Do not implement those components yet.

## 13. Motion tokens

Read the approved Motion System documentation.

Define reusable foundational motion tokens.

Include:

- Fast interaction duration.
- Standard transition duration.
- Slow transition duration.
- Entrance duration.
- Standard easing.
- Entrance easing.
- Exit easing.
- Layering or stagger timing primitives where appropriate.

Suggested initial duration scale:

- 120ms.
- 180ms.
- 240ms.
- 320ms.
- 500ms.
- 800ms.

Use documented animation specifications when they differ from these suggestions.

Respect prefers-reduced-motion.

Reduced-motion behavior must disable or simplify nonessential movement while preserving functional interaction feedback.

Do not implement:

- The Hero animation.
- Scroll-driven App Showcase.
- Roadmap opening animation.
- The Path Forward.
- Searching for Signal.
- Page-specific animated sequences.

These belong to their designated stages.

Do not install animation dependencies solely to define motion tokens.

## 14. Interaction and accessibility tokens

Establish semantic styles and tokens for:

- Default.
- Hover.
- Active.
- Focus-visible.
- Disabled.
- Selected.
- Success.
- Warning.
- Error.
- Information.

Target WCAG 2.2 AA accessibility.

Verify actual contrast ratios for intended text and background combinations.

Important requirements:

- Normal text should meet a contrast ratio of at least 4.5:1.
- Large text should meet at least 3:1.
- Meaningful non-text interface elements should meet applicable contrast requirements.
- Keyboard focus must be clearly visible.
- Color must not be the only method of communicating state.
- Interactive targets should have adequate size and spacing.
- Disabled elements must remain visually distinguishable.
- Reduced-motion preferences must be respected.

Do not assume that every official brand color is accessible on every background.

Use semantic color combinations that preserve both accessibility and the approved identity.

Document failed contrast combinations and appropriate alternatives.

## 15. Layering system

Define a predictable z-index scale for future use.

Include semantic layers for:

- Background decoration.
- Standard content.
- Elevated content.
- Sticky elements.
- Navigation.
- Dropdowns.
- Overlays.
- Dialogs.
- Notifications.

Avoid arbitrary z-index escalation.

Do not implement navigation, dialogs, or notifications during this stage.

## 16. Global styles

Update the existing global stylesheet to integrate the Design System.

Include:

- Tailwind integration.
- Token imports.
- Typography configuration.
- Accessible focus-visible behavior.
- Background and foreground defaults.
- Consistent box sizing.
- Responsive media defaults.
- Sensible text selection colors.
- Reduced-motion handling.

Preserve existing working Astro and React integration.

Avoid global styles that unintentionally override future component-specific behavior.

## 17. Tailwind integration

Expose the relevant design tokens through the existing Tailwind CSS v4 integration.

Ensure developers can use predictable utility classes for:

- Brand and semantic colors.
- Typography.
- Spacing.
- Border radii.
- Shadows.
- Layout constraints.
- Motion durations.

Do not maintain independent CSS and Tailwind token values that can drift apart.

Use the actual installed Tailwind version's supported configuration conventions.

Verify that the generated production CSS includes the expected utilities.

## 18. Internal Design System preview

Create a temporary, development-only Design System preview.

Suggested local route:

`/design-system`

The preview must be unavailable in production builds.

Use an implementation compatible with Astro's static-first architecture.

Verify that production output does not contain the preview route.

The preview should include:

### Colors

Display all official colors, names, HEX values, and semantic applications.

### Gradients

Display primary, secondary, full-brand, and ambient gradients.

### Typography

Display all three approved font families and the complete typography hierarchy.

Include English and Brazilian Portuguese text samples.

### Spacing

Display the available spacing scale visually.

### Borders and elevation

Display radius tokens, border styles, surface levels, shadows, and glow effects.

### Interaction states

Display representative button, input, link, and surface states.

Include keyboard focus and disabled examples.

### Motion

Display minimal interactive demonstrations of the foundational motion tokens and reduced-motion behavior.

### Layout

Display container widths and responsive grid examples.

The preview should use the real implemented tokens rather than separate hardcoded demonstration styles.

Preview elements are reference specimens only.

Do not treat them as the final reusable component library.

Production-ready components belong to Stage 03.

Preserve the temporary Stage 01 foundation page and React verification component until the planned removal stage.

## 19. Asset restrictions

Preserve all original media assets and the Stage 00 manifest.

Do not:

- Replace official logos.
- Generate new brand images.
- Recompress screenshots.
- Re-encode videos.
- Promote unapproved review-only assets.
- Add a founder portrait.
- Generate editorial covers.
- Implement favicon generation prematurely.

New font assets and their licenses may be added as part of the typography system.

Update the asset manifest accordingly without modifying existing verified hashes.

## 20. Scope restrictions

During Stage 02, you MUST NOT:

- Implement the official Home.
- Implement the Header or Footer.
- Implement production-ready shared components.
- Implement the Hero.
- Implement the Brand Film player.
- Implement internal product pages.
- Configure localized routes.
- Implement the Waitlist.
- Configure Supabase.
- Configure email delivery.
- Implement authentication.
- Add analytics.
- Select hosting.
- Configure deployment.
- Create Git commits.
- Stage files automatically.
- Create Git remotes.
- Push changes.
- Modify the parent repository.
- Modify the DevSee Flutter application.
- Modify the DevSee Motion project.
- Start Stage 03 automatically.

Focus exclusively on the Design System foundation.

## 21. Technical validation

Run the existing project validation commands:

```
npm run check
npm run lint
npm run format:check
npm run build
```

Resolve genuine issues introduced during Stage 02.

Verify the development server and production preview.

Validate:

- CSS custom properties.
- Tailwind token integration.
- Font loading.
- English and Portuguese glyph support.
- Gradient rendering.
- Typography scaling.
- Layout behavior.
- Spacing consistency.
- Focus-visible states.
- Contrast ratios.
- Keyboard accessibility.
- Reduced-motion behavior.
- Responsive behavior.
- Absence of browser console errors.
- Absence of unexpected network errors.

Test the development-only Design System preview at representative viewport widths, including:

- 320px.
- 360px.
- 768px.
- 1024px.
- 1440px.

Test actual computed styles where possible.

Verify that the Design System preview is excluded from the production build.

Verify that all existing media files retain their original SHA-256 checksums.

Do not claim successful visual or browser validation unless it was actually performed.

## 22. Documentation

Update:

- docs/DESIGN_SYSTEM.md
- docs/MOTION_SYSTEM.md, if foundational token references require updates.
- docs/ARCHITECTURE.md
- docs/ASSET_INVENTORY.md, if fonts were added.
- docs/asset-manifest.csv, if fonts were added.
- docs/DEVELOPMENT_PROGRESS.md
- docs/DECISIONS.md
- README.md

Record:

- Implemented token names.
- CSS file organization.
- Tailwind integration.
- Font sources and licensing.
- Typography scale.
- Spacing scale.
- Container rules.
- Accessibility results.
- Motion tokens.
- Usage examples.
- Technical decisions.
- Remaining limitations.

Distinguish previously approved design decisions from new implementation defaults introduced during this stage.

Save this prompt as:

`prompts/02-design-system-tokens.md`

Create:

`docs/STAGE_02_REPORT.md`

## 23. Final report

Write the final report in Brazilian Portuguese.

Include:

### Implementation summary

Describe the completed Design System foundation.

### Token inventory

List implemented token categories and relevant file locations.

### Typography

Report the actual font files, font weights, licenses, and loading behavior.

### Preview

Provide the actual local Design System preview URL.

Include screenshots of the preview if available.

### Accessibility

Report measured contrast ratios, keyboard navigation checks, and reduced-motion validation.

### Technical validation

Report actual results for:

- Type checking.
- Linting.
- Formatting.
- Production build.
- Development server.
- Production preview.
- Responsive tests.
- Tailwind integration.
- Font loading.
- Production exclusion of the Design System preview.

### Asset integrity

Report whether all original media checksums remain unchanged.

### File changes

List created, modified, and removed files.

### Technical decisions and limitations

Identify any deviations from the approved documentation, newly introduced implementation defaults, and unresolved issues.

### Development progress

If all mandatory acceptance criteria are met:

- Stage 00: Complete.
- Stage 01: Complete.
- Stage 02: Complete.
- Implementation progress: 2/20.
- Stage 03 — Global Components & i18n: Ready for approval.

Otherwise, report partial completion and explain the outstanding requirements.

## 24. Acceptance criteria

Stage 02 is complete only when:

- All approved brand colors are implemented.
- Semantic design tokens are established.
- The approved typography system is configured.
- Font licensing and availability are documented.
- Responsive typography and layout tokens work.
- Spacing, borders, radii, shadows, and gradients are established.
- Motion and accessibility tokens are implemented.
- Tailwind integration is validated.
- The development-only Design System preview works.
- The preview is excluded from production builds.
- Required validation commands pass.
- Existing media assets remain unchanged.
- Documentation is updated.
- No official website pages have been implemented.
- No backend or deployment has been configured.
- No commits or pushes have occurred.

Stop after completing Stage 02.

Do not start Stage 03.

Wait for explicit user approval before proceeding.