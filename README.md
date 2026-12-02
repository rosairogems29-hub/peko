# PEKOOC Marketplace

A responsive shopping and gifting marketplace preview built with React, TypeScript, TanStack Start, Vite, and Tailwind CSS.

## Requirements

- Node.js 20 or later (use the version supported by the installed Vite/TanStack dependencies)
- npm or Bun

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available scripts

```bash
npm run build
npm run preview
npm run lint
npm test
```

## Project notes

- The current catalogue contains development sample products and illustrative prices. It is not connected to live inventory, sellers, payment processing, or a production AI service.
- Do not accept real payments or promise stock/delivery based on this preview.
- Keep API keys and secrets out of source control. Use environment variables and a private deployment configuration for any future integrations.
- The app currently uses the Lovable TanStack/Vite configuration package in `vite.config.ts`; keep that dependency unless you intentionally migrate the build configuration.

## GitHub setup

Create a new empty GitHub repository, extract this ZIP, and upload the **contents of the `PEKOOC` folder** to the repository root. Commit the files to the `main` branch.

## Current scope

This is the PEKOOC branded marketplace preview. Customer accounts, live AI recommendations, seller tools, verified inventory, payment processing, checkout fulfilment, and the full Gift Box Builder remain future implementation phases.
