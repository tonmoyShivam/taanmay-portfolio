# Taanmay Shivam — Portfolio

Minimal Next.js portfolio (App Router, TypeScript, Tailwind, Framer Motion).

## Profile photo

Place or replace the About portrait at `public/images/profile-2.jpg`.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Contact form (optional)

Copy `.env.example` → `.env.local` and set Resend vars:

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`
- `NEXT_PUBLIC_SITE_URL`

Without these, the form validates client-side and returns a clear server message.

## Content

Edit TypeScript data under `data/` (projects, experience, skills, certifications, achievements). Sample/placeholder items are marked in the UI.
