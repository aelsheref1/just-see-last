# Just See - Developer Guide

## Vision

Just See is an Enterprise Optical Platform built for scalability,
maintainability, and long-term growth.

---

# Core Principles

- No temporary code.
- No duplicated code.
- Feature-first architecture.
- Clean Architecture.
- Production-ready code only.
- TypeScript strict mode.
- Accessibility by default.
- Mobile-first UI.
- Every feature must be scalable.

---

# Folder Structure

src/
├── features/
├── shared/
├── server/
├── ai/
├── styles/

---

# Shared

Shared contains reusable code only.

Examples:

- UI Components
- Hooks
- Utilities
- Types

---

# Features

Every feature owns:

- Components
- Hooks
- Types
- Services

Example:

features/products/

features/cart/

features/orders/

---

# Server

Contains:

- Supabase
- Repositories
- Server Actions

---

# AI

Contains:

- Face Analysis
- Recommendation Engine
- Vision Models

---

# Rules

Never place business logic inside UI components.

Never duplicate components.

Every feature must be independently testable.

Always prefer composition over duplication.
