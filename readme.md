# replicatekit-nuxt

UI kit marketplace and design system showcase built with **Nuxt 4**, **Vue 3**, **Tailwind CSS v4**, and **Pinia**, structured around **MVVM** and **SOLID** principles.

## Tech Stack

- **Nuxt 4** (`nuxt@4.7.x`) — File-based routing, SSR/hydration, `runtimeConfig`, `useAsyncData`, `useCookie`, and `$fetch`
- **Vue 3 + TypeScript** — Strict `<script setup lang="ts">` components
- **Tailwind CSS v4** (`@tailwindcss/vite`) — CSS-first `@theme` tokens and modular stylesheets
- **Pinia** (`@pinia/nuxt`) — Lightweight, SSR-safe Setup Store for global authentication state
- **Progressive HTML Sanitization** — Native browser Sanitizer API (`Element.setHTML`) with code-split DOMPurify fallback
- **Prettier** — Automated formatting for TS, Vue, CSS, and JSON (with `*.md` ignored via `.prettierignore`)
- **Bun** — Default package manager and task runner (`Node.js >= 24.0.0`)

## Architecture (MVVM + SOLID)

```text
app/
├── assets/
│   ├── css/
│   │   ├── main.css          # Tailwind v4 entry point importing functional CSS modules
│   │   ├── theme.css         # @theme tokens (Poppins font, navy & brand colors)
│   │   ├── base.css          # Global typography, smooth scroll, focus outlines
│   │   ├── layout.css        # Sticky header glassmorphism & section containers
│   │   ├── components.css    # Pill buttons, accessible inputs, and card surfaces
│   │   └── utilities.css     # Custom @utility rules (no-scrollbar)
│   └── img/                  # Brand logos, illustrations, and UI icons
├── models/                   # Model: Immutable interfaces, DTOs, and static datasets
├── services/                 # Contracts (DIP/ISP) + $fetch, Cookie, Repository & Sanitizer adapters
├── stores/                   # Pinia Setup Store for authenticated user session
├── viewmodels/               # ViewModel: Reactive state, actions, and DI factories
├── views/                    # View: Layouts and presentational UI components
│   ├── layouts/              # Default application shell
│   └── components/           # Presentational components (layout, home, catalog, product, auth, pricing)
└── pages/                    # Thin Nuxt routes wiring ViewModels to Views
```

## Routes

| Route | Description |
| :--- | :--- |
| `/` | Homepage with hero banner, top categories, and newest items |
| `/categories` | Full catalog of design kit categories |
| `/categories/:id` | Products belonging to a specific category |
| `/product-details/:id` | Product gallery, sanitized description, features, and download/subscribe CTA |
| `/pricing` | Basic & Gold subscription plans with checkout flow |
| `/study-case` | Case studies section |
| `/login` | Accessible Sign In page |
| `/register` | Accessible Sign Up page with pro benefits |
| `/success` | Subscription payment confirmation page |

## Getting Started

### 1. Configure Environment

Copy `.env.example` to `.env` (already pre-configured for local development):

```sh
cp .env.example .env
```

```env
NUXT_PUBLIC_API_URL=https://zullkit-backend.belajarkoding.com
```

### 2. Install Dependencies

```sh
bun install
```

### 3. Run Development Server

```sh
bun run dev
```

### 4. Typecheck, Build & Format

```sh
bun run typecheck
bun run build
bun run format:check
```

## License

Private project maintained by `@nuhptr`.
