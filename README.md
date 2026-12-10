# FinScope

FinScope is a React and Vite personal finance tracker. Track transactions and monthly budgets, view spending insights, export filtered transactions as CSV, and use the simulator for currency conversion and investment projections. Transactions and budgets are saved in browser local storage. Amounts are stored in INR and can be displayed in INR, USD, EUR, or GBP.

## Local setup

Use Node.js 22.12 or newer and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open http://localhost:5173.

For a custom exchange-rate endpoint, copy `.env.example` to `.env` and set `VITE_EXCHANGE_API_URL` to an INR-based endpoint with the same response shape as the example. The built-in URL is used when the variable is unset. Vite embeds this public value in the client build.

## Tests and production build

```sh
npm test
npm run lint -- .
npm run build
npm run preview
```

The Jest suite uses React Testing Library and jsdom. Vite writes the production site to `dist/`. In your browser’s Network tab, filter by JS and open FinScope at `/`. Navigate to Transactions to see its route chunk load, then open Dashboard to see the separate Chart.js chunk. The files are also listed under `dist/assets/`.

## Deployment

The [FinScope Netlify deployment](https://astounding-marshmallow-c54ac2.netlify.app/) is on a temporary project. The owner can claim the project in Netlify to keep the URL active.

- **Vercel** uses the Vite preset, discovers `dist/`, and reads the SPA rewrite from `vercel.json`.
- **Netlify** uses `npm run build` as the build command and `dist` as the publish directory. Vite copies `public/_redirects` to the deploy output.

Set `VITE_EXCHANGE_API_URL` in the host’s build environment if you need to override the default. Open `/dashboard`, `/transactions`, and `/simulator` directly after deploying to verify SPA rewrites.

## Eval-III review ownership

| Owner | Review scope |
| --- | --- |
| Shreya | Route splitting, error boundary, Jest setup, production configuration and deployment |
| Hitakshi | Debounced search, pagination, filtered CSV export, and transaction tests |
| Savleen | Currency display and rate sources, budgets, and insights tests |
| Taani | Landing page typography and mobile layout, and shared component tests |
