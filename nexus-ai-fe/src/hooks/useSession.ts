import { useCallback, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import {
  useCreateGuestSessionMutation,
  useGetGuestSessionQuery,
  useUpdateGuestSessionMutation,
} from '@/store/apiSlice';

const GUEST_SESSION_KEY = 'nexus_guest_session_id';

export function useSession() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  const [createGuestSessionMutation] = useCreateGuestSessionMutation();
  const [updateGuestSessionMutation] = useUpdateGuestSessionMutation();
  const { data: sessionData, refetch: refetchSession } = useGetGuestSessionQuery(undefined, {
    skip: !sessionId,
  });

  // Initialize guest session on mount
  useEffect(() => {
    const initializeSession = async () => {
      if (typeof window === 'undefined') return;

      const storedSessionId = localStorage.getItem(GUEST_SESSION_KEY);

      if (storedSessionId) {
        setSessionId(storedSessionId);
      } else {
        // Create a new guest session
        try {
          const result = await createGuestSessionMutation({}).unwrap();
          const newSessionId = result.data.sessionId;
          localStorage.setItem(GUEST_SESSION_KEY, newSessionId);
          setSessionId(newSessionId);
        } catch (error) {
          // Fallback to local UUID if API fails
          const fallbackId = uuidv4();
          localStorage.setItem(GUEST_SESSION_KEY, fallbackId);
          setSessionId(fallbackId);
        }
      }

      setIsInitialized(true);
    };

    initializeSession();
  }, [createGuestSessionMutation]);

  const updateSessionData = useCallback(async (key: string, value: unknown) => {
    if (!sessionId) return;

    try {
      await updateGuestSessionMutation({ key, value }).unwrap();
      await refetchSession();
    } catch (error) {
      console.error('Failed to update session data:', error);
    }
  }, [sessionId, updateGuestSessionMutation, refetchSession]);

  const clearSession = useCallback(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(GUEST_SESSION_KEY);
      setSessionId(null);
    }
  }, []);

  const getSessionId = useCallback(() => {
    return sessionId;
  }, [sessionId]);

  return {
    sessionId,
    sessionData: sessionData?.data?.data ?? {},
    isInitialized,
    isGuest: !!sessionId,
    updateSessionData,
    clearSession,
    getSessionId,
    refetchSession,
  };
}