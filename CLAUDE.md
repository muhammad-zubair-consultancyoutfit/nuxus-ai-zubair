# Claude.md - Nexus AI Project Documentation

## Project Overview

Nexus AI is a production-ready fullstack application that provides intelligent AI-powered solutions. The application demonstrates enterprise-grade authentication, session management, and protected routes with a modern tech stack.

**Live Reference**: https://nexusai-db.netlify.app/

---

## Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 14.x (App Router) | React framework with file-based routing |
| TypeScript | 5.x (strict mode) | Type-safe JavaScript |
| MUI (Material UI) | 6.x | Component library and design system |
| TanStack Query | 5.x | Server state management (data fetching) |
| RTK Query | 2.x | API mutations and cache management |
| Redux Toolkit | 2.x | Global state management |
| Axios | 1.x | HTTP client with interceptors |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| NestJS | 10.x | Node.js framework (modular architecture) |
| MongoDB | 6.x | NoSQL database |
| Mongoose | 8.x | ODM for MongoDB |
| JWT | - | Authentication tokens |
| Passport | - | Authentication middleware |
| bcryptjs | 3.x | Password hashing |
| class-validator | 0.15.x | DTO validation |
| cookie-parser | 1.x | HTTP cookie handling |

---

## Authentication System

### JWT Token Strategy

```
┌─────────────────────────────────────────────────────────────┐
│                    AUTHENTICATION FLOW                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. SIGNUP/LOGIN                                            │
│     ┌─────────┐    ┌─────────┐    ┌─────────────────┐     │
│     │ Client  │───▶│ Backend │───▶│ Generate Tokens │     │
│     └─────────┘    └─────────┘    └─────────────────┘     │
│                                         │                   │
│                                         ▼                   │
│                          ┌──────────────────────────┐      │
│                          │  Access Token (15 min)   │      │
│                          │  Refresh Token (7 days)  │      │
│                          │  Stored in httpOnly cookies│    │
│                          └──────────────────────────┘      │
│                                                             │
│  2. PROTECTED REQUEST                                       │
│     ┌─────────┐    ┌─────────┐    ┌─────────────────┐     │
│     │ Request │───▶│  Guard  │───▶│ Validate Access │     │
│     │ +Cookie │    │ (JWT)   │    │     Token       │     │
│     └─────────┘    └─────────┘    └─────────────────┘     │
│                                                             │
│  3. TOKEN EXPIRED                                           │
│     ┌─────────────┐    ┌─────────────┐    ┌──────────┐     │
│     │ 401 Error   │───▶│ Refresh     │───▶│ New Token│     │
│     │             │    │ Endpoint    │    │  Issued  │     │
│     └─────────────┘    └─────────────┘    └──────────┘     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Token Storage
- **Access Token**: httpOnly cookie, 15-minute expiry
- **Refresh Token**: httpOnly cookie, 7-day expiry, stored in database
- **Never exposed to JavaScript** for XSS protection

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/signup` | Register new user | No |
| POST | `/api/auth/login` | Authenticate user | No |
| POST | `/api/auth/logout` | Invalidate tokens | Yes |
| POST | `/api/auth/refresh` | Refresh access token | Refresh token cookie |

---

## Session Management System

### Dual Session Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    SESSION SYSTEM                            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  GUEST USER                         LOGGED-IN USER          │
│  ┌──────────────────┐              ┌──────────────────┐    │
│  │ sessionId (UUID)  │              │ JWT Token       │    │
│  │ localStorage     │              │ httpOnly Cookie │    │
│  │                  │              │                  │    │
│  │ Can:             │              │ Can:             │    │
│  │ - Create data    │              │ - Full access    │    │
│  │ - Store prefs   │              │ - Protected APIs │    │
│  │ - Limited access │              │ - Session data  │    │
│  └────────┬─────────┘              └────────▲─────────┘    │
│           │                                 │               │
│           │         MERGE ON LOGIN           │               │
│           └─────────────────────────────────┘               │
│                      │                                      │
│                      ▼                                      │
│           ┌──────────────────────┐                          │
│           │ Guest data merged    │                          │
│           │ into user account     │                          │
│           │ Clear guest session   │                          │
│           └──────────────────────┘                          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Session Flow

1. **Guest User Flow**
   - Generate UUID sessionId
   - Store in localStorage
   - Create session document in MongoDB
   - Allow limited data operations

2. **Logged-in User Flow**
   - JWT validation via auth guard
   - Session data attached to user
   - Full API access granted

3. **Merge Flow (on login/signup)**
   - Send guest sessionId with auth request
   - Backend merges guest data to user account
   - Clear guest session from localStorage
   - User now owns all previous guest data

### Session Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/session/guest` | Create guest session | No |
| GET | `/api/session/guest` | Get current session | No |
| POST | `/api/session/update` | Update session data | Yes |
| POST | `/api/session/merge` | Merge guest to user | Yes |

---

## Folder Structure

### Backend Structure

```
nexus-ai-be/
├── src/
│   ├── main.ts                      # Application entry point
│   ├── app.module.ts                # Root module
│   │
│   ├── auth/                        # Authentication module
│   │   ├── auth.module.ts
│   │   ├── auth.controller.ts       # Auth endpoints
│   │   ├── auth.service.ts          # Auth business logic
│   │   ├── dto/
│   │   │   ├── auth.dto.ts          # Login/Signup DTOs
│   │   │   └── index.ts
│   │   ├── schemas/
│   │   │   └── refresh-token.schema.ts
│   │   ├── guards/
│   │   │   ├── jwt-auth.guard.ts    # JWT protection
│   │   │   ├── jwt-refresh.guard.ts # Token refresh
│   │   │   └── index.ts
│   │   └── strategies/
│   │       ├── jwt.strategy.ts      # JWT validation
│   │       ├── jwt-refresh.strategy.ts
│   │       └── index.ts
│   │
│   ├── users/                       # Users module
│   │   ├── users.module.ts
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   ├── dto/
│   │   │   ├── user.dto.ts
│   │   │   └── index.ts
│   │   └── schemas/
│   │       └── user.schema.ts
│   │
│   ├── session/                     # Session management
│   │   ├── session.module.ts
│   │   ├── session.controller.ts
│   │   ├── session.service.ts
│   │   ├── dto/
│   │   │   ├── session.dto.ts
│   │   │   └── index.ts
│   │   └── schemas/
│   │       └── guest-session.schema.ts
│   │
│   ├── common/                      # Shared utilities
│   │   ├── decorators/
│   │   │   ├── current-user.decorator.ts
│   │   │   ├── public.decorator.ts
│   │   │   └── index.ts
│   │   ├── filters/
│   │   │   └── all-exceptions.filter.ts
│   │   └── interceptors/
│   │       └── transform.interceptor.ts
│   │
│   └── config/                      # Configuration
│       ├── mongodb.config.ts
│       └── jwt.config.ts
│
├── .env                             # Environment variables
├── .env.example                     # Example env file
├── tsconfig.json                    # TypeScript config
├── nest-cli.json                    # NestJS CLI config
└── package.json
```

### Frontend Structure

```
nexus-ai-fe/
├── src/
│   ├── app/                         # Next.js App Router
│   │   ├── layout.tsx               # Root layout
│   │   ├── page.tsx                 # Home page
│   │   │
│   │   ├── (auth)/                  # Auth route group
│   │   │   ├── layout.tsx
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   └── signup/
│   │   │       └── page.tsx
│   │   │
│   │   └── (dashboard)/             # Protected routes
│   │       ├── layout.tsx           # Auth-protected layout
│   │       └── dashboard/
│   │           └── page.tsx
│   │
│   ├── components/                  # Reusable components
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── SignupForm.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── layout/
│   │   │   ├── MainLayout.tsx
│   │   │   ├── AuthLayout.tsx
│   │   │   ├── DashboardLayout.tsx
│   │   │   ├── Navbar.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── providers/
│   │   │   ├── ThemeProvider.tsx
│   │   │   ├── QueryProvider.tsx
│   │   │   ├── ReduxProvider.tsx
│   │   │   └── index.ts
│   │   │
│   │   └── index.ts
│   │
│   ├── features/                    # Feature modules
│   │   ├── auth/
│   │   ├── session/
│   │   └── dashboard/
│   │
│   ├── hooks/                       # Custom React hooks
│   │   ├── useAuth.ts               # Auth state & actions
│   │   ├── useSession.ts            # Session management
│   │   └── index.ts
│   │
│   ├── store/                       # Redux store
│   │   ├── index.ts                 # Store configuration
│   │   └── apiSlice.ts              # RTK Query API
│   │
│   ├── lib/                         # Utilities
│   │   ├── api-client.ts            # Axios instance
│   │   └── theme.ts                 # MUI theme config
│   │
│   └── types/                       # TypeScript types
│       └── index.ts                 # Global type definitions
│
├── .env.local                       # Environment variables
├── next.config.js                   # Next.js configuration
├── tsconfig.json                    # TypeScript config
└── package.json
```

---

## API Structure

### Base URL
- Development: `http://localhost:3001/api`
- Production: `https://api.nexusai.com/api`

### Response Format

**Success Response:**
```json
{
  "success": true,
  "data": { ... },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

**Error Response:**
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation failed",
  "errors": [...],
  "timestamp": "2024-01-15T10:30:00.000Z",
  "path": "/api/auth/signup"
}
```

### Endpoints Summary

#### Auth Module (`/api/auth`)
```
POST /signup          - Register new user
POST /login           - Authenticate user
POST /logout          - Invalidate session
POST /refresh         - Refresh access token
```

#### User Module (`/api/user`)
```
GET /me               - Get current user profile
```

#### Session Module (`/api/session`)
```
POST /guest           - Create guest session
GET  /guest           - Get current guest session
POST /update          - Update session data
POST /merge           - Merge guest to user account
```

---

## Security Practices

### Backend Security

1. **Password Security**
   - bcrypt hashing with salt rounds (12)
   - Minimum 8 character requirement
   - Never return passwords in responses

2. **JWT Security**
   - Access tokens: 15-minute expiry
   - Refresh tokens: 7-day expiry
   - Signed with separate secrets
   - Stored in httpOnly cookies

3. **Cookie Security**
   - `httpOnly`: true (no JavaScript access)
   - `secure`: true in production
   - `sameSite`: 'strict'
   - Path-specific cookies

4. **Input Validation**
   - class-validator DTOs
   - Global validation pipe
   - Whitelist enabled
   - Forbid non-whitelisted properties

5. **CORS Configuration**
   - Whitelist frontend origin
   - Credentials enabled
   - Specific methods allowed

6. **Error Handling**
   - Global exception filter
   - No sensitive data in errors
   - Consistent error format

### Frontend Security

1. **Token Handling**
   - Tokens in httpOnly cookies
   - Automatic refresh on 401
   - Redirect to login on refresh failure

2. **XSS Prevention**
   - React's built-in escaping
   - No dangerouslySetInnerHTML
   - Content Security Policy headers

3. **CSRF Protection**
   - SameSite cookies
   - Origin validation
   - Token validation

---

## Development Standards

### Code Style
- ESLint + Prettier formatting
- Strict TypeScript (no `any`)
- Functional components with hooks
- Explicit return types
- Consistent naming conventions

### Git Workflow
```
main
  └── develop
        ├── feature/auth-module
        ├── feature/session-module
        └── feature/dashboard-ui
```

### Commit Convention
```
feat: add JWT authentication
fix: resolve token refresh issue
docs: update API documentation
refactor: extract auth service
test: add auth unit tests
chore: update dependencies
```

### Environment Variables
```env
# Backend (.env)
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/nexus-ai
JWT_ACCESS_SECRET=<secret>
JWT_REFRESH_SECRET=<secret>
JWT_ACCESS_EXPIRATION=15m
JWT_REFRESH_EXPIRATION=7d
COOKIE_SECRET=<secret>
FRONTEND_URL=http://localhost:3000

# Frontend (.env.local)
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_NAME=Nexus AI
```

---

## Scripts

### Backend
```bash
npm run start:dev     # Development with hot reload
npm run build         # Build for production
npm run start:prod    # Production mode
npm run test          # Run tests
npm run lint          # Run ESLint
```

### Frontend
```bash
npm run dev           # Development server
npm run build         # Build for production
npm run start         # Production server
npm run lint          # Run ESLint
```

---

## Testing Strategy

### Backend Testing
- Unit tests with Jest
- E2E tests with supertest
- Integration tests for auth flow
- Mock database for unit tests

### Frontend Testing
- Unit tests with Jest + React Testing Library
- Integration tests for auth flow
- E2E tests with Playwright/Cypress
- Mock Service Worker for API mocking

---

## Deployment

### Backend
- Docker containerization
- Environment variable injection
- MongoDB Atlas or self-hosted
- PM2 for process management

### Frontend
- Vercel deployment
- Environment variables in Vercel
- Edge functions for API routes
- CDN for static assets

---

## Monitoring & Logging

- Request logging (Morgan/Winston)
- Error tracking (Sentry)
- Performance monitoring
- Health check endpoints
- Database connection monitoring