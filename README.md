# Nexus AI - Fullstack Application

A production-ready fullstack application with authentication, session management, and protected routes.

## Architecture

```
nexus-ai/
├── nexus-ai-be/          # NestJS Backend
│   ├── src/
│   │   ├── auth/         # JWT Authentication
│   │   ├── users/        # User management
│   │   ├── session/      # Guest session handling
│   │   ├── common/       # Shared utilities
│   │   └── config/       # Configuration
│   └── ...
│
└── nexus-ai-fe/          # Next.js Frontend
    ├── src/
    │   ├── app/          # App Router pages
    │   ├── components/   # React components
    │   ├── hooks/        # Custom hooks
    │   ├── store/        # Redux/RTK Query
    │   ├── lib/          # Utilities
    │   └── types/        # TypeScript types
    └── ...
```

## Tech Stack

### Backend
- **NestJS** - Node.js framework
- **MongoDB** with Mongoose
- **JWT** Authentication (access + refresh tokens)
- **Cookie-based** auth (httpOnly)
- **class-validator** for DTOs

### Frontend
- **Next.js 14** (App Router)
- **TypeScript** (strict mode)
- **MUI (Material UI)**
- **TanStack Query** for server state
- **RTK Query** for API mutations

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Start MongoDB
```bash
# Using local MongoDB
mongod

# Or use MongoDB Atlas connection string
```

### 2. Backend Setup
```bash
cd nexus-ai-be
npm install
cp .env.example .env
# Edit .env with your configuration
npm run start:dev
```

Backend runs at: http://localhost:3001/api

### 3. Frontend Setup
```bash
cd nexus-ai-fe
npm install
npm run dev
```

Frontend runs at: http://localhost:3000

## Features

### Authentication
- ✅ Signup with validation
- ✅ Login with credentials
- ✅ JWT access tokens (15 min)
- ✅ Refresh token rotation (7 days)
- ✅ httpOnly cookies for security
- ✅ Protected routes with guards

### Session Management
- ✅ Guest session creation (UUID)
- ✅ LocalStorage persistence
- ✅ Session sync on login
- ✅ Guest data merge to user account

### Security
- ✅ Password hashing (bcrypt)
- ✅ Input validation (class-validator)
- ✅ CORS configuration
- ✅ Global error handling
- ✅ httpOnly cookies (no JS access)

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/signup | Register new user |
| POST | /api/auth/login | Login user |
| POST | /api/auth/logout | Logout user |
| POST | /api/auth/refresh | Refresh tokens |

### Session
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/session/guest | Create guest session |
| GET | /api/session/guest | Get current session |
| POST | /api/session/update | Update session data |
| POST | /api/session/merge | Merge guest session |

### User
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/user/me | Get current user (protected) |

## Environment Variables

### Backend (.env)
```env
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/nexus-ai
JWT_ACCESS_SECRET=your-secret
JWT_REFRESH_SECRET=your-refresh-secret
JWT_ACCESS_EXPIRATION=15m
JWT_REFRESH_EXPIRATION=7d
COOKIE_SECRET=your-cookie-secret
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_NAME=Nexus AI
```

## Project Structure

### Backend Modules
- **AuthModule** - JWT strategies, guards, authentication
- **UsersModule** - User CRUD, password validation
- **SessionModule** - Guest session management

### Frontend Structure
- **(auth)** - Login/Signup pages
- **(dashboard)** - Protected dashboard
- **features/** - Feature-based modules
- **hooks/** - Custom React hooks

## Development

### Backend
```bash
npm run start:dev    # Development with watch
npm run build        # Build for production
npm run start:prod   # Production mode
```

### Frontend
```bash
npm run dev          # Development server
npm run build        # Build for production
npm run start        # Production server
npm run lint         # Run ESLint
```

## License

ISC