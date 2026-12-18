# Clothora — AI-Assisted Custom Clothing Design

**Live demo:** [Clothora](https://clothora.vercel.app/)

Clothora is a Next.js application for exploring and personalizing clothing concepts with AI-generated design imagery. The repository combines a customer-facing storefront, Clerk authentication, PostgreSQL-backed user and order data, and Google AI / Genkit flows.

> **Payment status:** The repository currently does not contain a verified live payment-gateway integration. Order persistence and payment processing are separate concerns; do not treat a submitted order as a captured payment.

## Product capabilities

- Clerk-based sign-in and user profile synchronization.
- AI-assisted clothing prompt refinement and design image generation using Genkit and Google AI.
- Clothing customization by size and material.
- Wishlist and saved shipping addresses.
- Checkout and order-history interfaces.
- Admin views for users, orders, and order-status management.

## Architecture

| Layer | Implementation |
|---|---|
| Web application | Next.js App Router, React, TypeScript |
| Styling and UI | Tailwind CSS, Radix UI components |
| Authentication | Clerk |
| Data access | PostgreSQL via `pg` |
| AI workflows | Genkit with Google AI |
| Client state | Redux Toolkit and Redux Persist |
| Validation and forms | Zod, React Hook Form |

The code is organized under `src/app`, `src/actions`, `src/ai`, `src/components`, `src/lib`, and `src/store`.

## Run locally

Requirements: Node.js 20 or newer, npm, PostgreSQL, and the credentials for the integrations you want to use.

```bash
git clone https://github.com/Aryan-shikarwar/Clothora.git
cd Clothora
npm ci
cp .env.example .env.local
npm run dev
```

If `.env.example` is not present in the current branch, configure the variables below manually. Never commit `.env.local`.

## Environment

```env
DATABASE_URL=
GOOGLE_API_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
ADMIN_USER_ID=
```

Use a least-privilege PostgreSQL connection string. Configure production credentials in the hosting provider's secret manager, not in source control.

## Quality checks

```bash
npm run typecheck
npm run build
```

The CI workflow runs type-checking and a production build on pull requests and pushes. ESLint is not yet configured in this repository; adding a pinned lint toolchain is a follow-up task. A green CI run does not replace integration tests against PostgreSQL, Clerk, and Google AI.

## Security and known limitations

- Server actions must derive identity from the authenticated Clerk session and enforce row ownership server-side.
- Orders are not paid merely because an order row exists. A real payment provider, signed server-side verification, idempotency, and a verified order-state transition are required before marking an order paid.
- Do not collect raw card numbers, expiry dates, or CVVs in application forms. Use a payment provider's hosted checkout or tokenized fields.
- AI generation should be rate-limited and protected against abuse before public production exposure.
- Keep database credentials and Google AI credentials server-side.

## Maintainer

Aryan Kumar — [GitHub](https://github.com/Aryan-shikarwar)
