/**
 * Minimal type for the one Node.js function `src/content.config.ts` uses at
 * build time, so the project does not need the full `@types/node` package.
 */
declare module 'node:fs/promises' {
  export function readFile(path: string, encoding: 'utf-8'): Promise<string>;
}
