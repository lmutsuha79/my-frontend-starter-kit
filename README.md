# my-frontend-starter-kit

[![CI](https://github.com/lmutsuha79/my-frontend-starter-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/lmutsuha79/my-frontend-starter-kit/actions/workflows/ci.yml)

A production-style frontend starter: React, TypeScript and Vite, with linting, formatting, tests, commit hooks and CI already set up. Every new project starts from this template.

## Quick start

```bash
nvm use          # switch to the Node version in .nvmrc
npm install      # install dependencies and set up the git hooks
npm run dev      # start the dev server at http://localhost:5173
```

Copy `.env.example` to `.env.local` if the project needs environment variables.

## Scripts

| Command                | What it does                                         |
| ---------------------- | ---------------------------------------------------- |
| `npm run dev`          | Start the dev server with hot reload                 |
| `npm run build`        | Build for production                                 |
| `npm run typecheck`    | Check types with `tsc` (used by CI)                  |
| `npm run preview`      | Serve the production build locally                   |
| `npm run lint`         | Check the code with ESLint                           |
| `npm run format`       | Rewrite files with Prettier                          |
| `npm run format:check` | Check formatting without changing files (used by CI) |
| `npm test`             | Run the tests once (used by CI)                      |
| `npm run test:watch`   | Re-run the tests on every save                       |

## What's included

- **Vite + React + TypeScript**, with `strict: true`
- **ESLint** (flat config) and **Prettier**
- **husky + lint-staged**: staged files are linted and formatted on every commit
- **Vitest + React Testing Library**, with one example test
- **GitHub Actions**: lint, typecheck, test and build on every push and pull request
- **Vercel**: a preview link on every pull request
- A PR template, `.env.example` and `.nvmrc`

## Why I chose each tool

- **Vite:** it replaced Create React App as the standard. The dev server starts fast because it doesn't bundle while you work.
- **TypeScript (strict):** catches bugs at compile time. Starting strict is easy, and turning it on later in an existing project is painful. Pinned to 6.0.x because `typescript-eslint` doesn't support 7 yet.
- **ESLint (flat config):** the most widely used linter, with a large plugin ecosystem (React hooks, accessibility, Testing Library). Flat config is the current format. Together with TypeScript it blocks both accidental and explicit `any`.
- **Prettier:** ends style arguments and noisy diffs. ESLint checks correctness and Prettier checks formatting, so they don't overlap.
- **husky + lint-staged:** git hooks are normally not shared. husky puts them in the repo, and lint-staged runs the checks on staged files only, so commits stay fast.
- **Vitest + Testing Library:** Vitest reuses the Vite config, so there's no second build setup. Testing Library tests what the user sees, not how the code is built, so refactors don't break tests.
- **GitHub Actions:** runs the same checks on a clean machine. Local hooks can be skipped, but CI can't.
- **Vercel:** a live preview for every pull request, so reviewers click the change instead of reading a diff.
- **npm:** ships with Node, so there's nothing extra to install or explain.

## Environment variables

Vite only exposes variables that start with `VITE_` to browser code, and those end up in the built JavaScript, so treat them as public. Never put secrets in a `VITE_` variable. Secrets belong on a server or in a serverless function.

## Using this as a template

Click **Use this template** on GitHub. Only the files are copied, so each new project needs these steps:

1. Run `nvm use` and `npm install`.
2. Update `name` in `package.json` (and in `package-lock.json`) and the badge URL in this README.
3. Connect the repository to Vercel.
4. Turn on branch protection for `main`: require a pull request and require the `check` CI job to pass. On the free plan this needs a public repository.
5. Add any environment variables in `.env.local` and in the Vercel project settings.
