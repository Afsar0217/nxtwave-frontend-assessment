# Go Business — Referral Dashboard

A responsive referral management dashboard for Go Business. Users can sign in, view overview metrics, share referral links, search and sort referrals, and view individual referral details.

## Features

- JWT cookie-based authentication
- Protected dashboard and referral detail routes
- Overview metrics, service summary, and referral sharing
- Searchable, sortable referrals table with client-side pagination (10 rows per page)
- Referral detail page with not-found handling
- Public 404 page

## Tech Stack

- React 18 + Vite
- React Router v6
- js-cookie

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm run preview
```

## Test Credentials

| Field    | Value              |
|----------|--------------------|
| Email    | admin@example.com  |
| Password | admin123           |

## API Endpoints

- **Login:** `POST https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth/signin`
- **Referrals:** `GET https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals`

## Routes

| Route                  | Description              |
|------------------------|--------------------------|
| `/login`               | Sign in page             |
| `/`                    | Referral dashboard       |
| `/referral/:id`        | Referral detail page     |
| `/dashboard/referrals` | Redirects to `/`         |
| `*`                    | 404 page (public)        |

## Deployment

This project includes a `vercel.json` for SPA routing on Vercel.

**Live URL:** https://referral-dashboard-iota.vercel.app

**GitHub:** _(Add your repository URL after pushing)_

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Route pages
├── services/       # API layer
└── utils/          # Formatters and helpers
```

## License

Assessment submission project.
