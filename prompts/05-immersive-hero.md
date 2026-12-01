# DevSee Website — Stage 05: Immersive Hero

## 1. Project context

DevSee is a social application for developers, makers, and learners.

The official website is being developed independently using Astro, React, TypeScript, and Tailwind CSS.

Completed milestones:

- Stage 00 — Workspace & Asset Organization.
- Stage 01 — Project Foundation.
- Stage 02 — Design System & Tokens.
- Stage 03 — Global Components & Internationalization.
- Stage 04 — Header, Footer & Layouts.
- Stage 04.1 — Transparent Brand Asset Correction.

Current implementation progress: 4/20.

The technical foundation, Design System, reusable component library, internationalization, shared layouts, and transparent brand asset integration are available.

Your task is to execute Stage 05 exclusively.

## 2. Primary objective

Implement the official DevSee Home Hero following the approved Immersive Experience concept.

The Hero must introduce DevSee, communicate its purpose, present the actual application prototype, and establish the visual quality of the entire website.

Replace the temporary foundation content with the first official Home section.

The experience should feel premium, cinematic, modern, distinctive, and intentionally designed.

Avoid generic SaaS templates, excessive visual noise, exaggerated neon effects, and unnecessary decoration.

## 3. Required documentation review

Before implementation, read:

- AGENTS.md
- README.md
- docs/PROJECT_OVERVIEW.md
- docs/ARCHITECTURE.md
- docs/DESIGN_SYSTEM.md
- docs/MOTION_SYSTEM.md
- docs/PAGE_SPECIFICATIONS.md
- docs/ASSET_INVENTORY.md
- docs/CONTENT_GUIDELINES.md
- docs/COMPONENT_LIBRARY.md
- docs/I18N_GUIDE.md
- docs/SEO_STRATEGY.md
- docs/DEVELOPMENT_PROGRESS.md
- docs/DECISIONS.md
- docs/STAGE_04_REPORT.md
- docs/STAGE_04_1_REPORT.md
- docs/asset-manifest.csv

Inspect the current source structure, WebsiteLayout, Header, Footer, navigation availability configuration, reusable components, translation dictionaries, CSS tokens, and application screenshots.

Approved project documentation remains the source of truth.

Do not silently change approved design decisions.

## 4. Preserve existing implementation

Preserve the completed shared website infrastructure.

Requirements:

- Reuse WebsiteLayout.
- Reuse the Floating Glass Header.
- Reuse the Structured Brand Footer.
- Preserve the corrected transparent brand references.
- Preserve responsive navigation behavior.
- Preserve English and Brazilian Portuguese support.
- Preserve the existing Design System.
- Preserve accessibility behavior.
- Preserve development-only previews.
- Preserve all existing media, font, and license checksums.

Stage 04.1 established the following brand usage:

- Desktop Header: compact horizontal transparent logo.
- Mobile Header: isolated transparent eye symbol.
- Footer: horizontal transparent logo with the slogan rendered as separate text.

Do not restore the opaque square app icon to the Header.

Do not duplicate the Footer slogan.

Do not redesign the Header or Footer.

## 5. Approved Hero content

Use the approved English content exactly.

Eyebrow:

BUILDING IN PUBLIC · V0.1

Headline:

See what devs build.

Supporting description:

A social app for developers and makers to discover projects, share code, and follow real building journeys.

Primary CTA:

Join the waitlist

Secondary CTA:

Watch the film

Tertiary CTA:

View the roadmap

Do not introduce unapproved marketing claims, user counts, download statistics, testimonials, or release dates.

DevSee is currently a v0.1 UI Prototype.

Do not present the application as publicly available.

## 6. Internationalization

Implement the Hero in both supported languages.

Routes:

- English: /
- Brazilian Portuguese: /pt-br/

Use the existing typed translation architecture.

Preserve any previously approved Portuguese translations.

If translations have not yet been documented, use the following initial proposals:

Eyebrow:

CONSTRUINDO EM PÚBLICO · V0.1

Headline:

Veja o que os devs criam.

Supporting description:

Uma rede social para desenvolvedores e makers descobrirem projetos, compartilharem código e acompanharem jornadas reais de desenvolvimento.

CTA labels:

- Entre na lista de espera
- Assista ao filme
- Veja o roadmap

Record any new translation decisions for user review.

Do not translate the DevSee brand name.

Do not alter the official English slogan embedded in the brand identity.

Ensure long Portuguese content remains readable and visually balanced.

## 7. Hero composition

Implement the approved split-layout composition.

### Desktop

Left side:

- Development status eyebrow.
- Large headline.
- Supporting description.
- Primary CTA.
- Secondary and tertiary actions.

Right side:

- Premium smartphone mockup.
- Authentic DevSee Home Feed screenshot.
- Restrained purple and blue ambient lighting.
- Subtle decorative visual elements only when supported by the approved specifications.

Use the existing 1280px standard container or the appropriate approved wide container.

Maintain generous whitespace.

Balance the visual weight of the headline and smartphone.

The Hero should feel substantial without forcing an inflexible viewport height.

Account for the existing floating Header.

Avoid unnecessary empty space between the Header and Hero.

## 8. Responsive composition

On smaller screens, transition naturally to a vertical composition.

Recommended mobile order:

1. Eyebrow.
2. Headline.
3. Supporting description.
4. CTA group.
5. Smartphone showcase.

Requirements:

- Preserve readability at 320px.
- Support English and Portuguese.
- Avoid horizontal overflow.
- Avoid clipped headlines.
- Avoid oversized smartphone mockups.
- Maintain accessible interactive target sizes.
- Allow CTA labels to wrap when necessary.
- Preserve a clear content hierarchy.

Do not simply scale down the desktop composition.

Adapt the layout intentionally to each available viewport.

## 9. Typography and headline treatment

Use the existing Sora display typography and responsive Design System tokens.

The primary headline should be the strongest typographic element.

Use the existing Soft White foreground and approved brand gradient treatment.

Apply the gradient selectively to the emphasized portion of the headline.

English emphasis:

devs build.

Portuguese emphasis:

Use the equivalent meaningful phrase.

Do not hardcode separate typography values that unnecessarily duplicate the existing Design System.

Ensure gradient text remains readable and has a suitable solid-color fallback.

Maintain a single semantic H1 on each localized Home page.

Do not force line breaks that cause awkward wrapping on smaller screens.

## 10. Authentic application screenshot

Use the verified screenshot:

`src/assets/screenshots/v0.1/home-feed.webp`

This is an authentic screenshot of the existing DevSee application prototype.

Requirements:

- Preserve original aspect ratio.
- Preserve the existing application interface.
- Preserve original colors and content.
- Do not translate screenshot text.
- Do not regenerate the screenshot.
- Do not edit individual interface elements.
- Do not stretch the image.
- Do not add fictional application features.

Use appropriate localized alternative text.

Identify the product presentation as the current UI Prototype.

The screenshot is a product demonstration, not a functional embedded application.

## 11. Smartphone mockup

Create a reusable SmartphoneMockup component suitable for future use in the App Showcase.

Prefer Astro markup and CSS.

Suggested location:

`src/components/global/SmartphoneMockup.astro`

Support:

- Screenshot source.
- Intrinsic image dimensions.
- Accessible alternative text.
- Configurable display size.
- Optional restrained visual lighting.
- Responsive behavior.

Visual requirements:

- Refined dark device frame.
- Realistic but minimalist proportions.
- Carefully controlled bezel thickness.
- Subtle border highlights.
- Rounded screen corners.
- Authentic screenshot displayed inside the device.
- Restrained depth and elevation.

Do not add unnecessary hardware details that obscure the application interface.

Do not place artificial status bars or camera cutouts over important screenshot content.

Do not use a stock smartphone image.

Do not introduce an external device mockup dependency.

Do not implement the six-screen interactive showcase yet. That belongs to Stage 08.

## 12. Ambient visual system

Create a cinematic background using the existing Design System.

Use:

- Midnight Navy background.
- Soft purple ambient lighting.
- Subtle Electric Blue lighting.
- Controlled depth around the smartphone.
- Existing brand gradients.

Prefer CSS radial gradients and lightweight SVG decoration.

Avoid:

- Full-screen video backgrounds.
- Particle-heavy animation systems.
- Excessive glow.
- Bright distracting background elements.
- Unnecessary canvas or WebGL rendering.
- Large decorative image downloads.
- Heavy continuous blur animations.

Decorative elements must not interfere with readability or keyboard interaction.

Hide purely decorative elements from assistive technologies.

## 13. Entrance animations

Follow the approved Motion System documentation.

The entrance sequence should communicate refinement rather than spectacle.

If the documentation does not prescribe exact timing, use the following proposed sequence:

1. Ambient background becomes visible.
2. Eyebrow enters subtly.
3. Headline appears.
4. Supporting description follows.
5. CTA group becomes visible.
6. Smartphone settles into its final position.

Use existing motion duration, easing, and stagger tokens.

Prefer lightweight CSS animation for simple entrance effects.

Use the approved Motion library only if necessary for the documented experience. Verify compatibility with the installed framework and dependency versions before adding it.

Requirements:

- Content remains visible without JavaScript.
- Animations never block interaction.
- No mandatory splash screen.
- No artificial loading delay.
- No significant layout shift.
- No repeated entrance sequence during ordinary scrolling.
- No uncontrolled infinite animation.

Respect prefers-reduced-motion.

When reduced motion is enabled, render the final composition immediately without unnecessary movement.

Document any timing decisions not already established in the approved Motion System.

## 14. CTA integration

Reuse the existing Button and TextLink components.

Establish a clear visual hierarchy:

### Primary

Join the waitlist.

### Secondary

Watch the film, with an appropriate play icon.

### Tertiary

View the roadmap.

Use the centralized route and destination availability configuration from Stage 04.

Important:

- Brand Film will be implemented in Stage 06.
- Roadmap preview will be implemented in Stage 09.
- Waitlist UI will be implemented in Stage 10.
- The complete Roadmap page will be implemented in Stage 12.
- Waitlist backend will be implemented in Stage 17.

Do not implement those sections prematurely.

Until the respective destinations exist, render the CTAs using the established unavailable-destination strategy.

Do not create broken links, meaningless hash links, fake forms, or nonfunctional modal players.

Document how each CTA will be activated during the corresponding future stage.

## 15. Transition to future Home sections

Prepare the bottom of the Hero for a coherent transition into the future Brand Film section.

Use appropriate spacing and a subtle visual transition.

Do not implement the Brand Film section itself.

Do not create empty placeholder sections for the remaining Home content.

If the approved concept includes a scroll indicator, activate it only when a meaningful next section exists.

The current Home must end naturally with the existing Footer.

## 16. Remove temporary foundation content

Replace the Stage 01 foundation page content in both locales.

Remove:

- Stage 01 development headline.
- Temporary framework description.
- React verification counter.
- Development-only messaging from the public Home content.
- Temporary styles used exclusively by the old foundation page.

Remove unused verification component files and imports only after confirming that no other development preview depends on them.

Preserve React integration for future interactive features.

Do not remove the established internal Design System, component, or layout previews.

## 17. Suggested source architecture

Follow existing project conventions.

Recommended structure:

```text
src/
├── components/
│   ├── global/
│   │   └── SmartphoneMockup.astro
│   └── home/
│       └── hero/
│           ├── Hero.astro
│           ├── HeroContent.astro
│           └── HeroShowcase.astro
├── i18n/
├── layouts/
├── pages/
│   ├── index.astro
│   └── pt-br/
│       └── index.astro
└── styles/
```

Adapt this structure as appropriate.

Do not create unnecessary components for trivial markup.

Keep shared functionality reusable and page-specific styling isolated.

## 18. Performance requirements

Maintain the static-first architecture.

The Hero is the primary above-the-fold experience and must load efficiently.

Requirements:

- Use the existing optimized WebP screenshot.
- Declare intrinsic image dimensions.
- Avoid lazy-loading the primary above-the-fold product image.
- Use appropriate responsive image sizing.
- Avoid unnecessary duplicate image requests.
- Minimize client-side JavaScript.
- Avoid layout shifts caused by image or font loading.
- Preserve existing self-hosted fonts.
- Avoid loading Brand Film videos during this stage.

Do not introduce a heavy animation framework without a documented need.

Measure actual performance where available and distinguish local laboratory results from real-user performance.

## 19. Accessibility

Target WCAG 2.2 AA.

Verify:

- One H1 per Home page.
- Logical reading order.
- Meaningful image alternative text.
- Visible keyboard focus.
- Accessible CTA names.
- Appropriate text contrast.
- Gradient text readability.
- Reduced-motion behavior.
- Text enlargement to 200%.
- Support for keyboard navigation.
- No hidden or obstructed focused elements.
- Compatibility with the existing SkipLink.

Ensure the Hero remains understandable and visually usable with JavaScript disabled.

Do not rely on animation or color alone to communicate essential information.

## 20. Scope restrictions

During Stage 05, you MUST NOT:

- Implement the Brand Film section.
- Implement the About section.
- Implement the Core Features Bento Grid.
- Implement the App Showcase.
- Implement Building in Public.
- Implement the Roadmap Preview.
- Implement Meet the Creators.
- Implement the Waitlist.
- Implement internal pages.
- Configure Supabase.
- Create databases.
- Implement authentication.
- Configure email delivery.
- Add analytics.
- Add personal founder photography.
- Replace approved logos.
- Modify application screenshots.
- Generate new promotional images.
- Change approved brand colors or typography.
- Modify the Flutter application.
- Modify the Remotion project.
- Select hosting.
- Configure production deployment.
- Stage or commit files.
- Create Git remotes.
- Push changes.
- Deploy.
- Start Stage 06 automatically.

Focus exclusively on the official Immersive Hero.

## 21. Technical validation

Run all existing project validation commands.

At minimum:

```bash
npm run check
npm run lint
npm run format:check
npm run build
```

Run the existing internationalization and navigation tests using their actual configured npm scripts.

Extend focused tests for new translation keys and Hero integration where appropriate.

Verify the development and production preview environments.

Test both localized Home pages at:

- 320px.
- 360px.
- 390px.
- 768px.
- 1024px.
- 1280px.
- 1440px.
- 1920px.

Include checks for:

- English and Brazilian Portuguese.
- Keyboard navigation.
- JavaScript disabled.
- Reduced-motion preferences.
- Text enlargement to 200%.
- Smartphone image proportions.
- Headline wrapping.
- CTA layout.
- Header interaction.
- Footer integration.
- Screenshot loading.
- Browser console errors.
- Network errors.
- Horizontal overflow.
- Unexpected layout shifts.

Verify that the old foundation counter is no longer included in the public Home.

Verify that internal previews remain excluded from production.

Verify all 46 previously recorded asset, font, and license checksums.

Report any unexpected differences.

Do not invent browser test results.

## 22. Visual review deliverables

Capture actual browser screenshots after the entrance animation has completed.

Save the following files where available:

```text
docs/qa/stage-05/
├── hero-en-1440.png
├── hero-en-1920.png
├── hero-en-390.png
├── hero-pt-br-1440.png
├── hero-pt-br-390.png
├── hero-pt-br-320.png
├── hero-reduced-motion.png
└── home-current-full.png
```

If practical, also record a short screen capture demonstrating the entrance animation.

Do not generate fictional screenshots.

Clearly identify which viewport tests were emulated.

## 23. Documentation updates

Update the relevant project documentation.

Include:

- README.md
- docs/ARCHITECTURE.md
- docs/DESIGN_SYSTEM.md, if necessary
- docs/MOTION_SYSTEM.md
- docs/COMPONENT_LIBRARY.md
- docs/CONTENT_GUIDELINES.md
- docs/DEVELOPMENT_PROGRESS.md
- docs/DECISIONS.md

Create:

- docs/STAGE_05_REPORT.md
- prompts/05-immersive-hero.md

Document:

- Hero component architecture.
- Approved content implementation.
- Portuguese translation decisions.
- SmartphoneMockup component usage.
- Responsive layout behavior.
- Animation sequence.
- Reduced-motion behavior.
- Performance decisions.
- Accessibility verification.
- CTA activation dependencies.
- Removed temporary foundation files.
- Remaining limitations.

## 24. Final report

Write the final report in Brazilian Portuguese.

Include:

### Implementation summary

Describe the completed official Hero.

### Visual implementation

Describe the headline, composition, smartphone mockup, background, and responsive behavior.

### Motion

Report the actual entrance sequence, timing, implementation method, and reduced-motion behavior.

### Internationalization

Confirm both localized Home pages and identify any new translations requiring review.

### CTA status

Clearly report which destinations are implemented and which remain unavailable.

### Technical validation

Report actual results for all required checks, tests, builds, and browser validation.

### Performance

Report available measurements, image optimization decisions, and any new client-side JavaScript.

### Asset and repository integrity

Confirm existing asset preservation and Git repository status.

### Visual review

Provide actual local URLs, screenshot paths, and any available animation recording.

### Limitations

Identify unresolved issues and implementation decisions that require user approval.

### Development progress

If all mandatory acceptance criteria have been met:

- Stage 05: Technically complete, awaiting visual approval.
- Implementation progress: 5/20.
- Stage 06 — Responsive Brand Film: Awaiting user authorization.

Otherwise, report partial completion and explain what remains.

## 25. Acceptance criteria

Stage 05 is technically complete only when:

- The official Immersive Hero is implemented.
- Both localized Home pages work.
- The approved English content is preserved.
- The existing Design System is reused.
- The authentic Home Feed screenshot is displayed.
- The reusable smartphone mockup preserves screenshot proportions.
- The responsive composition works.
- Entrance animations respect accessibility requirements.
- Reduced-motion behavior works.
- Existing Header and Footer remain functional.
- CTA availability is handled correctly.
- Temporary foundation content is removed.
- All required validation commands pass.
- Existing assets remain unchanged.
- Development-only previews remain private to development.
- Documentation is updated.
- No future Home sections have been implemented.
- No backend or deployment has been configured.
- No commits or pushes have occurred.

Stop after completing Stage 05.

Do not begin Stage 06.

Wait for explicit visual approval and user authorization.