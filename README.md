
# foo-rum — Auth + Feed (React + TS + Vanilla CSS)

A small frontend-only app that replicates the provided design:
- Feed is the landing page
- Unauthenticated interactions open a blocking Sign In / Sign Up modal
- Dedicated `/signin` and `/signup` pages
- Post editor: input + publish only; other controls show alert
- Posts persist in `localStorage`
- Demo accounts: `demo@example.com / password123`, `test@user.com / testpass`

## Tech
- React 18 + TypeScript
- Vite
- **Vanilla CSS** (no UI library)
- Modular contexts and components

## Run
```bash
npm i
npm run dev
```

## Build
```bash
npm run build
npm run preview
```
