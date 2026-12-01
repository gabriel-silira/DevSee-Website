# DevSee Website — Stage 00: Workspace & Asset Organization

## 1. Context

We are preparing the official DevSee website.

The entire visual planning phase has been completed and approved, including all ten page types, the eleven Home sections, the brand identity, motion concepts, and technical architecture.

Approved technology stack:

- Astro
- React
- TypeScript
- Tailwind CSS
- Motion
- SVG
- MDX
- Supabase (future Waitlist integration)
- English and Brazilian Portuguese
- Independent repositories
- Hosting provider to be decided later

The current workspace contains the DevSee Website Foundation Pack, including documentation, brand assets, application screenshots, institutional imagery, videos, and implementation instructions.

Before starting Stage 01 — Project Foundation, we need to organize and validate the entire workspace.

This is Stage 00, a preparation stage. It is not an implementation stage.

## 2. Primary objective

Prepare a clean, consistent, well-documented project structure that will serve as the foundation for all twenty implementation stages.

Organize the existing files, validate their integrity, establish naming conventions, and ensure that the project is ready for development.

Do not start programming the website.

## 3. Mandatory restrictions

During this stage, you MUST NOT:

- Initialize an Astro application.
- Install npm dependencies.
- Create package.json or package-lock.json.
- Create application configuration files.
- Implement HTML, CSS, JavaScript, TypeScript, Astro, or React components.
- Implement any website page.
- Create temporary website pages.
- Implement animations.
- Configure Supabase.
- Configure authentication.
- Create databases.
- Configure hosting or deployment.
- Choose a hosting provider.
- Generate fictional screenshots.
- Redesign or replace official brand assets.
- Modify the Flutter application.
- Modify the Remotion project.
- Delete existing user files.
- Commit or push changes.
- Create a remote repository.
- Start Stage 01 automatically.

Temporary local scripts may be used strictly for file inspection, organization, and asset validation. Do not include them as application source code.

## 4. Workspace inspection

Before making any changes:

1. Identify the current working directory.
2. Confirm that it is the independent DevSee Website workspace.
3. Inspect all existing files and directories.
4. Inspect Git status if a repository already exists.
5. Preserve existing user changes.
6. Identify duplicated, misplaced, missing, or incorrectly named files.
7. Inspect the actual files rather than relying only on filenames.
8. Read AGENTS.md, README.md, and every document inside docs/.
9. Read the existing Stage 01 prompt.
10. Inspect the existing asset manifest.

Do not initialize Git if the repository does not already exist. Report its status instead.

If the Foundation Pack has already been extracted, organize its existing contents without extracting duplicate copies.

## 5. Sources of truth

The approved project documentation must remain the primary source of truth.

Review:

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
- docs/asset-manifest.csv
- prompts/01-foundation.md

Do not rewrite approved specifications unnecessarily.

If conflicting instructions are discovered, prioritize the latest explicitly approved user decision and document the conflict.

Do not invent missing decisions.

## 6. Target project structure

Organize the workspace according to the following architecture.

```text
devsee-website/
│
├── AGENTS.md
├── README.md
│
├── docs/
│   ├── PROJECT_OVERVIEW.md
│   ├── ARCHITECTURE.md
│   ├── DESIGN_SYSTEM.md
│   ├── MOTION_SYSTEM.md
│   ├── PAGE_SPECIFICATIONS.md
│   ├── ASSET_INVENTORY.md
│   ├── CONTENT_GUIDELINES.md
│   ├── SEO_STRATEGY.md
│   ├── WAITLIST_SPEC.md
│   ├── DEVELOPMENT_PROGRESS.md
│   ├── DECISIONS.md
│   └── asset-manifest.csv
│
├── prompts/
│   ├── 00-workspace-organization.md
│   └── 01-foundation.md
│
├── public/
│   ├── brand/
│   ├── videos/
│   ├── posters/
│   ├── icons/
│   ├── fonts/
│   └── og/
│
├── src/
│   ├── assets/
│   │   ├── brand/
│   │   ├── images/
│   │   ├── illustrations/
│   │   └── screenshots/
│   │       └── v0.1/
│   │
│   ├── components/
│   │   ├── global/
│   │   ├── ui/
│   │   ├── home/
│   │   ├── features/
│   │   ├── roadmap/
│   │   ├── devlogs/
│   │   ├── article/
│   │   ├── changelog/
│   │   ├── about/
│   │   ├── legal/
│   │   ├── errors/
│   │   ├── waitlist/
│   │   ├── motion/
│   │   └── mdx/
│   │
│   ├── content/
│   │   ├── devlogs/
│   │   ├── changelog/
│   │   └── legal/
│   │
│   ├── data/
│   ├── i18n/
│   ├── layouts/
│   ├── lib/
│   ├── pages/
│   ├── styles/
│   └── types/
│
├── assets-originals/
│   └── photography/
│
├── assets-review/
│
├── supabase/
│   └── migrations/
│
├── tests/
│   ├── unit/
│   └── e2e/
│
└── .github/
    └── workflows/
```

This is the complete target architecture, not a requirement to implement every directory immediately.

During Stage 00:

- Create directories needed to organize existing files.
- Document the remaining future directories in the architecture specification.
- Do not create unnecessary empty directories.
- Do not create empty component files.
- Do not create placeholder implementation files.
- Do not create artificial assets.

Future implementation directories should be created when their corresponding development stages begin.

## 7. Brand asset organization

The five supplied original brand assets must remain available in public/brand/.

Expected files:

```text
public/brand/
├── devsee-app-icon.png
├── devsee-horizontal.png
├── devsee-vertical.png
├── webnest-logo.png
└── webnest-symbol.png
```

Validate the existing files.

Preserve the original:

- Geometry
- Typography
- Gradients
- Colors
- Proportions
- Resolution
- Transparency, when present

The supplied brand assets are authoritative references.

Do not redraw the DevSee or WebNest logos.

The original WebNest symbol is preferred over generated alternatives.

### Review-only brand assets

Keep generated transparent logo variants inside assets-review/.

Inspect the existing review candidates, including the compact horizontal logo, isolated DevSee symbol, vertical transparent logo, WebNest transparent logo, and generated WebNest symbol.

Some generated assets may contain transparency artifacts or edge residues.

Do not move unapproved candidates into the production asset directory.

Do not remove backgrounds, retouch, regenerate, or vectorize logos during Stage 00.

Document any visual or technical issues for later review.

## 8. Application screenshots

Organize the six authentic DevSee v0.1 screenshots inside:

```text
src/assets/screenshots/v0.1/
├── home-feed.webp
├── explore.webp
├── code-sharing.webp
├── projects.webp
├── devlogs.webp
└── profile.webp
```

These are screenshots of the existing Flutter application.

They represent the current UI Prototype milestone with demonstration data.

Requirements:

- Preserve their original aspect ratio.
- Preserve the original interface.
- Do not recreate the screenshots.
- Do not edit interface elements.
- Do not recompress the WebP files unnecessarily.
- Do not add smartphone mockups.
- Do not translate the existing screenshot content.
- Do not change application demonstration data.

Validate their actual dimensions, formats, file sizes, and integrity.

If the original PNG captures are unavailable, document their absence without treating it as a blocker for using the supplied WebP assets.

## 9. Institutional photography

Organize the three institutional images inside:

```text
src/assets/images/
├── developers.webp
├── makers.webp
└── learners.webp
```

Their original PNG versions should remain inside:

```text
assets-originals/photography/
├── developers.png
├── makers.png
└── learners.png
```

These images represent the three DevSee audiences:

- Developers — purple lighting.
- Makers — blue lighting.
- Learners — mint lighting.

They are AI-generated institutional illustrations and must not be described as photographs of actual DevSee employees, users, or community members.

Preserve their visual consistency.

### Founder photograph restriction

The project owner has explicitly decided that the website will not contain a personal founder photograph.

Do not create, request, generate, or reserve a placeholder for a founder portrait.

The Meet the Creators and Behind DevSee sections will use a neutral graphical role symbol, the approved founder handle, and the official WebNest identity.

Ensure this decision is reflected consistently throughout the documentation.

## 10. Brand Film organization

Preserve the available web video versions:

```text
public/videos/
├── devsee-brand-film-portrait.mp4
├── devsee-brand-film-landscape.mp4
└── devsee-brand-film-landscape.webm
```

Preserve the corresponding posters:

```text
public/posters/
├── devsee-brand-film-portrait.webp
└── devsee-brand-film-landscape.webp
```

Validate available media metadata using installed tools where possible.

Record:

- Resolution.
- Duration.
- Frame rate.
- Codec.
- File size.
- Aspect ratio.
- Audio availability.
- File integrity.

Do not re-encode or modify the videos.

Do not generate new posters during this stage.

Do not implement the video player.

If media inspection tools are unavailable, report the limitation rather than inventing metadata.

## 11. Asset manifest

Validate and update:

`docs/asset-manifest.csv`

The manifest should contain verified information about each available media asset.

Include, when applicable:

- Asset identifier.
- Category.
- Filename.
- Relative path.
- Format.
- Width.
- Height.
- File size in bytes.
- SHA-256 checksum.
- Source or provenance.
- Intended usage.
- Review status.
- Relevant notes.

Use actual file information.

Distinguish between:

- Official original assets.
- Optimized web assets.
- Authentic application screenshots.
- AI-generated institutional imagery.
- Review-only generated assets.
- Pending assets.

Compare existing checksums before changing the manifest. Investigate and report unexpected differences.

Never update a checksum simply to conceal an integrity mismatch.

If files are renamed or moved, update their documented paths without changing the original media contents.

## 12. Naming conventions

Standardize asset naming according to these rules:

- Lowercase filenames.
- Kebab-case.
- No spaces.
- No unnecessary duplicate suffixes.
- Descriptive names.
- Consistent file extensions.
- Stable identifiers for published assets.
- Explicit version folders for application screenshots.

Examples:

```text
devsee-horizontal.png
devsee-symbol.png
webnest-symbol.png
home-feed.webp
code-sharing.webp
developers.webp
devsee-brand-film-landscape.mp4
```

Preserve official naming conventions already established in the Foundation Pack.

Do not rename files unnecessarily.

Before moving or renaming an existing file, check whether documentation references its current path.

## 13. Pending asset inventory

Document the following assets as future work:

- Reviewed compact transparent DevSee logo.
- Reviewed isolated DevSee symbol.
- Production-ready transparent brand variants.
- Favicon.
- Apple Touch Icon.
- Additional web icon resolutions.
- Official font files and license verification.
- DevLog editorial covers.
- Open Graph images.
- Additional approved product screenshots, if required later.

Do not generate these assets now.

The absence of these materials must not prevent completion of Stage 00 unless an essential existing source asset is missing.

## 14. Documentation consistency

Review and update the documentation where necessary to ensure that it reflects the latest approved decisions:

- Astro + React + TypeScript.
- Static-first architecture.
- Independent repositories.
- Hosting provider undecided.
- English as the primary language.
- Brazilian Portuguese support.
- DevSee App v0.1 is a UI Prototype.
- No public application release yet.
- Changelog covers only the DevSee App.
- No founder photograph.
- All ten page types approved.
- All eleven Home sections approved.
- Existing brand assets and application screenshots preserved.
- Legal documents require final review before publication.
- No production backend configured.
- No public deployment authorized.

Do not change approved headlines, visual directions, page structures, brand colors, or animation concepts.

## 15. Development progress

Update docs/DEVELOPMENT_PROGRESS.md to include:

**Stage 00 — Workspace & Asset Organization**

Treat Stage 00 as a preparation milestone preceding the original twenty implementation stages.

Do not renumber or change the existing implementation roadmap.

After successful completion, the expected project status is:

- Visual planning: Complete.
- Technical architecture: Approved.
- Documentation: Organized.
- Workspace organization: Complete.
- Available assets: Inventoried and validated.
- Implementation progress: 0/20.
- Stage 01: Ready to begin.
- Hosting: Pending decision.
- Deployment: Not started.

Only mark Stage 00 complete if its acceptance criteria have been verified.

## 16. Environment verification

Without installing or updating anything, inspect:

- Node.js availability and installed version.
- npm availability and installed version.
- Git availability.
- Current operating system.
- Current working directory.
- Available image inspection tools.
- Available video inspection tools.

Report the results.

Do not modify system settings.

Do not install SDKs, dependencies, package managers, or development tools.

Do not change global Node.js or npm installations.

## 17. Final workspace validation

Before completing Stage 00:

1. Verify all expected documentation files.
2. Verify the six application screenshots.
3. Verify the three institutional images.
4. Verify the five original brand assets.
5. Verify the three available web video files.
6. Verify the two video posters.
7. Confirm original and review-only assets remain separated.
8. Check for empty or corrupted media files.
9. Verify all manifest paths.
10. Validate file checksums.
11. Identify missing assets and unresolved issues.
12. Confirm no application source code was created.
13. Confirm no npm dependencies were installed.
14. Confirm no hosting or database was configured.
15. Confirm no existing user files were deleted.
16. Verify Git status if applicable.

## 18. Final deliverables

Provide:

- A clean and organized workspace.
- Updated asset inventory.
- Validated asset manifest.
- Updated documentation where necessary.
- Stage 00 preparation instructions saved as prompts/00-workspace-organization.md.
- The existing Stage 01 prompt preserved, with any necessary preflight references updated.
- An accurate development progress record.
- A final workspace preparation report.

## 19. Final report

Write the final report in Brazilian Portuguese.

Include:

### Workspace summary

- Working directory.
- Operating system.
- Git status.
- Node.js version.
- npm version.

### Project structure

Display the actual resulting directory tree.

Do not report planned directories as already created.

### Asset validation

Report the number of available, validated, missing, and review-only assets.

### File changes

List all created, moved, renamed, and updated files.

### Integrity

Confirm whether the original assets were preserved.

Report checksum mismatches and validation limitations.

### Pending items

Identify any outstanding materials or decisions.

### Implementation status

Confirm explicitly:

- Astro has not been initialized.
- No website programming has started.
- No dependencies have been installed.
- No backend has been configured.
- No hosting provider has been selected.
- No deployment has been performed.
- Implementation progress remains 0/20.

### Next stage

State whether the workspace is ready for Stage 01 — Project Foundation.

## 20. Acceptance criteria

Stage 00 is complete when:

- The workspace is organized.
- Existing files are located in their appropriate directories.
- All available media assets have been inventoried.
- Asset integrity has been checked.
- Documentation reflects the approved project decisions.
- Missing and review-only assets are clearly identified.
- The founder photograph exclusion is respected.
- No application implementation has occurred.
- The original twenty-stage roadmap remains unchanged.
- The workspace is ready for Stage 01.

Stop after completing Stage 00.

Do not initialize Astro.

Do not start Stage 01.

Wait for explicit user approval before proceeding with website implementation.