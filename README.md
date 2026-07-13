# hackathon-kit

A reusable starting point for hackathons: a working Next.js + TypeScript +
Tailwind + shadcn/ui app, plus the prep and demo docs that actually move the
needle on judging day.

Companion iOS kit: [hackathon-kit-ios](https://github.com/sophieclin/hackathon-kit-ios)
(SwiftUI + XcodeGen).

## Use this for a new hackathon

This repo is a GitHub template — click **"Use this template"** on GitHub to
spin up a fresh repo for your next event, or:

```bash
gh repo create my-new-hackathon-project --template sophieclin/hackathon-kit --public --clone
cd my-new-hackathon-project
npm install
cp .env.example .env.local
npm run dev
```

## What's in the box

- **App**: Next.js (App Router) + TypeScript + Tailwind v4 + shadcn/ui
  (`button`, `card`, `input`, `label`, `badge`, `dialog`, `textarea`, `tabs`,
  `sonner` toast already installed)
- **Wiring check**: [src/app/page.tsx](src/app/page.tsx) has a working
  frontend → API round trip via [src/app/api/example/route.ts](src/app/api/example/route.ts)
  so you can confirm the stack works before building on top of it
- **Docs**:
  - [docs/pre-hackathon-checklist.md](docs/pre-hackathon-checklist.md) — do this before you arrive
  - [docs/demo-day-playbook.md](docs/demo-day-playbook.md) — de-risking the live demo, pitch structure
  - [docs/pitch-outline.md](docs/pitch-outline.md) — copy-paste slide outline

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Adding more shadcn/ui components

```bash
npx shadcn@latest add <component-name>
```

## Deploying

Import the repo at [vercel.com/new](https://vercel.com/new) — zero config
needed. Set any environment variables from `.env.local` in the Vercel project
settings before you deploy for real.
