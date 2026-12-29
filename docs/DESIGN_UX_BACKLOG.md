# Design and UX Backlog

Design and interface work to address later. Items are not yet scoped or prioritized.

## 1. Write a design guide for AI-assisted changes

`AGENTS.md` has no guidance on visual quality, audience, or the screens that set the standard. Write a short design guide and link it from `AGENTS.md`.

- Name the screens to treat as the quality reference, such as the header dropdown menus.
- Record recurring interface mistakes as explicit rules so they are not repeated.
- Require checks for mobile, empty, loading, and error states before a UI change is reported as done.
- Allow suggestions beyond the request, while asking before large changes.

- Page references: `AGENTS.md`, `client/components/ui/dropdown-menu.tsx` (header dropdown reference, to confirm)

## 2. Audit recurring UI and UX inconsistencies

Review the app for inconsistent spacing, typography, colours, and component use, and for obvious usability problems. Fix them screen by screen, starting with the most-used flows.

- Page references: to be identified during the audit. Large pages to check first include `client/pages/ServicesProfilePage.tsx`, `client/pages/RegisterPage.tsx`, and `client/pages/StaffPortalPage.tsx`.

## 3. Unspecified UI and UX work

A placeholder for work the product owner will describe later. Add the specific screens, behaviour, and acceptance criteria here when they are known.

- Page references: none identified yet.
