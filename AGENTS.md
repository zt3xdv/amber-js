Default to using Bun instead of Node.js, but still use npm.

- Use `bun <file>` instead of `node <file>` or `ts-node <file>`
- Use `bun test` instead of `jest` or `vitest`
- Use `bun check` instead of `tsc --noEmit`
- Use `bun build <file.html|file.ts|file.css>` instead of `webpack` or `esbuild`
- Use `bunx <package> <command>` instead of `npx <package> <command>`
- But always use `npm install --no-bin-links --prefer-offline` and `npm run <scripr>`
- Bun automatically loads .env, so don't use dotenv nor process.loadEnvFile().

## Modules

All the code should be modular, and each file should not surpass ~200 lines.
Also always use the right folders, e.g `src/typws`, `src/utils`, ...

## Types

Always write types on `src/types/<type>.ts`, by modules.

## Type checking

Use `bun check` to type check the project. It reads `tsconfig.json` and reports the same errors as `tsc`.

- `bun check src/index.ts` checks one file and what it imports
- `bun --check src/index.ts`, `bun test --check` and `bun build --check` type check first, and do nothing else if there is an error

For more information, read the Bun API docs in `node_modules/bun-types/docs/**.mdx`, always when using a Bun api.
Since the apis you know could be outdated.
