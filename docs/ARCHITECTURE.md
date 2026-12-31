# Architecture

- **Project:** Gifts
- **Status:** Draft
- **Last Updated:** 2026-12-30

## 1. High-Level System Diagram

```mermaid
flowchart LR
    User["User (Browser / Mobile)"] --> Frontend["Frontend Web App"]
    Frontend --> API["Backend / API Layer"]
    API --> Auth["Auth Provider (TBD)"]
    API --> DB["Database (TBD)"]
    API --> Storage["File / Media Storage (TBD)"]
```

## 2. Tech Stack Choices & Rationale

| Layer | Technology | Rationale |
| --- | --- | --- |
| Frontend | TBD | Choose based on SEO needs, interactivity, and team familiarity |
| Styling | TBD | Utility-first CSS or design-system library for fast iteration |
| Backend / API | TBD | Co-located API routes or standalone service |
| Database | TBD | Relational or document store depending on query patterns |
| Auth | TBD | Managed auth preferred over custom password handling |
| Hosting / CI | TBD | Zero-config preview deployments and simple rollbacks |

## 3. Frontend & Backend Structure

```text
src/
├── app/ or pages/      # Routes, layouts, and page entry points
├── components/         # Reusable UI components
├── features/           # Domain-specific modules (UI + hooks + logic)
├── lib/                # Shared utilities, API client, validators
├── styles/             # Global styles and design tokens
└── types/              # Shared TypeScript / schema types
```

## 4. Data Model / Core Entities

_Replace these starter placeholders with your actual domain entities._

| Entity | Key Fields | Notes |
| --- | --- | --- |
| `User` | `id`, `email`, `name`, `createdAt` | Account profile and ownership |
| `Item` | `id`, `ownerId`, `title`, `description`, `status`, `createdAt`, `updatedAt` | Primary domain record (rename as needed) |
| `Collection` | `id`, `ownerId`, `name`, `visibility` | Optional grouping for items |

## 5. API / Routes Overview

| Method | Route | Purpose | Auth |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Service health check | Public |
| `GET` | `/api/items` | List items with optional filters | Public / Auth |
| `POST` | `/api/items` | Create a new item | Required |
| `GET` | `/api/items/:id` | Fetch single item details | Public / Auth |
| `PATCH` | `/api/items/:id` | Update an existing item | Owner |
| `DELETE` | `/api/items/:id` | Delete an item | Owner |

## 6. Auth & Security Basics

- Validate and sanitize all request inputs on the server.
- Enforce authorization checks (ownership/role) on every mutating endpoint.
- Use `HttpOnly`, `Secure`, `SameSite` cookies for session tokens when applicable.
- Apply basic rate limiting and security headers (CSP, `X-Content-Type-Options`, etc.).
- Never expose server-side secrets in client bundles or git history.

## 7. Deployment & Environment Variables

### Checklist
- [ ] Separate environments for `development`, `preview/staging`, and `production`.
- [ ] Automated build, type-check, and lint on pull requests.
- [ ] Database migrations tracked in version control.
- [ ] Basic logging and error monitoring configured.

### Required Environment Variables (`.env.example`)

| Variable | Scope | Description |
| --- | --- | --- |
| `APP_URL` | Server / Public | Base URL of the deployed web app |
| `DATABASE_URL` | Server | Database connection string |
| `AUTH_SECRET` | Server | Secret used to sign sessions/tokens |
| `PUBLIC_API_URL` | Public | Optional external API base URL |
