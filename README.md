# Mohd Harish - Portfolio

Portfolio V2 is a lightweight Next.js portfolio for Mohd Harish, a software engineer and Computer Science student focused on backend engineering, cloud infrastructure, AI, and cybersecurity.

## Stack

- Next.js 16 App Router with Turbopack
- React 19 and TypeScript 5
- Tailwind CSS 4

## Structure

```text
src/
  app/                 Routes and metadata
  components/portfolio Project cards
  components/site      Navigation and footer
  lib/                 Typed portfolio content and shared URLs
```

The portfolio lives at `/`. The legacy `/work` and `/about` links redirect to sections on that page. `/resume` redirects to the PDF.

## Local development

```bash
npm ci
npm run dev
```

The homepage renders using local data, fonts, and images.

## Validation

```bash
npm run lint
npm run build
```

The resume PDF is served from `public/assets/MohdHarish_Resume.pdf`.
