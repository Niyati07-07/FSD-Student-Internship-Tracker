import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import {
  getCurrentSession,
  loginWithEmail,
  logoutSession,
  registerStudent,
  seedDefaultAccounts,
  getAllRegisteredEmails,
} from '../utils/authService';

// AuthContext wraps the swappable authService adapter (currently localStorage,
// ready to be replaced by Firebase Auth or Supabase Auth).
export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    async function initAuth() {
      try {
        seedDefaultAccounts();
        const sessionUser = await getCurrentSession();
        if (active) {
          setUser(sessionUser);
        }
      } finally {
        if (active) {
          setInitializing(false);
        }
      }
    }

    initAuth();
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (credentials) => {
    setAuthSubmitting(true);
    try {
      const loggedInUser = await loginWithEmail(credentials);
      setUser(loggedInUser);
      return loggedInUser;
    } finally {
      setAuthSubmitting(false);
    }
  }, []);

  const register = useCallback(async (formData) => {
    setAuthSubmitting(true);
    try {
      return await registerStudent(formData);
    } finally {
      setAuthSubmitting(false);
    }
  }, []);

  const logout = useCallback(async () => {
    await logoutSession();
    setUser(null);
  }, []);

  const checkExistingEmails = useCallback(async () => {
    return getAllRegisteredEmails();
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'admin',
      initializing,
      authSubmitting,
      login,
      register,
      logout,
      checkExistingEmails,
    }),
    [user, initializing, authSubmitting, login, register, logout, checkExistingEmails]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
