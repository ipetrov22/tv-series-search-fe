# TV Series Search

Search and view details of TV series using [TVmaze API](https://www.tvmaze.com/api).

**Live version:** https://tv-series-search-fe.vercel.app

## Features

- Search that updates as you type and keeps the search term in the URL
- Details page with a description, key facts, seasons and main cast, which can be opened from a direct link
- Top-rated series on the start page
- Feedback for slow connections, being offline, errors and empty results
- Responsive layout for mobile and desktop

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

## Project structure

```
src/
  api/         TVmaze client, response types and caching setup
  assets/      Images
  components/  UI shared between pages
  hooks/       Shared hooks
  pages/       One entry per route, with the components only that page uses
  styles/      Global styles and theme colours
  test/        Test setup and saved API responses
  types/       The app's own types
  utils/       Small helpers
```

## Technical decisions

- **TanStack Query** handles caching, retries and cancelling outdated requests. Small `fetch` client adds a timeout and turns failures into typed errors, so each one gets its respective message.
- **API responses are converted to the app's own types** in `api/mappers.ts`. Components don't depend on the TVmaze format. This would allow API provider switching in the future easily by changing mostly the mapping strategy.
- **The URL holds the search term** instead of component state, so refreshing, sharing a link and going back all work.
- **Descriptions are converted to plain text.** TVmaze sends them as HTML and this avoids injecting it into the page. Another possible solution is a parsing library that safely handles HTML, but it's overkill for our use case.
- **Tests run against saved TVmaze responses** using MSW. They go through the real routes and the `fetch` client and never call the real API.

## API limitations

- Search returns at most 10 results and has no pagination.
- There is no endpoint for popular series. The start page shows the best rated from the first page of TVmaze's full list. This wasn't a requirement, but the home page looked too empty to me and decided to add it.

## With more time

I focused on the required features and tests, with more time I'd consider:

- Searching by keywords, not only titles (e.g. finding "Andor" when searching for "Star Wars"). The API doesn't support this, so it would need a backend with its own search index or another API provider
- Saving favorite series and organising them into lists, stored in the browser
- Skeleton placeholders instead of a spinner for loading state
- Browsing all series, with a "Load more" button
- An episode list for each season
- Checking API responses at runtime with Zod
- End-to-end tests with Playwright
- Localisation. Series descriptions would mostly stay in English as that's what TVmaze provides, but an API with translations could return them based on the user's language through a language header

## Working with AI

See [AI_WORKFLOW.md](./AI_WORKFLOW.md) for how I'd approach this task with AI tools.
