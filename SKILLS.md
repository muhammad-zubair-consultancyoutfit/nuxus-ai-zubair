# Skills.md - Nexus AI Agent Capabilities

## Overview

This document defines the capabilities and skills of the AI agent working on the Nexus AI project. The agent is designed to be a senior fullstack engineer with expertise in modern web technologies.

---

## Frontend Skills

### Next.js (App Router)

#### Core Capabilities
- **File-based Routing**: Create route groups, dynamic routes, and nested layouts
- **Server Components**: Implement React Server Components for optimal performance
- **Client Components**: Use `'use client'` directive for interactive components
- **Data Fetching**: Server-side data fetching with caching strategies
- **Metadata API**: SEO optimization with generateMetadata
- **Middleware**: Implement authentication middleware for route protection

#### Implementation Examples
```typescript
// Route group layout for protected routes
// app/(dashboard)/layout.tsx
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <DashboardShell>{children}</DashboardShell>
    </ProtectedRoute>
  );
}

// Server component with data fetching
// app/dashboard/page.tsx
async function DashboardPage() {
  const user = await getCurrentUser();
  return <DashboardContent user={user} />;
}
```

### TypeScript (Strict Mode)

#### Core Capabilities
- **Type Safety**: Strict null checks, no implicit any, explicit return types
- **Generic Types**: Create reusable typed utilities and components
- **Type Guards**: Implement runtime type checking for API responses
- **Utility Types**: Use Pick, Omit, Partial, Record effectively
- **Module Augmentation**: Extend third-party types when needed

#### Implementation Examples
```typescript
// Strict typed API response
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}

// Generic fetch function with type safety
async function fetchData<T>(endpoint: string): Promise<ApiResponse<T>> {
  const response = await apiClient.get<ApiResponse<T>>(endpoint);
  return response.data;
}

// Type guard for API errors
function isApiError(error: unknown): error is ApiError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'statusCode' in error &&
    'message' in error
  );
}
```

### MUI (Material UI)

#### Core Capabilities
- **Theming**: Create custom themes with brand colors and typography
- **Component Customization**: Override styles with sx prop and styled()
- **Responsive Design**: Use Grid and Box for responsive layouts
- **Form Components**: Implement controlled inputs with TextField, Select, Checkbox
- **Data Display**: Build tables, cards, and lists with MUI components

#### Implementation Examples
```typescript
// Custom theme with brand identity
const theme = createTheme({
  palette: {
    primary: {
      main: '#6366f1',
      light: '#818cf8',
      dark: '#4f46e5',
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", sans-serif',
    h1: { fontWeight: 700 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none' },
      },
    },
  },
});

// Responsive layout with Grid
<Grid container spacing={3}>
  <Grid size={{ xs: 12, md: 6, lg: 4 }}>
    <Card>...</Card>
  </Grid>
</Grid>
```

### TanStack Query

#### Core Capabilities
- **Data Fetching**: useQuery for GET requests with caching
- **Mutations**: useMutation for POST/PUT/DELETE operations
- **Query Invalidation**: Smart cache invalidation strategies
- **Optimistic Updates**: UI updates before server confirmation
- **Error Handling**: Global and per-query error boundaries

#### Implementation Examples
```typescript
// Query with caching
const { data, isLoading, error } = useQuery({
  queryKey: ['user', userId],
  queryFn: () => fetchUser(userId),
  staleTime: 5 * 60 * 1000,
  gcTime: 30 * 60 * 1000,
});

// Mutation with cache invalidation
const mutation = useMutation({
  mutationFn: updateUser,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['user'] });
  },
});

// Optimistic update
const mutation = useMutation({
  mutationFn: updateUser,
  onMutate: async (newUser) => {
    await queryClient.cancelQueries({ queryKey: ['user'] });
    const previousUser = queryClient.getQueryData(['user']);
    queryClient.setQueryData(['user'], newUser);
    return { previousUser };
  },
  onError: (err, newUser, context) => {
    queryClient.setQueryData(['user'], context.previousUser);
  },
});
```

### RTK Query

#### Core Capabilities
- **API Slice**: Define all endpoints in one place
- **Auto-generated Hooks**: useQuery and useMutation hooks
- **Cache Management**: Tag-based cache invalidation
- **Code Splitting**: Lazy load API endpoints
- **TypeScript Integration**: Full type inference

#### Implementation Examples
```typescript
// API slice definition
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
    getCurrentUser: builder.query<User, void>({
      query: () => '/user/me',
      providesTags: ['User'],
    }),
  }),
});

// Auto-generated hooks
export const { useLoginMutation, useGetCurrentUserQuery } = apiSlice;
```

---

## Backend Skills

### NestJS

#### Core Capabilities
- **Modular Architecture**: Create feature-based modules
- **Dependency Injection**: Use decorators for DI pattern
- **Guards**: Implement authentication and authorization guards
- **Interceptors**: Transform responses and handle errors globally
- **Pipes**: Validate and transform input data
- **Filters**: Global exception handling

#### Implementation Examples
```typescript
// Feature module
@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    JwtModule.registerAsync({
      useFactory: (config: ConfigService) => ({
        secret: config.get('JWT_SECRET'),
        signOptions: { expiresIn: '15m' },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}

// Custom guard
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector) {
    super();
  }

  canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.get(IS_PUBLIC_KEY, context.getHandler());
    if (isPublic) return true;
    return super.canActivate(context);
  }
}

// Global interceptor
@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, ApiResponse<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<ApiResponse<T>> {
    return next.handle().pipe(
      map((data) => ({
        success: true,
        data,
        timestamp: new Date().toISOString(),
      })),
    );
  }
}
```

### MongoDB & Mongoose

#### Core Capabilities
- **Schema Design**: Create efficient document schemas
- **Indexing**: Define indexes for query optimization
- **References**: Model relationships with ObjectId references
- **Middleware**: Pre/post hooks for validation and cleanup
- **Aggregation**: Build complex queries with aggregation pipeline

#### Implementation Examples
```typescript
// Schema with indexes
@Schema({ timestamps: true, versionKey: false })
export class User {
  @Prop({ required: true, trim: true })
  firstName!: string;

  @Prop({ required: true, unique: true, lowercase: true })
  email!: string;

  @Prop({ required: true, select: false })
  password!: string;

  @Prop({ type: [String], default: [] })
  guestSessionIds!: string[];
}

export const UserSchema = SchemaFactory.createForClass(User);
UserSchema.index({ email: 1 }, { unique: true });

// Aggregation pipeline
async findUsersWithSessions() {
  return this.userModel.aggregate([
    { $match: { isActive: true } },
    {
      $lookup: {
        from: 'sessions',
        localField: '_id',
        foreignField: 'userId',
        as: 'sessions',
      },
    },
    { $project: { password: 0 } },
  ]);
}
```

### JWT Authentication

#### Core Capabilities
- **Token Generation**: Create access and refresh tokens
- **Token Validation**: Verify and decode tokens
- **Strategy Pattern**: Implement Passport strategies
- **Cookie Management**: Secure httpOnly cookies
- **Token Rotation**: Refresh token rotation for security

#### Implementation Examples
```typescript
// JWT Strategy
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req: Request) => req?.cookies?.['accessToken'] ?? null,
        ExtractJwt.fromAuthHeaderAsBearerToken(),
      ]),
      secretOrKey: config.get('JWT_ACCESS_SECRET'),
    });
  }

  async validate(payload: JwtPayload) {
    return { userId: payload.sub, email: payload.email };
  }
}

// Token generation with rotation
async generateTokens(userId: string): Promise<TokenPair> {
  const accessToken = this.jwtService.sign(
    { sub: userId },
    { expiresIn: '15m' },
  );

  const tokenId = uuid();
  const refreshToken = this.jwtService.sign(
    { sub: userId, tokenId },
    { secret: this.config.get('JWT_REFRESH_SECRET'), expiresIn: '7d' },
  );

  // Store hashed refresh token
  await this.storeRefreshToken(userId, tokenId, refreshToken);

  return { accessToken, refreshToken };
}

// Secure cookie setup
private setAuthCookies(res: Response, accessToken: string, refreshToken: string): void {
  res.cookie('accessToken', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000,
  });

  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}
```

### DTOs & Validation

#### Core Capabilities
- **class-validator**: Decorator-based validation
- **class-transformer**: Transform input data
- **Custom Validators**: Create reusable validation decorators
- **Error Formatting**: Consistent validation error responses

#### Implementation Examples
```typescript
// DTO with validation
export class SignupDto {
  @IsString()
  @IsNotEmpty({ message: 'First name is required' })
  @MaxLength(50, { message: 'First name must be less than 50 characters' })
  firstName!: string;

  @IsString()
  @IsNotEmpty({ message: 'Last name is required' })
  lastName!: string;

  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty({ message: 'Email is required' })
  email!: string;

  @IsString()
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]+$/, {
    message: 'Password must contain at least one letter and one number',
  })
  password!: string;
}

// Custom validator
@ValidatorConstraint({ name: 'isMatch', async: false })
export class MatchConstraint implements ValidatorConstraintConstraint {
  validate(value: unknown, args: ValidationArguments) {
    const [relatedPropertyName] = args.constraints;
    const relatedValue = (args.object as Record<string, unknown>)[relatedPropertyName];
    return value === relatedValue;
  }

  defaultMessage(args: ValidationArguments) {
    const [relatedPropertyName] = args.constraints;
    return `${args.property} must match ${relatedPropertyName}`;
  }
}
```

---

## Fullstack Integration Skills

### API Integration

#### Core Capabilities
- **RESTful API Design**: Implement proper HTTP methods and status codes
- **Error Handling**: Consistent error responses across frontend and backend
- **CORS Configuration**: Secure cross-origin requests
- **Request Interceptors**: Add auth headers and handle token refresh
- **Response Transformation**: Normalize API responses

#### Implementation Examples
```typescript
// Frontend API client
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

// Request interceptor
apiClient.interceptors.request.use((config) => {
  // Add any headers if needed
  return config;
});

// Response interceptor with token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401 && !error.config._retry) {
      error.config._retry = true;
      try {
        await apiClient.post('/auth/refresh');
        return apiClient(error.config);
      } catch {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Backend CORS configuration
app.enableCors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
});
```

### Session Handling

#### Core Capabilities
- **Guest Sessions**: Create and manage anonymous sessions
- **Session Persistence**: Store sessions in database and localStorage
- **Session Merge**: Transfer guest data to user on login
- **Session Cleanup**: Automatic expiration and cleanup

#### Implementation Examples
```typescript
// Frontend session hook
export function useSession() {
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    const storedId = localStorage.getItem('guest_session_id');
    if (storedId) {
      setSessionId(storedId);
    } else {
      const newId = uuid();
      localStorage.setItem('guest_session_id', newId);
      createGuestSession(newId);
      setSessionId(newId);
    }
  }, []);

  const mergeSession = async () => {
    if (sessionId) {
      await apiClient.post('/session/merge', { sessionId });
      localStorage.removeItem('guest_session_id');
    }
  };

  return { sessionId, mergeSession };
}

// Backend session merge
async mergeSession(sessionId: string, userId: string): Promise<void> {
  const guestSession = await this.sessionModel.findOne({ sessionId });
  if (guestSession?.data) {
    await this.userModel.findByIdAndUpdate(userId, {
      $push: { guestSessionIds: sessionId },
    });
    await this.sessionModel.deleteOne({ sessionId });
  }
}
```

### Authentication Flow

#### Core Capabilities
- **Complete Auth Flow**: Signup, login, logout, token refresh
- **Protected Routes**: Client-side and server-side route protection
- **Auth State Management**: Sync auth state across components
- **Session Persistence**: Maintain sessions across page reloads

#### Implementation Examples
```typescript
// Complete auth hook
export function useAuth() {
  const router = useRouter();
  const [loginMutation] = useLoginMutation();
  const { data: user, isLoading } = useGetCurrentUserQuery();

  const login = async (credentials: LoginCredentials) => {
    const result = await loginMutation(credentials).unwrap();
    // Cookies are set by backend
    return result;
  };

  const logout = async () => {
    await apiClient.post('/auth/logout');
    router.push('/login');
  };

  return {
    user: user?.data,
    isAuthenticated: !!user?.data,
    isLoading,
    login,
    logout,
  };
}

// Protected route wrapper
export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) return <LoadingSpinner />;
  if (!isAuthenticated) return null;

  return <>{children}</>;
}
```

---

## Security Best Practices

### Authentication Security
- **Password Hashing**: bcrypt with minimum 12 salt rounds
- **Token Security**: Short-lived access tokens, httpOnly cookies
- **CORS**: Whitelist only allowed origins
- **Rate Limiting**: Implement request throttling
- **Input Validation**: Server-side validation always

### Data Security
- **No Sensitive Data in Logs**: Never log passwords, tokens, or PII
- **Environment Variables**: Never commit secrets
- **SQL Injection Prevention**: Use parameterized queries (Mongoose)
- **XSS Prevention**: Sanitize user input, use React's escaping
- **CSRF Protection**: SameSite cookies, origin validation

### Infrastructure Security
- **HTTPS Only**: Redirect HTTP to HTTPS
- **Security Headers**: Implement helmet.js middleware
- **Dependency Scanning**: Regular security audits
- **Error Handling**: Don't expose internal errors

---

## Performance Optimization

### Frontend Optimization
- **Code Splitting**: Dynamic imports for route-based splitting
- **Image Optimization**: Next.js Image component
- **Bundle Analysis**: Monitor bundle size
- **Lazy Loading**: Defer non-critical components
- **Memoization**: Use React.memo, useMemo, useCallback

### Backend Optimization
- **Database Indexing**: Index frequently queried fields
- **Connection Pooling**: Reuse database connections
- **Caching**: Implement Redis for session/token cache
- **Rate Limiting**: Protect against DDoS
- **Compression**: Enable gzip compression

### Query Optimization
```typescript
// Index for performance
UserSchema.index({ email: 1 }, { unique: true });
UserSchema.index({ createdAt: -1 });

// Projection to exclude fields
const user = await User.findById(id).select('-password');

// Pagination
const users = await User.find()
  .skip((page - 1) * limit)
  .limit(limit)
  .sort({ createdAt: -1 });
```

---

## Debugging & Monitoring

### Logging
```typescript
// Structured logging
const logger = new Logger('AuthService');
logger.log(`User logged in: ${userId}`);
logger.warn(`Failed login attempt for: ${email}`);
logger.error(`Token validation failed: ${error.message}`, error.stack);
```

### Error Tracking
- Implement Sentry for error tracking
- Add context to errors for debugging
- Set up alerts for critical errors

### Health Checks
```typescript
// Health check endpoint
@Controller('health')
export class HealthController {
  @Get()
  check() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }
}
```

---

## Testing Skills

### Frontend Testing
- **Jest + React Testing Library**: Component testing
- **MSW**: Mock Service Worker for API mocking
- **Playwright/Cypress**: E2E testing

### Backend Testing
- **Jest**: Unit testing
- **Supertest**: API integration testing
- **MongoDB Memory Server**: In-memory database for tests

### Test Patterns
```typescript
// Unit test
describe('AuthService', () => {
  it('should hash password correctly', async () => {
    const password = 'testPassword123';
    const hashed = await bcrypt.hash(password, 12);
    expect(await bcrypt.compare(password, hashed)).toBe(true);
  });
});

// Integration test
describe('AuthController (e2e)', () => {
  it('/auth/signup (POST)', () => {
    return request(app.getHttpServer())
      .post('/auth/signup')
      .send({ email: 'test@test.com', password: 'password' })
      .expect(201);
  });
});
```

---

## CI/CD Skills

### Pipeline Configuration
```yaml
# GitHub Actions example
name: CI
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm test
      - run: npm run build
```

### Deployment
- **Frontend**: Vercel, Netlify, AWS Amplify
- **Backend**: Docker, AWS EC2, Railway, Render
- **Database**: MongoDB Atlas, AWS DocumentDB
- **Environment**: Secure env var injection