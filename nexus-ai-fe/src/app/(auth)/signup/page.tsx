'use client';

import { AuthLayout } from '@/components/layout';
import { SignupForm } from '@/components/auth';

export default function SignupPage() {
  return (
    <AuthLayout title="Create Account" subtitle="Join Nexus AI and start your journey.">
      <SignupForm />
    </AuthLayout>
  );
}