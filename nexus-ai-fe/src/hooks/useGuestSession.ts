'use client';

import { useCallback, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const GUEST_SESSION_KEY = 'nexus_guest_session_id';
const GUEST_DATA_KEY = 'nexus_guest_data';

export interface GuestSessionData {
  sessionId: string;
  createdAt: string;
  preferences: Record<string, unknown>;
  recentActions: string[];
}

export function useGuestSession() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [sessionData, setSessionData] = useState<GuestSessionData | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize guest session on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const initializeSession = () => {
      const storedSessionId = localStorage.getItem(GUEST_SESSION_KEY);
      const storedData = localStorage.getItem(GUEST_DATA_KEY);

      if (storedSessionId) {
        setSessionId(storedSessionId);
        if (storedData) {
          try {
            setSessionData(JSON.parse(storedData));
          } catch {
            // Invalid data, reset
            localStorage.removeItem(GUEST_DATA_KEY);
          }
        }
      } else {
        // Create new guest session
        const newSessionId = uuidv4();
        const now = new Date().toISOString();
        const newSessionData: GuestSessionData = {
          sessionId: newSessionId,
          createdAt: now,
          preferences: {},
          recentActions: [],
        };

        localStorage.setItem(GUEST_SESSION_KEY, newSessionId);
        localStorage.setItem(GUEST_DATA_KEY, JSON.stringify(newSessionData));

        setSessionId(newSessionId);
        setSessionData(newSessionData);
      }

      setIsInitialized(true);
    };

    initializeSession();
  }, []);

  // Update session data
  const updateSessionData = useCallback((key: string, value: unknown) => {
    if (!sessionData) return;

    const updatedData = {
      ...sessionData,
      [key]: value,
    };

    localStorage.setItem(GUEST_DATA_KEY, JSON.stringify(updatedData));
    setSessionData(updatedData as GuestSessionData);
  }, [sessionData]);

  // Add action to recent actions
  const addAction = useCallback((action: string) => {
    if (!sessionData) return;

    const recentActions = [action, ...sessionData.recentActions.slice(0, 9)];
    updateSessionData('recentActions', recentActions);
  }, [sessionData, updateSessionData]);

  // Set preference
  const setPreference = useCallback((key: string, value: unknown) => {
    if (!sessionData) return;

    const preferences = {
      ...sessionData.preferences,
      [key]: value,
    };

    updateSessionData('preferences', preferences);
  }, [sessionData, updateSessionData]);

  // Clear session (for logout or after merge)
  const clearSession = useCallback(() => {
    if (typeof window === 'undefined') return;

    localStorage.removeItem(GUEST_SESSION_KEY);
    localStorage.removeItem(GUEST_DATA_KEY);
    setSessionId(null);
    setSessionData(null);
  }, []);

  // Get session ID for API calls
  const getSessionId = useCallback(() => {
    return sessionId;
  }, [sessionId]);

  return {
    sessionId,
    sessionData,
    isInitialized,
    isGuest: !!sessionId && isInitialized,
    updateSessionData,
    addAction,
    setPreference,
    clearSession,
    getSessionId,
  };
}