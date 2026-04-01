'use client';

import { AuthLayout } from '@/components/layout';
import { LoginForm } from '@/components/auth';

export default function LoginPage() {
  return (
    <AuthLayout title="Sign In" subtitle="Welcome back! Please sign in to continue.">
      <LoginForm />
    </AuthLayout>
  );
}