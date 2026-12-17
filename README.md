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

Organisers edit the site through GitHub's website, without installing anything: see the [editing guide](docs/editing-guide.md). In short:

- All editable text and facts live in plain files under `src/content/`: one Markdown file per section page, YAML files for event facts and the Home text, and one file per update and per past edition.
- Only facts the organisers have confirmed are published. A section with `status: pending` shows "Coming soon" and publishes none of its draft text; a single value left empty, such as the venue, shows "TBA".
- Every change goes through a pull request to `main`. The build checks each content file and fails, naming the file and field, if something is wrong, so a broken change is never published.

## Publishing

- `main` is the only long-lived branch and is what https://performance2027.github.io/ shows. Every change, content or code, is a pull request into `main`.
- CI (`.github/workflows/ci.yml`) runs `npm run verify` on each pull request. A ruleset on `main` requires that check to pass, needs no approval, and blocks direct pushes, force pushes and deletion.
- Merging to `main` runs `.github/workflows/deploy.yml`, which verifies, builds and publishes the site to GitHub Pages. It can also be run by hand from the Actions tab.
- Dependabot (`.github/dependabot.yml`) opens a monthly pull request into `main` for each npm package or GitHub Action with a newer version. Review and merge them like any other change.

## Developer notes

- Content schemas are in `src/content.config.ts` (Astro content collections, https://docs.astro.build/en/guides/content-collections/). Adding a new kind of content means adding a collection there and a folder under `src/content/`.
- `src/data/site.ts` reads the collections and exports them, ordered and derived (for example the Venue "TBA"), to pages and components. It holds no content itself.
- Inner section pages render through `src/components/SectionPage.astro`; page-specific blocks go in its slot.
- `src/content/` is excluded from the Prettier check, so cosmetic differences in organiser edits never fail `npm run verify`; schema errors still do.
- Images must have a verified licence that allows reuse. Store them in `src/assets/`, record author, source and licence in `src/content/settings/home.yaml` (or the relevant content file), and show the credit next to the image.

## Possible future improvements

- **Editing screen with forms.** A Git-based CMS such as Pages CMS (https://pagescms.org/docs/) could give organisers a form for each content file. Because the content already lives in plain files under `src/content/`, it could be added later with a configuration file and without moving any content. Check first:
  - cost of the hosted service;
  - whether edits commit to a chosen branch or open pull requests;
  - whether each editor needs their own GitHub account;
  - the write access to this repository that its GitHub App needs.
