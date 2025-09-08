# Jetil Platform

> Jetil web platform, based on **Feature-Sliced Design**, **Vite**, and **TypeScript**.

---

## 🚀 Stack

- **Vite** — blazing fast dev server and bundler
- **TypeScript** — static type safety
- **React 19** — functional components
- **Feature-Sliced Design (FSD)** — scalable architecture
- **Redux Toolkit** — app state management
- **React Router 6+** — nested routing
- **ESLint + Prettier** — consistent code style
- **Husky + lint-staged** — git hooks for safe commits

---

## 🧠 Project Structure (FSD)

```
src/
├── app/              # Entry point: routing, providers
├── pages/            # Route-based pages
├── features/         # Isolated user scenarios (e.g. sign-in)
├── entities/         # Domain entities (e.g. user, theme)
├── shared/
│   ├── ui/           # Reusable UI components
│   ├── config/       # App-wide config (store, i18n, axios)
│   └── lib/          # Shared utilities
```

📌 See [feature-sliced.design](https://feature-sliced.github.io/documentation/ru/docs) for more.

---

## 📦 Scripts

| Command           | Description                |
| ----------------- | -------------------------- |
| `npm run dev`     | Start local dev server     |
| `npm run build`   | Production build           |
| `npm run lint`    | Run ESLint on source files |
| `npm run format`  | Format code using Prettier |
| `npm run prepare` | Husky hook install         |

---

## 🧪 Git Hooks

- **Pre-commit**:
  - Lint code with ESLint
  - Check formatting with Prettier
- **Commit-msg**:
  - Validate conventional commit format via Commitlint

---

## ✅ Commit Conventions

This project follows [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):

```
feat:     new feature
fix:      bug fix
refactor: code refactor
chore:    tooling, config, infra
docs:     documentation
test:     adding or updating tests
```

Example:

```
feat: add theme slice and toggle logic
```

---

## 🤝 Contributing

- Follow commit conventions
- Respect FSD boundaries
- Keep logic and view separate
- Open MR against `dev` branch

---
