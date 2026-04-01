# Rules.md - Nexus AI Coding Standards

## Strict TypeScript Rules

### No `any` Type
```typescript
// ❌ NEVER DO THIS
const data: any = fetchData();
const handleEvent = (event: any) => { ... }

// ✅ ALWAYS DO THIS
const data: UserData = fetchData();
const handleEvent = (event: React.MouseEvent<HTMLButtonElement>) => { ... }
```

### Explicit Type Definitions
```typescript
// ❌ BAD - Implicit any
function processData(data) {
  return data.map(item => item.value);
}

// ✅ GOOD - Explicit types
interface DataItem {
  id: string;
  value: number;
}

function processData(data: DataItem[]): number[] {
  return data.map((item: DataItem) => item.value);
}
```

### Strict Null Checks
```typescript
// ❌ BAD
const user = users.find(u => u.id === id);
return user.name; // Could be undefined

// ✅ GOOD
const user = users.find(u => u.id === id);
if (!user) {
  throw new NotFoundException('User not found');
}
return user.name;
```

---

## Feature-Based Architecture

### Directory Organization
```
features/
├── auth/
│   ├── components/      # Auth-specific components
│   ├── hooks/           # Auth-specific hooks
│   ├── api/             # Auth API calls
│   ├── types/           # Auth types
│   └── utils/           # Auth utilities
│
├── session/
│   ├── components/
│   ├── hooks/
│   ├── api/
│   ├── types/
│   └── utils/
│
└── dashboard/
    ├── components/
    ├── hooks/
    ├── api/
    ├── types/
    └── utils/
```

### Feature Module Pattern (Backend)
```typescript
// features/auth/auth.module.ts
@Module({
  imports: [
    // Import only what's needed
    JwtModule.registerAsync({ ... }),
    PassportModule,
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService], // Export only public API
})
export class AuthModule {}
```

---

## Separation of Concerns

### Components (UI Only)
```typescript
// ❌ BAD - Business logic in component
const LoginForm = () => {
  const [email, setEmail] = useState('');
  
  const handleSubmit = async () => {
    const response = await fetch('/api/auth/login', { ... });
    const data = await response.json();
    localStorage.setItem('token', data.token);
    router.push('/dashboard');
  };
  
  return <form>...</form>;
};

// ✅ GOOD - UI only, logic in hook
const LoginForm = () => {
  const { login, isLoading, error } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    login({ email, password });
  };
  
  return <form onSubmit={handleSubmit}>...</form>;
};
```

### Hooks (Business Logic)
```typescript
// ✅ GOOD - Business logic in hook
export function useAuth() {
  const router = useRouter();
  const [loginMutation] = useLoginMutation();
  
  const login = async (credentials: LoginCredentials) => {
    try {
      await loginMutation(credentials).unwrap();
      router.push('/dashboard');
    } catch (error) {
      handleError(error);
    }
  };
  
  return { login, ... };
}
```

### Services (Backend)
```typescript
// ❌ BAD - Logic in controller
@Post('login')
async login(@Body() dto: LoginDto) {
  const user = await this.userModel.findOne({ email: dto.email });
  if (!user) throw new UnauthorizedException();
  const isValid = await bcrypt.compare(dto.password, user.password);
  if (!isValid) throw new UnauthorizedException();
  const token = this.jwtService.sign({ sub: user._id });
  return { token };
}

// ✅ GOOD - Logic in service
@Post('login')
async login(@Body() dto: LoginDto, @Res() res: Response) {
  const { user, tokens } = await this.authService.login(dto);
  this.setAuthCookies(res, tokens);
  return { message: 'Login successful', user };
}

// auth.service.ts
async login(dto: LoginDto): Promise<{ user: User; tokens: TokenPair }> {
  const user = await this.validateUser(dto.email, dto.password);
  if (!user) {
    throw new UnauthorizedException('Invalid credentials');
  }
  const tokens = await this.generateTokens(user);
  await this.updateLastLogin(user.id);
  return { user, tokens };
}
```

---

## DTO Validation (Backend)

### Always Use class-validator
```typescript
// ❌ BAD - No validation
@Post('signup')
async signup(@Body() body: any) {
  return this.authService.signup(body);
}

// ✅ GOOD - DTO with validation
export class SignupDto {
  @IsString()
  @IsNotEmpty({ message: 'First name is required' })
  @MaxLength(50)
  firstName!: string;

  @IsString()
  @IsNotEmpty({ message: 'Last name is required' })
  @MaxLength(50)
  lastName!: string;

  @IsEmail({}, { message: 'Please provide a valid email' })
  @IsNotEmpty({ message: 'Email is required' })
  email!: string;

  @IsString()
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  password!: string;
}

@Post('signup')
async signup(@Body() dto: SignupDto) {
  return this.authService.signup(dto);
}
```

### Global Validation Pipe
```typescript
// main.ts
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,           // Strip non-whitelisted properties
    forbidNonWhitelisted: true, // Throw error for extra properties
    transform: true,            // Transform payloads to DTO instances
    transformOptions: {
      enableImplicitConversion: true,
    },
  }),
);
```

---

## Error Handling

### Backend Exception Filter
```typescript
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status = exception instanceof HttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    const message = exception instanceof HttpException
      ? exception.message
      : 'Internal server error';

    response.status(status).json({
      success: false,
      statusCode: status,
      message,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}
```

### Frontend Error Handling
```typescript
// ❌ BAD - Unhandled errors
const fetchData = async () => {
  const response = await api.get('/users');
  return response.data;
};

// ✅ GOOD - Proper error handling
const fetchData = async (): Promise<Result<User[], ApiError>> => {
  try {
    const response = await api.get<ApiResponse<User[]>>('/users');
    return { success: true, data: response.data.data };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      return { 
        success: false, 
        error: error.response?.data ?? { message: 'Network error' } 
      };
    }
    return { success: false, error: { message: 'Unknown error' } };
  }
};
```

### React Error Boundaries
```typescript
// components/ErrorBoundary.tsx
class ErrorBoundary extends React.Component<Props, State> {
  state = { hasError: false };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    logError(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}
```

---

## Centralized API Layer

### Axios Instance
```typescript
// lib/api-client.ts
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true, // Send cookies
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add auth headers if needed
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Try to refresh token
      try {
        await apiClient.post('/auth/refresh');
        return apiClient(error.config);
      } catch {
        // Redirect to login
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);
```

### RTK Query API Slice
```typescript
// store/apiSlice.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL,
    credentials: 'include',
  }),
  tagTypes: ['User', 'Session'],
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginCredentials>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['User'],
    }),
    // ... more endpoints
  }),
});
```

---

## Reusable Components Only

### Component Composition
```typescript
// ❌ BAD - Duplicated components
const LoginButton = () => <button>Login</button>;
const SignupButton = () => <button>Signup</button>;

// ✅ GOOD - Reusable component
interface ButtonProps {
  variant?: 'contained' | 'outlined' | 'text';
  color?: 'primary' | 'secondary';
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'contained',
  color = 'primary',
  loading = false,
  disabled = false,
  onClick,
  children,
}) => (
  <MuiButton
    variant={variant}
    color={color}
    disabled={disabled || loading}
    onClick={onClick}
  >
    {loading ? <CircularProgress size={20} /> : children}
  </MuiButton>
);

// Usage
<Button onClick={handleLogin} loading={isLoading}>
  Login
</Button>
```

### Component Props Interface
```typescript
// Always define props interface
interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  title,
  subtitle,
}) => {
  return (
    <Box>
      <Typography variant="h4">{title}</Typography>
      {subtitle && <Typography>{subtitle}</Typography>}
      {children}
    </Box>
  );
};
```

---

## No Hardcoded Values

### Environment Variables
```typescript
// ❌ BAD - Hardcoded values
const API_URL = 'http://localhost:3001/api';
const JWT_SECRET = 'my-secret-key';
const TOKEN_EXPIRY = '15m';

// ✅ GOOD - Environment variables
const API_URL = process.env.NEXT_PUBLIC_API_URL!;
const JWT_SECRET = process.env.JWT_ACCESS_SECRET!;
const TOKEN_EXPIRY = process.env.JWT_ACCESS_EXPIRATION || '15m';
```

### Configuration Files
```typescript
// config/app.config.ts
export const appConfig = {
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
    timeout: 10000,
  },
  auth: {
    accessTokenExpiry: '15m',
    refreshTokenExpiry: '7d',
    cookieName: 'accessToken',
  },
  ui: {
    pageSize: 10,
    debounceMs: 300,
  },
} as const;
```

### Constants File
```typescript
// constants/routes.ts
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  DASHBOARD: '/dashboard',
} as const;

// constants/api.ts
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    SIGNUP: '/auth/signup',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
  },
  USER: {
    ME: '/user/me',
  },
  SESSION: {
    GUEST: '/session/guest',
    UPDATE: '/session/update',
    MERGE: '/session/merge',
  },
} as const;
```

---

## Clean, Scalable Architecture

### Single Responsibility Principle
```typescript
// ❌ BAD - Multiple responsibilities
class UserService {
  create() { /* ... */ }
  sendEmail() { /* ... */ }
  validatePassword() { /* ... */ }
  generateToken() { /* ... */ }
}

// ✅ GOOD - Single responsibility
class UserService {
  create() { /* ... */ }
  findById() { /* ... */ }
  update() { /* ... */ }
}

class AuthService {
  login() { /* ... */ }
  logout() { /* ... */ }
  refreshToken() { /* ... */ }
}

class EmailService {
  send() { /* ... */ }
}
```

### Dependency Injection
```typescript
// ❌ BAD - Tight coupling
class UserController {
  private userService = new UserService();

  getUser() {
    return this.userService.findById();
  }
}

// ✅ GOOD - Dependency injection
@Controller('user')
class UserController {
  constructor(private readonly userService: UserService) {}

  @Get(':id')
  getUser(@Param('id') id: string) {
    return this.userService.findById(id);
  }
}
```

### Module Boundaries
```typescript
// ✅ GOOD - Clear module exports
// users/users.module.ts
@Module({
  imports: [MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // Only export public API
})
export class UsersModule {}

// auth/auth.module.ts
@Module({
  imports: [
    UsersModule, // Import UsersModule, not UserModel directly
    PassportModule,
    JwtModule.registerAsync({ ... }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
})
export class AuthModule {}
```

---

## Naming Conventions

### Files
- Components: `PascalCase.tsx` (e.g., `LoginForm.tsx`)
- Hooks: `camelCase.ts` (e.g., `useAuth.ts`)
- Services: `camelCase.service.ts` (e.g., `auth.service.ts`)
- Controllers: `camelCase.controller.ts` (e.g., `auth.controller.ts`)
- Modules: `camelCase.module.ts` (e.g., `auth.module.ts`)

### Variables
```typescript
// Boolean - use is/has prefix
const isAuthenticated = true;
const hasPermission = false;

// Functions - use verb prefix
const handleSubmit = () => { };
const fetchData = () => { };

// Constants - UPPER_SNAKE_CASE
const MAX_RETRIES = 3;
const API_BASE_URL = '...';

// Types - PascalCase
interface UserData { }
type UserRole = 'admin' | 'user';
```

### Database
```typescript
// Schemas - PascalCase
@Schema()
export class User { }

// Properties - camelCase
@Prop({ required: true })
firstName!: string;

// References - use ObjectId
@Prop({ type: Types.ObjectId, ref: 'User' })
userId!: Types.ObjectId;
```

---

## Import Order

```typescript
// 1. React/Next
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

// 2. Third-party
import { Box, Button, TextField } from '@mui/material';
import { useQuery } from '@tanstack/react-query';

// 3. Internal - use path aliases
import { useAuth } from '@/hooks';
import { AuthLayout } from '@/components/layout';
import { apiClient } from '@/lib/api-client';

// 4. Types
import type { User, LoginCredentials } from '@/types';

// 5. Styles (if any)
import styles from './styles.module.css';
```

---

## Testing Requirements

### Unit Tests
```typescript
// auth.service.spec.ts
describe('AuthService', () => {
  let service: AuthService;
  let usersService: MockType<UsersService>;

  beforeEach(() => {
    const module = TestBed.create(AuthService)
      .mock(UsersService)
      .compile();
    
    service = module.get(AuthService);
    usersService = module.get(UsersService);
  });

  it('should throw UnauthorizedException for invalid credentials', async () => {
    usersService.findByEmail.mockResolvedValue(null);
    
    await expect(service.login({ email: 'test@test.com', password: 'pass' }))
      .rejects.toThrow(UnauthorizedException);
  });
});
```

### Integration Tests
```typescript
// auth.controller.e2e-spec.ts
describe('AuthController (e2e)', () => {
  it('/auth/login (POST) should return tokens', () => {
    return request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'test@test.com', password: 'password' })
      .expect(200)
      .expect((res) => {
        expect(res.body.data.user).toBeDefined();
      });
  });
});
```

---

## Git Commit Standards

### Branch Names
```
feature/auth-module
feature/session-management
bugfix/token-refresh
hotfix/security-patch
```

### Commit Messages
```
feat(auth): implement JWT refresh token rotation
fix(session): resolve guest session merge issue
docs(api): update authentication endpoints documentation
refactor(users): extract password validation to service
test(auth): add unit tests for auth service
chore(deps): update dependencies
```

---

## Performance Rules

### React Optimization
```typescript
// ❌ BAD - Re-renders on every parent update
const ChildComponent = ({ data }) => {
  return <div>{data.name}</div>;
};

// ✅ GOOD - Memoized component
const ChildComponent = React.memo(({ data }: { data: Data }) => {
  return <div>{data.name}</div>;
});

// ✅ GOOD - Use callbacks
const ParentComponent = () => {
  const handleClick = useCallback((id: string) => {
    // Handle click
  }, []); // Dependencies only

  return <ChildComponent onClick={handleClick} />;
};
```

### Query Optimization
```typescript
// ✅ GOOD - Use TanStack Query caching
const { data } = useQuery({
  queryKey: ['user', userId],
  queryFn: () => fetchUser(userId),
  staleTime: 5 * 60 * 1000, // 5 minutes
  cacheTime: 30 * 60 * 1000, // 30 minutes
});
```

---

## Documentation Standards

### JSDoc Comments
```typescript
/**
 * Authenticates a user with email and password.
 * 
 * @param credentials - The login credentials
 * @param credentials.email - User's email address
 * @param credentials.password - User's password
 * @returns Promise resolving to auth response with user data
 * @throws UnauthorizedException if credentials are invalid
 * 
 * @example
 * const result = await authService.login({ email: 'user@example.com', password: 'pass' });
 */
async login(credentials: LoginCredentials): Promise<AuthResponse> {
  // Implementation
}
```

### README Sections
1. Project Overview
2. Tech Stack
3. Installation
4. Environment Setup
5. Scripts
6. API Documentation
7. Folder Structure
8. Contributing Guide