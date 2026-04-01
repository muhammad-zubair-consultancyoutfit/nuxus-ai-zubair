# Nexus AI Frontend

A production-ready Next.js frontend with MUI, TanStack Query, and RTK Query.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript** (strict mode)
- **MUI (Material UI)**
- **TanStack Query** (server state)
- **RTK Query** (API mutations)
- **Redux Toolkit** (state management)

## Getting Started

### Prerequisites

- Node.js 18+
- Backend API running (see nexus-ai-be)

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at http://localhost:3000

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth route group
│   │   ├── login/
│   │   └── signup/
│   ├── (dashboard)/       # Protected dashboard routes
│   │   └── dashboard/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── auth/              # Auth form components
│   ├── layout/             # Layout components
│   └── providers/         # React providers
├── features/              # Feature modules
├── hooks/                 # Custom React hooks
│   ├── useAuth.ts
│   └── useSession.ts
├── lib/
│   ├── api-client.ts      # Axios client
│   └── theme.ts           # MUI theme config
├── store/
│   ├── apiSlice.ts       # RTK Query API slice
│   └── index.ts          # Redux store setup
└── types/
    └── index.ts          # TypeScript types
```

## Features

### Authentication

- Login/Signup with form validation
- JWT-based authentication
- Automatic token refresh
- Protected routes

### Session Management

- Guest session creation
- Session sync on login
- LocalStorage persistence

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_NAME=Nexus AI
```