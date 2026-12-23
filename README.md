# Shmasi-ClassVault

Production-ready bilingual (Persian `fa` / English `en`) academic knowledge platform built with **Astro 5**, **TypeScript**, **Tailwind CSS v4**, **MDX**, **KaTeX**, and **Pagefind**, configured for static deployment on **GitHub Pages** at `https://najasec.github.io/Shmasi-ClassVault/`.

## Key Capabilities

- **Dark Technical Editorial Design System**: High-contrast reading typography (`Inter`, `Vazirmatn`, `JetBrains Mono` self-hosted via Fontsource), restrained 1px hairline structure, zero bloated SaaS templates.
- **First-Class RTL & LTR Support**: Logical CSS layout, Persian-specific line height and tracking, LTR-isolated code blocks and KaTeX equations inside RTL documents, and translation-aware Language Switcher.
- **Zero-UI-Edit Content Workflow**: Add courses or Markdown/MDX lectures in VS Code under `src/content/` and attach PDFs in `public/pdfs/`. Schema validation (`src/content.config.ts`) and `npm run validate` catch metadata or missing-file errors before build.
- **Static Full-Text Search & Filtering**: Build-time **Pagefind** index for GitHub Pages with automatic fallback to a generated static JSON index (`/search-index.json`) during `npm run dev`, plus a `Ctrl+K` / `/` quick search modal.
- **Dedicated PDF Viewer**: Responsive inline native viewer with fullscreen toggle, direct download, metadata strip, mobile advisory, and missing-file error handling.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:4321/Shmasi-ClassVault/fa/` (or `/en/`).

## Build & Validation Commands

| Command | Action |
| :--- | :--- |
| `npm run dev` | Start local Astro dev server |
| `npm run validate` | Validate all course/resource frontmatter, slugs, and PDF paths |
| `npm run check` | Run content validation + `astro check` TypeScript diagnostics |
| `npm run build` | Validate, build static site to `dist/`, and generate Pagefind search index |
| `npm run preview` | Preview the production `dist/` build (including Pagefind search) locally |

## Content Authoring Guides

- English: [`docs/CONTENT_GUIDE.md`](docs/CONTENT_GUIDE.md)
- فارسی: [`docs/CONTENT_GUIDE.fa.md`](docs/CONTENT_GUIDE.fa.md)

## Deployment (GitHub Pages)

1. Push this repository to `https://github.com/NajaSec/Shmasi-ClassVault` on branch `main`.
2. In GitHub repository settings, go to **Settings → Pages → Source** and select **GitHub Actions**.
3. The included workflow `.github/workflows/deploy.yml` runs validation, TypeScript checks, Astro build, Pagefind indexing, and deploys automatically to `https://najasec.github.io/Shmasi-ClassVault/`.
