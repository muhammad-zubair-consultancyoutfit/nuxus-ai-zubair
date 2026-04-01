# Nexus AI FE Agent Guide

## Purpose
This guide defines how coding agents should implement and refine the `nexus-ai-fe` frontend so design and UX stay consistent with the NexusAI product.

## Stack Context
- Next.js 14 App Router + TypeScript strict mode
- MUI 6 for UI components and theming
- Redux Toolkit / RTK Query + TanStack Query

## Core Frontend Principles
1. Preserve visual consistency across pages (`spacing`, `radius`, `typography`, `hover states`).
2. Prefer MUI tokens (`theme.palette`, `theme.spacing`) over hard-coded colors/sizes.
3. Keep components reusable; move repeated UI into `src/components`.
4. Keep page files thin; place data/config in `src/types` or feature modules.
5. Maintain mobile-first responsive behavior (`xs`, `sm`, `md`, `lg` breakpoints).

## Design Parity Workflow
When asked to match an external/live design:
1. Audit sections in order (navbar, hero, content blocks, footer).
2. Identify content mismatches (headings, labels, stats, CTA copy).
3. Align layout hierarchy first, then styling details.
4. Update supporting data/types before UI where needed.
5. Run lints after edits and resolve introduced issues.

## Editing Guidelines
- Keep changes scoped to requested pages/features.
- Avoid breaking existing routes and component exports.
- Do not introduce `any`; update interfaces/types explicitly.
- Keep comments minimal and only where logic is non-obvious.

## Output Expectations
For each substantial change, report:
- Files changed
- What UI/UX behavior changed
- Any known remaining parity gaps
