# Design System & UI/UX Guide

- **Project:** Gifts
- **Status:** Draft
- **Last Updated:** 2026-12-30

## 1. Brand & Visual Direction

- **Personality:** _[e.g., Warm, clean, playful, minimal, trustworthy]_
- **Visual Style:** Clean hierarchy, generous whitespace, clear primary actions, and subtle borders/shadows.
- **Themes:** Light mode default _(add dark mode tokens if planned)_.

## 2. Color Palette Tokens

_Placeholder tokens — update with your chosen brand hex codes._

| Token | Role | Value (Light) | Value (Dark) |
| --- | --- | --- | --- |
| `--color-primary` | Primary actions, links, active states | `#TBD` | `#TBD` |
| `--color-secondary` | Supporting accents, badges | `#TBD` | `#TBD` |
| `--color-bg` | Page background | `#FFFFFF` | `#0F172A` |
| `--color-surface` | Cards, modals, panels | `#F8FAFC` | `#1E293B` |
| `--color-border` | Dividers, input outlines | `#E2E8F0` | `#334155` |
| `--color-text` | Primary body text | `#0F172A` | `#F8FAFC` |
| `--color-text-muted` | Secondary labels, captions | `#64748B` | `#94A3B8` |
| `--color-success` | Success alerts, confirmations | `#16A34A` | `#4ADE80` |
| `--color-warning` | Warnings, pending states | `#D97706` | `#FBBF24` |
| `--color-danger` | Errors, destructive actions | `#DC2626` | `#F87171` |

## 3. Typography Scale

- **Primary Font:** _[e.g., Inter / Plus Jakarta Sans / Hind Siliguri for Bangla]_
- **Monospace Font:** _[e.g., JetBrains Mono / system monospace]_

| Level | Size | Weight | Line Height | Usage |
| --- | --- | --- | --- | --- |
| `display` | `2.5rem` (40px) | 700 | 1.15 | Hero headline |
| `h1` | `2rem` (32px) | 700 | 1.2 | Page title |
| `h2` | `1.5rem` (24px) | 600 | 1.3 | Section heading |
| `h3` | `1.25rem` (20px) | 600 | 1.35 | Card title |
| `body` | `1rem` (16px) | 400 | 1.6 | Standard copy |
| `small` | `0.875rem` (14px) | 400 | 1.5 | Metadata, helpers |

## 4. Spacing & Responsive Breakpoints

- **Spacing Scale:** 4px base grid (`4, 8, 12, 16, 24, 32, 48, 64px`).
- **Max Content Width:** `1200px` centered with horizontal padding (`16px` mobile, `24px–32px` desktop).

| Breakpoint | Min Width | Layout Notes |
| --- | --- | --- |
| `sm` | `640px` | Large phones, single-column stacked cards |
| `md` | `768px` | Tablets, 2-column grids, expanded header |
| `lg` | `1024px` | Laptops, sidebar + main content layouts |
| `xl` | `1280px` | Wide desktop, comfortable reading width |

## 5. Key Pages / Screens Inventory

| Route | Screen | Primary Goal | States Needed |
| --- | --- | --- | --- |
| `/` | Landing / Home | Explain value & guide to primary action | Default, Loading |
| `/explore` or `/dashboard` | Main Workspace | Browse, filter, and manage core items | Default, Empty, Loading, Error |
| `/items/[id]` | Detail View | Inspect full details and take actions | Default, Not Found, Error |
| `/settings` | Settings / Profile | Account preferences and configuration | Default, Saving, Error |

## 6. Accessibility & Performance Checklist

- [ ] Color contrast meets WCAG AA (`>= 4.5:1` for body text, `>= 3:1` for large text).
- [ ] All interactive elements are keyboard-accessible with visible focus rings.
- [ ] Semantic HTML landmarks (`header`, `nav`, `main`, `footer`) and proper heading order.
- [ ] Images include descriptive `alt` text, explicit dimensions, and lazy loading where appropriate.
- [ ] Respect `prefers-reduced-motion` for animations and transitions.
- [ ] Avoid layout shift (CLS) and keep initial JS bundle lean.
