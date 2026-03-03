# TaskFlow Monorepo

Production-ready full-stack starter with:

- **Backend**: Express + TypeScript with modular architecture, validation, auth, and centralized error handling.
- **Frontend**: React + TypeScript + Vite with protected routes and reusable auth context.

## Folder Structure

```text
apps/
  server/
    src/
      config/
      middleware/
      modules/
        auth/
        tasks/
      utils/
  web/
    src/
      api/
      components/
      context/
      pages/
      styles/
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Configure environment:

```bash
cp apps/server/.env.example apps/server/.env
cp apps/web/.env.example apps/web/.env
```

3. Run both apps:

```bash
npm run dev
```

- API: `http://localhost:4000`
- Web: `http://localhost:5173`

## Scripts

- `npm run dev` - Run server and web apps concurrently.
- `npm run build` - Build both apps.
- `npm run lint` - Typecheck both apps.
- `npm run test` - Run test commands for both apps.

## Security Notes

- Input validation is enforced by Zod.
- Passwords are hashed with bcrypt.
- JWT authentication protects task endpoints.
- Sensitive values are configured through environment variables.

