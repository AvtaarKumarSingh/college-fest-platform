# Contributing to Ignitia 2026

Thank you for your interest in contributing! This document outlines the guidelines and workflow for contributing to the Ignitia 2026 platform.

---

## 📋 Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Workflow](#development-workflow)
4. [Code Style & Conventions](#code-style--conventions)
5. [Commit Messages](#commit-messages)
6. [Pull Request Process](#pull-request-process)
7. [Testing](#testing)
8. [Reporting Issues](#reporting-issues)

---

## 🤝 Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md). Please be respectful, inclusive, and constructive in all interactions.

---

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 20
- pnpm ≥ 9
- Git

### Setup

```bash
# Fork and clone
git clone https://github.com/YOUR_USERNAME/ignitia-2026.git
cd ignitia-2026

# Install dependencies
pnpm install

# Configure environment
cp .env.example .env.local
# Edit .env.local with your local Supabase credentials

# Start development
pnpm dev
```

---

## 🔄 Development Workflow

### Branch Strategy

| Branch | Purpose |
|--------|---------|
| `main` | Production-ready code (protected) |
| `develop` | Integration branch for features (optional) |
| `feature/*` | New features |
| `fix/*` | Bug fixes |
| `docs/*` | Documentation updates |
| `refactor/*` | Code refactoring |
| `chore/*` | Maintenance tasks |

### Workflow

1. **Create an issue** (or pick an existing one)
2. **Create a branch** from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make changes** with focused, atomic commits
4. **Run quality checks** locally:
   ```bash
   pnpm lint
   pnpm tsc --noEmit
   pnpm test
   ```
5. **Push and open PR** against `main`
6. **Address review feedback**
7. **Merge** after approval and CI passes

---

## 🎨 Code Style & Conventions

### TypeScript

- **Strict mode**: Enabled — no `any`, prefer `unknown`
- **Types over interfaces**: Use `type` for unions, primitives; `interface` for object shapes
- **Explicit returns**: For public APIs and complex functions
- **No enums**: Use `const` objects with `as const`

```typescript
// ✅ Good
type UserRole = 'admin' | 'organizer' | 'attendee';

const ROLE_PERMISSIONS = {
  admin: ['read', 'write', 'delete'],
  organizer: ['read', 'write'],
  attendee: ['read'],
} as const;

// ❌ Avoid
enum UserRole { Admin, Organizer, Attendee }
```

### React / Next.js

- **Server Components by default**: Use `'use client'` only when needed
- **Colocate components**: Keep components near their usage
- **Props interfaces**: Define in same file or `types.ts` nearby
- **Server Actions**: For mutations, prefer over API routes when possible

```tsx
// ✅ Good — Server Component
export default async function EventCard({ event }: { event: Event }) {
  return <article>{event.name}</article>;
}

// ✅ Good — Client Component only when interactive
'use client';
export function RegistrationForm() {
  const [step, setStep] = useState(1);
  // ...
}
```

### Styling (Tailwind CSS v4)

- **Utility-first**: Prefer utilities over custom CSS
- **CSS Variables**: For theming (colors, spacing)
- **Component variants**: Use `class-variance-authority` (CVA)
- **Responsive**: Mobile-first, use `sm:`, `md:`, `lg:`, `xl:`

```tsx
// ✅ Good
<button className={cn(
  "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
  variant === "primary" && "bg-primary text-primary-foreground hover:bg-primary/90",
  variant === "secondary" && "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  disabled && "pointer-events-none opacity-50"
)} />
```

### File Naming

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `RegistrationForm.tsx` |
| Hooks | camelCase + `use` prefix | `useMediaQuery.ts` |
| Utilities | camelCase | `cn.ts` |
| Types | PascalCase | `Event.ts` |
| Constants | SCREAMING_SNAKE_CASE | `NAV_ITEMS` |
| API Routes | kebab-case | `create-order/route.ts` |

### Imports Order

```typescript
// 1. External packages
import { NextRequest } from 'next/server';
import { z } from 'zod';

// 2. Internal aliases (@/*)
import { cn } from '@/utils/cn';
import { supabaseServer } from '@/lib/supabase/server';

// 3. Relative imports
import { validateTicket } from './tickets/issue';
```

---

## 📝 Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

### Types

| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Formatting, no code change |
| `refactor` | Code restructuring |
| `perf` | Performance improvement |
| `test` | Adding/updating tests |
| `chore` | Maintenance, deps, config |
| `ci` | CI/CD changes |

### Examples

```
feat(registration): add multi-step registration wizard

fix(payments): handle Hyperswitch webhook timeout

docs(readme): update deployment instructions

refactor(lib): extract crypto utilities to separate module

chore(deps): update wrangler to 4.172.1
```

---

## 🔀 Pull Request Process

### PR Requirements

- [ ] **Descriptive title** following commit convention
- [ ] **Linked issue** in description (`Closes #123`)
- [ ] **Summary of changes** with context
- [ ] **Screenshots/videos** for UI changes
- [ ] **All checks pass** (lint, typecheck, tests, build)
- [ ] **No merge conflicts** with `main`

### Review Checklist

**Code Quality**
- [ ] TypeScript strict mode passes
- [ ] No `console.log` / debugger statements
- [ ] No commented-out code
- [ ] Proper error handling (try/catch, Result types)

**Testing**
- [ ] Unit tests for new logic
- [ ] Integration tests for API routes
- [ ] E2E tests for critical flows

**Security**
- [ ] No secrets in code
- [ ] Input validation (Zod schemas)
- [ ] Rate limiting on public endpoints
- [ ] RLS policies for Supabase tables

**Performance**
- [ ] No unnecessary re-renders
- [ ] Proper caching headers
- [ ] Optimized images (Next.js Image)

### Approval & Merge

- **1 approval** required from core team
- **Squash and merge** (default)
- **Delete branch** after merge
- **Auto-deploy** triggers on merge to `main`

---

## 🧪 Testing

### Test Structure

```
src/
├── **/__tests__/           # Unit tests (colocated)
├── **/*.test.ts            # Unit tests (alternative)
├── tests/
│   ├── integration/        # API route tests
│   └── e2e/               # Playwright tests
```

### Running Tests

```bash
# Unit tests (Vitest)
pnpm test

# Unit tests with coverage
pnpm test -- --coverage

# E2E tests (Playwright)
pnpm playwright test

# E2E with UI
pnpm playwright test --ui
```

### Test Guidelines

- **Unit**: Test pure functions, utilities, hooks
- **Integration**: Test API routes with test DB
- **E2E**: Test critical user flows (registration, payment, check-in)
- **Mock external services**: Supabase, Razorpay, Email providers

---

## 🐛 Reporting Issues

### Bug Reports

Use the bug report template and include:

1. **Clear title**: `[Bug] Brief description`
2. **Steps to reproduce**: Numbered list
3. **Expected behavior**: What should happen
4. **Actual behavior**: What happens
5. **Environment**: OS, Node version, browser
6. **Logs/Screenshots**: If applicable
7. **Minimal reproduction**: Code snippet or repo link

### Feature Requests

Use the feature request template:

1. **Problem statement**: What problem does this solve?
2. **Proposed solution**: How should it work?
3. **Alternatives considered**: Other approaches
4. **Additional context**: Mockups, references

---

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)
- [OpenNext Documentation](https://opennext.js.org/)
- [Conventional Commits](https://www.conventionalcommits.org/)

---

## 🙋 Questions?

Open a [Discussion](https://github.com/your-org/ignitia-2026/discussions) or reach out to the maintainers:

- **Pranjal Yadav** — yapranjal31@gmail.com
- **Team Braynix** — https://braynix.in