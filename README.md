# Professional Overview

A content-first professional portfolio built from the approved UI/UX specification and Next.js implementation guide.

## Technology decisions

- Next.js App Router for static/server rendering, metadata, and clean routes
- React Server Components by default
- Strict TypeScript with `noUncheckedIndexedAccess`
- CSS Modules for component styles
- Global CSS custom properties for design tokens
- `next/font` for locally served Poppins fonts
- ESLint with the Next.js Core Web Vitals and TypeScript configurations

The project intentionally does not include a component framework, CSS-in-JS runtime, global state library, or animation library. Supporting packages such as `lucide-react`, `zod`, and `clsx` should only be added when an implemented feature requires them.

## Commands

```bash
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
npm run check
```

Copy `.env.example` to `.env.local` and replace its example URL when deploying.

## Contact email delivery

The contact composer can deliver directly through Resend. Create `.env.local`, verify a sending domain in Resend, and set:

```env
CONTACT_EMAIL=you@example.com
RESEND_API_KEY=re_your_api_key
CONTACT_FROM_EMAIL=portfolio@your-verified-domain.com
```

Restart the development server after changing environment variables. A custom `CONTACT_FORM_ENDPOINT` can be used instead of Resend when required.

## Source structure

```text
src/app          Routes, metadata, and page composition
src/components   Layout, navigation, cards, and UI primitives
src/content      Verified portfolio content (added as supplied)
src/lib          Shared constants and helpers
src/styles       Global tokens, resets, utilities, and motion
src/types        Central portfolio models
```

Personal claims, metrics, employers, credentials, links, and projects must be verified before they are added to public content.
