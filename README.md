# TV Series Search

Search TV series and view their details, powered by the [TVmaze API](https://www.tvmaze.com/api).

## Requirements

- [Node.js](https://nodejs.org/) 26 - with [nvm](https://github.com/nvm-sh/nvm), run `nvm install` in the project folder to pick it up from `.nvmrc`
- [pnpm](https://pnpm.io/) 12 - install it with `npm install -g pnpm`

## Getting started

```bash
pnpm install
pnpm dev
```

The app runs at http://localhost:5173.

## Scripts

| Command              | Description                             |
| -------------------- | --------------------------------------- |
| `pnpm dev`           | Start the dev server                    |
| `pnpm build`         | Typecheck and build for production      |
| `pnpm preview`       | Preview the production build            |
| `pnpm test`          | Run the tests                           |
| `pnpm test:watch`    | Run the tests in watch mode             |
| `pnpm test:coverage` | Run the tests with a coverage report    |
| `pnpm lint`          | Lint with oxlint                        |
| `pnpm typecheck`     | Typecheck with TypeScript               |
| `pnpm format`        | Format with Prettier                    |
| `pnpm format:check`  | Check formatting without changing files |
