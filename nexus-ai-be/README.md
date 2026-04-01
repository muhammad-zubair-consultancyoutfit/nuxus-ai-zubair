# Nexus AI Backend

A production-ready NestJS backend with MongoDB and JWT authentication.

## Tech Stack

- **NestJS**
- **MongoDB** with Mongoose
- **JWT** Authentication (access + refresh tokens)
- **Cookie-based** auth (httpOnly)
- **TypeScript** (strict mode)

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### Installation

```bash
npm install
```

### Environment Setup

Copy `.env.example` to `.env` and configure:

```env
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/nexus-ai
JWT_ACCESS_SECRET=your-access-secret
JWT_REFRESH_SECRET=your-refresh-secret
JWT_ACCESS_EXPIRATION=15m
JWT_REFRESH_EXPIRATION=7d
COOKIE_SECRET=your-cookie-secret
FRONTEND_URL=http://localhost:3000
```

### Development

```bash
npm run start:dev
```

The API will be available at http://localhost:3001/api

### Build

```bash
npm run build
```

### Production

```bash
npm run start:prod
```

## Project Structure

```
src/
├── auth/                   # Authentication module
│   ├── controllers/
│   ├── dto/
│   ├── guards/
│   ├── schemas/
│   ├── strategies/
│   └── services/
├── users/                  # Users module
│   ├── dto/
│   ├── schemas/
│   └── services/
├── session/               # Session management
│   ├── dto/
│   ├── schemas/
│   └── services/
├── common/                # Shared utilities
│   ├── decorators/
│   ├── filters/
│   └── interceptors/
├── config/               # Configuration files
├── app.module.ts
└── main.ts
```

## API Endpoints

### Auth

- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh` - Refresh access token

### Session

- `POST /api/session/guest` - Create guest session
- `GET /api/session/guest` - Get current guest session
- `POST /api/session/update` - Update session data
- `POST /api/session/merge` - Merge guest session

### User

- `GET /api/user/me` - Get current user (protected)

## Security

- Passwords hashed with bcrypt
- JWT access tokens (15 min expiry)
- JWT refresh tokens (7 days expiry)
- httpOnly cookies for token storage
- CORS enabled for frontend origin
- Input validation with class-validator

## Database Models

### User

- firstName
- lastName
- email (unique)
- password (hashed)
- guestSessionIds
- isActive
- lastLoginAt

### RefreshToken

- userId (ref)
- tokenId
- hashedToken
- expiresAt

### GuestSession

- sessionId (unique)
- data (JSON)
- expiresAt