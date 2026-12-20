# Building this with AI

How I'd approach this assignment using AI tools such as Claude Code from start to finish. AI does much of the typing, while I make the decisions and review what gets merged.

## 1. Understand the task

- Turn the assignment into a short list of requirements and keep optional ideas separate.
- Check TVmaze API docs and call the API to look at real responses before planning. This shows the limits early, such as search returning at most 10 results.

## 2. Design first

- Create the design in Claude Design before writing any code: the search page and the details page, on mobile and desktop.
- Include states such as loading, slow connection, offline, error, no results and missing images.
- Pick colours, fonts and spacing in the design, then define them in the Tailwind theme so every component uses them.

It's much quicker to change a design than finished components and the AI gets a clear target instead of guessing.

## 3. Set up the project

- Set up TypeScript, linting, formatting, tests and CI before any features. The AI can then check its own work.
- Add a short `CLAUDE.md` with the commands and conventions: folder structure, named exports, `type` over `interface`, when to write comments, etc.

## 4. Plan in small steps

- Ask for a plan before any code, question it and remove what the task doesn't need. For bigger tasks another model can review the plan first.
- Split the work into small pull requests.

## 5. Build one step at a time

- Give the AI one step, with the relevant part of the design and a clear definition of done.
- Use saved API responses in the tests, not data the AI makes up.
- Commit after each working step, so a wrong step is easy to undo.

## 6. Review and verify

- Read every change and ask why when something isn't clear. If I can't explain it, it doesn't get merged.
- Ask for a second review in a new session or even by another model which hasn't seen the reasoning behind the code.
- Test the app in the browser: slow network, offline, invalid links, small screens. Compare with the design.

## What to watch out for

- **Overengineering.** AI tends to add options, abstractions and stuff nobody asked for.
- **Outdated knowledge.** Library versions and APIs need checking against the current docs.
- **Tests that prove little.** Passing tests can still miss real behaviour, so I check what they actually cover.
