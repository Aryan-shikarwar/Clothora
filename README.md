# Clothora

Clothora is a custom-clothing shopping experience built around AI-assisted design. The app brings product discovery, design creation, personal sizing, and order management into one place.

**Live site:** [clothora.vercel.app](https://clothora.vercel.app/)

## What you can do

- Create an account and manage your profile.
- Explore clothing and design options.
- Use a text prompt as the starting point for an AI-assisted design.
- Choose a size and save designs to a wishlist.
- Move through address, payment, and order-confirmation screens.
- Review orders from the account area.
- Use the admin area for administrative workflows.

The main application includes routes for the storefront, design flow, sign-in and sign-up, wishlist, profile, orders, checkout, and administration.

## Built with

- **Next.js 15** and the App Router
- **React 18** and TypeScript
- **Tailwind CSS**
- **Clerk** for authentication
- **Genkit with Google AI** for AI workflows
- **Firebase** and PostgreSQL client tooling
- **Redux Toolkit** and **TanStack Query** for application state and data fetching

The repository's `package.json` is the source of truth for the installed dependency versions.

## Run locally

You will need Node.js and npm.

```bash
git clone https://github.com/Aryan-shikarwar/Clothora.git
cd Clothora
npm install
npm run dev
```

The development server is configured to use port **9002**. Open [http://localhost:9002](http://localhost:9002).

Some features depend on external services. Configure the required credentials in a local `.env.local` file before testing those flows. Check the application configuration and server actions for the exact variable names expected by the current code. Do not commit real credentials.

To run the Genkit development process:

```bash
npm run genkit:dev
```

## Project checks

```bash
npm run typecheck
npm run build
```

The package currently defines these scripts; use `npm run` to see the full list.

## Notes

This README describes the application structure and dependencies currently present in the repository. External payment, AI, authentication, and data services may need their own configuration before the related flows work locally.

## Project and licensing notes

This repository contains a working adaptation of a custom-clothing storefront. The visible application features depend on external services and credentials; verify each integration before presenting it as a production checkout or AI design service. A license file is not currently included, so confirm the rights to inherited source and assets before redistribution.
