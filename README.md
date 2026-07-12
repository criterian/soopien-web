# soopien-web

The public marketing site for **Soopien** — introduces the app and hosts the
Privacy Policy, Terms & Conditions, Support, and Contact pages (Apple/Google
store-review requirements).

Built with **Next.js 15 (App Router)** + **Tailwind CSS v4**. Terracotta /
Newsreader design, matching the mobile app. Deploys to Coolify as a Next.js
standalone Docker image.

## Pages

| Route      | Purpose                                        |
| ---------- | ---------------------------------------------- |
| `/`        | Landing — hero, features, screenshots, CTA     |
| `/support` | Help & FAQ                                      |
| `/contact` | Contact form → `POST {API}/contact`            |
| `/privacy` | Privacy Policy                                 |
| `/terms`   | Terms & Conditions                             |

## Develop

```bash
pnpm install
cp .env.example .env.local     # set NEXT_PUBLIC_API_URL
pnpm dev                       # http://localhost:3002
```

The contact form posts to `${NEXT_PUBLIC_API_URL}/contact`, served by the Soopien
API. For local testing, run the API and point `NEXT_PUBLIC_API_URL` at it.

## Before launch — replace placeholders

- **Domain & emails** live in [`lib/site.ts`](lib/site.ts): `soopien.com`,
  `support@ / legal@ / privacy@`. Find-and-replace with the real values.
- **Store links** (`appStoreUrl`, `playStoreUrl`) in the same file.
- **Screenshots** — the landing/showcase currently render placeholder phone
  frames. Drop real PNGs into `public/screens/` and swap them into
  `app/page.tsx`.
- **Legal review** — the Privacy and Terms copy is a thorough starting point
  written against the app's actual data flows, but should be reviewed by counsel
  before publishing.

## Deploy on Coolify

Create a new **Dockerfile** application from this repo:

| Setting             | Value        |
| ------------------- | ------------ |
| Build pack          | Dockerfile   |
| Base directory      | `/`          |
| Dockerfile location | `Dockerfile` |
| Port                | `3002`       |

Build-time env (set as a **build arg** — `NEXT_PUBLIC_*` is inlined at build):

```
NEXT_PUBLIC_API_URL=https://api.soopien.com
```
