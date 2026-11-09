# Performance 2027

Website for Performance 2027 (Astro + TypeScript, GitHub Pages).

## Local development

Requires Node.js `>=22.23.4` (see `.nvmrc`) and `npm ci`.

In VS Code, accept the recommended extensions, then use **Terminal → Run Task**:

- **Website: Dev server** – hot-reload development site.
- **Website: Production preview** – builds, then serves the exact `dist/` output.
- **Website: Verify** – type check, format check and build.

Equivalent commands: `npm run dev`, `npm run build && npm run preview`, `npm run verify`.

## Updating site content

Confirmed conference facts, page status, updates and past editions live in `src/data/site.ts`. Only add information the organisers have approved; never fill gaps from previous editions.

While information is pending, pages show it visibly:

- **Coming soon**: a whole section is not available yet (`status: 'pending'`).
- **TBA**: a single value, such as the venue, is not confirmed yet.

Images must have a verified licence that allows reuse. Store them in `src/assets/`, record author, source and licence in `src/data/site.ts`, and show the credit next to the image.

To publish a section, fill in its page under `src/pages/`, then change its `status` in `src/data/site.ts` so the Home card no longer shows "Coming soon".
