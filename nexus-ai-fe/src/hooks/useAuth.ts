import { useCallback } from 'react';
import { useLoginMutation, useLogoutMutation, useSignupMutation, useGetCurrentUserQuery } from '@/store/apiSlice';
import { LoginCredentials, SignupData } from '@/types';

export function useAuth() {
  const [loginMutation, loginState] = useLoginMutation();
  const [logoutMutation, logoutState] = useLogoutMutation();
  const [signupMutation, signupState] = useSignupMutation();
  const { data: userData, isLoading: isUserLoading, refetch: refetchUser } = useGetCurrentUserQuery();

  const login = useCallback(async (credentials: LoginCredentials) => {
    const result = await loginMutation(credentials).unwrap();
    return result;
  }, [loginMutation]);

  const signup = useCallback(async (data: SignupData) => {
    const result = await signupMutation(data).unwrap();
    return result;
  }, [signupMutation]);

  const logout = useCallback(async () => {
    const result = await logoutMutation().unwrap();
    return result;
  }, [logoutMutation]);

  return {
    user: userData?.data ?? null,
    isAuthenticated: !!userData?.data,
    isLoading: isUserLoading || loginState.isLoading || signupState.isLoading,
    isLoggingIn: loginState.isLoading,
    isSigningUp: signupState.isLoading,
    isLoggingOut: logoutState.isLoading,
    login,
    signup,
    logout,
    refetchUser,
  };
}