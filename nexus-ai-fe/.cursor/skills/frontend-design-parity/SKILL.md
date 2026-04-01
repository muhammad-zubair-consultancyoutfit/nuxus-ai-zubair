---
name: frontend-design-parity
description: Implements and reviews frontend UI parity for Nexus AI pages using existing MUI patterns, responsive layout rules, and data-driven sections. Use when asked to match a live design, polish UI consistency, or complete missing page sections.
---

# Frontend Design Parity

## Goal
Apply reliable, repeatable steps to make `nexus-ai-fe` visually and structurally consistent with target designs without breaking existing architecture.

## Workflow

1. **Audit target vs local page**
   - Compare section list, headline copy, CTA text, and key metrics.
   - Note missing sections and mismatched data labels.

2. **Align data contracts first**
   - Update interfaces in `src/types` before UI changes.
   - Keep page content data-driven in `src/types/*Data.ts`.

3. **Implement layout parity**
   - Match section ordering and responsive behavior first.
   - Reuse existing shared components before creating new ones.

4. **Implement style parity**
   - Follow existing MUI card/button/typography patterns.
   - Keep spacing/radius/hover states consistent across sections.

5. **Validate**
   - Run lint checks for edited files.
   - Confirm no type regressions from interface updates.

## Implementation Rules

- Do not hardcode large data in components when `types` data modules exist.
- Keep page files focused on composition; move repeated UI blocks to `src/components`.
- Maintain accessible UI labels and readable copy.
- Prefer incremental changes that preserve existing route behavior.

## Done Criteria

- All requested sections exist and are in expected order.
- Copy and UI labels are aligned with target design intent.
- New/updated type definitions compile and map cleanly to UI.
- Lint/diagnostics show no introduced issues.
