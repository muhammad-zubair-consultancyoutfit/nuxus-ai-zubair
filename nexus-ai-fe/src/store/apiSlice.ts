import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  LoginCredentials,
  SignupData,
  User,
  ApiResponse,
  GuestSession,
} from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
    credentials: 'include',
  }),
  tagTypes: ['User', 'Session'],
  endpoints: (builder) => ({
    // Auth endpoints
    signup: builder.mutation<ApiResponse<{ message: string; user: User }>, SignupData>({
      query: (credentials) => ({
        url: '/auth/signup',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['User'],
    }),
    login: builder.mutation<ApiResponse<{ message: string; user: User }>, LoginCredentials>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['User'],
    }),
    logout: builder.mutation<ApiResponse<{ message: string }>, void>({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
      invalidatesTags: ['User', 'Session'],
    }),
    getCurrentUser: builder.query<ApiResponse<User>, void>({
      query: () => '/user/me',
      providesTags: ['User'],
    }),
    // Session endpoints
    createGuestSession: builder.mutation<ApiResponse<GuestSession>, { initialData?: Record<string, unknown> }>({
      query: (body) => ({
        url: '/session/guest',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Session'],
    }),
    getGuestSession: builder.query<ApiResponse<GuestSession | { sessionId: null; data: Record<string, unknown> }>, void>({
      query: () => '/session/guest',
      providesTags: ['Session'],
    }),
    updateGuestSession: builder.mutation<ApiResponse<GuestSession>, { key: string; value: unknown }>({
      query: (body) => ({
        url: '/session/update',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Session'],
    }),
    mergeSession: builder.mutation<ApiResponse<{ message: string; mergedData: Record<string, unknown> }>, string>({
      query: (sessionId) => ({
        url: '/session/merge',
        method: 'POST',
        body: { sessionId },
      }),
    }),
  }),
});

export const {
  useSignupMutation,
  useLoginMutation,
  useLogoutMutation,
  useGetCurrentUserQuery,
  useCreateGuestSessionMutation,
  useGetGuestSessionQuery,
  useUpdateGuestSessionMutation,
  useMergeSessionMutation,
} = apiSlice;