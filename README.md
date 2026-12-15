This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

## Admin access

The `/admin` area uses one server-side administrator account. Set these environment variables locally in `.env.local` and in Vercel for the required environments:

```env
ADMIN_USERNAME=your-admin-username
ADMIN_PASSWORD=use-a-long-unique-password
ADMIN_SESSION_SECRET=generate-a-random-secret-with-at-least-32-characters
GITHUB_TOKEN=your-fine-grained-token
GITHUB_REPOSITORY=owner/repository
GITHUB_BRANCH=main
```

Generate the session secret with `openssl rand -base64 32`. Do not commit `.env.local` or expose these values through variables prefixed with `NEXT_PUBLIC_`. The login remains unavailable until all three values are configured. Sessions expire after eight hours.

The admin can edit site text and gallery titles in English, Portuguese, and Spanish; add or remove images; save a browser-local draft; and publish approved changes to GitHub. New images are converted to WebP, resized to 2,000 px, and compressed to at most about 850 KB. Up to three new images can be included in one publish. The image files and gallery metadata are committed together so each deploy receives a consistent gallery. Create a fine-grained personal access token restricted to this repository with **Contents: Read and write** permission. Keep the token server-side in `.env.local` and as a Vercel environment variable. A successful commit to `main` triggers the Vercel deployment. Translation generation is not yet connected to a provider.

### Contact details

The public contact section and footer show Instagram, Facebook, and phone. Edit the shared social URLs and phone number in the admin Contact settings. The phone is blank by default; blank details show a localized notice without a link.

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
