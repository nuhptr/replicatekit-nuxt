# agents.md — ReplicateKit Nuxt

Guidance for AI coding agents and contributors working on `replicatekit-nuxt`.

## Stack & Runtime

- **Framework**: Nuxt 4 (`app/` directory structure, `compatibilityDate: "2025-07-15"`)
- **UI & Styling**: Vue 3 (`<script setup lang="ts">`) + Tailwind CSS v4 (`@tailwindcss/vite`)
- **State Management**: Pinia (`@pinia/nuxt` Setup Store) + Nuxt `useCookie` for SSR-safe auth tokens
- **HTTP Client**: Nuxt built-in `$fetch` (`ofetch`) wrapped behind `IHttpClient`
- **Package Manager**: `bun` (`bun install`, `bun run dev`, `bun run build`, `bun run typecheck`)
- **Node.js**: `>=24.0.0`

## Architecture: MVVM + SOLID

```text
app/
├── assets/css/     # Modular Tailwind v4 stylesheets split by responsibility
├── models/         # M: Immutable domain types, DTOs, and static datasets
├── services/       # Abstractions (contracts.ts) + HTTP, Cookie, Repository, and Sanitizer adapters
├── stores/         # Pinia Setup Stores (global SSR-safe auth session)
├── viewmodels/     # VM: Reactive presentation state, actions, and DI factories
├── components/     # V: Pure presentational Vue components (zero hardcoded domain datasets)
├── layouts/        # Nuxt layout shells
└── pages/          # Thin file-based route binders wiring ViewModels to Views
```

### Mandatory SOLID Rules

- **SRP**: Models own domain contracts; Repositories own API endpoints; Pinia owns global auth state; ViewModels own presentation logic; Components render props and emit events only.
- **OCP**: Extend UI via props/variants/slots (e.g., `PricingCard`, `CategoryGrid`, `FeatureIcon`) and extend services via injectable interfaces.
- **LSP**: Any concrete implementation of `IHttpClient`, `ITokenStorage`, `IAuthRepository`, `ICatalogRepository`, `ICheckoutRepository`, or `IHtmlSanitizer` must be cleanly substitutable.
- **ISP**: Pass narrow slices to components (e.g., `UserMenuSummary`, `ProductSidebarData`) and keep repository interfaces segregated by domain.
- **DIP**: ViewModels and stores depend on abstractions in `app/services/contracts.ts` injected via optional factory parameters.

## Styling Conventions

- Stylesheets are split by function under `app/assets/css/`:
  - `main.css` — Entry point importing `tailwindcss` and all modular sheets
  - `theme.css` — `@theme` design tokens (`--font-sans`, `--color-navy`, brand tokens)
  - `base.css` — Global base resets, typography, `:focus-visible` outlines
  - `layout.css` — Sticky header glassmorphism and section containers
  - `components.css` — Shared button, input, and card recipes
  - `utilities.css` — Custom Tailwind v4 `@utility` rules (e.g., `no-scrollbar`)
- Always use canonical Tailwind CSS v4 utilities (`size-*`, `leading-snug!`, `h-137.5`, etc.).

## Code Quality & Documentation

- Document all modules, interfaces, classes, factories, composables, and Vue `<script setup>` blocks with JSDoc (`/** ... */`).
- Formatting is enforced via `.prettierrc`; Markdown files (`*.md`) are intentionally excluded in `.prettierignore`.
- Verify changes with:
  ```sh
  bun run typecheck
  bun run build
  bun run format:check
  ```
- Keep repository index files lowercase (`readme.md`, `agents.md`).
