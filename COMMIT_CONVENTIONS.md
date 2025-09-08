# 💬 Git Commit & Branch Naming Conventions

This project follows the **Conventional Commits** standard to maintain a clean and readable Git history.

## ✅ Commit Message Format

```
<type>(optional scope): short summary
```

### ✅ Examples

```
feat: add course enrollment feature
feat(auth): implement login form validation
fix: broken layout on mobile
chore: setup husky and lint-staged
docs: add README section about environment setup
refactor(ui): split CourseCard into subcomponents
```

---

## 📌 Allowed Commit Types

| Type       | Description                                              |
| ---------- | -------------------------------------------------------- |
| `feat`     | A new feature                                            |
| `fix`      | A bug fix                                                |
| `docs`     | Documentation only changes                               |
| `style`    | Changes that do not affect logic (spaces, formatting)    |
| `refactor` | Code refactoring that doesn't fix a bug or add a feature |
| `test`     | Adding or fixing tests                                   |
| `chore`    | Maintenance, configs, tooling, no user impact            |
| `ci`       | CI-related changes                                       |
| `perf`     | Performance improvements                                 |
| `build`    | Build system or dependency updates                       |

---

## 🧠 Commit Best Practices

- Use English.
- Keep messages concise but descriptive.
- Use the imperative mood (e.g., `add`, `fix`, `update`, not `added`, `fixed`).
- Do **not** use capital letters after `:` unless it's a proper noun.

---

## 🌿 Branch Naming Convention

```
<type>/<short-kebab-description>
```

### 📌 Examples:

- `feature/auth-login-form`
- `bugfix/navbar-overlap`
- `refactor/instructor-dashboard-layout`
- `chore/update-eslint-config`

---

## 🔐 Enforced by

This repo uses:

- **commitlint** (`commitlint.config.cjs`)
- **husky** pre-commit & commit-msg hooks
- **lint-staged** to check only staged files

Make sure to follow this format or your commit will be rejected by the hooks.

---

## 📎 Related Tools

- [Conventional Commits](https://www.conventionalcommits.org/)
- [Commitlint](https://github.com/conventional-changelog/commitlint)
- [Husky](https://typicode.github.io/husky/)
- [Gitmoji (optional)](https://gitmoji.dev/)
