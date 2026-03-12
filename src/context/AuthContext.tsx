// ============================================================
// src/context/AuthContext.tsx
//
// Provides authentication state to the entire app.
// Uses Firebase Auth's onAuthStateChanged to persist session
// automatically across app restarts.
// ============================================================

import React, {
  createContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from 'react';
import { AuthUser } from '../types';
import { auth } from '../firebase/firebaseConfig';
import { loginUser, logoutUser, registerUser } from '../services/authService';

// ---- Context shape ---- //
interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

// Create the context with a sensible default
export const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => {},
  register: async () => {},
  logout: async () => {},
});

// ---- Provider component ---- //
interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  // loading=true while we wait for the initial auth state to resolve
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    /**
     * onAuthStateChanged fires immediately on subscribe with the current user
     * (or null if not signed in). This is how session persistence works without
     * any extra AsyncStorage wiring — Firebase handles token storage natively.
     */
    const unsubscribe = auth().onAuthStateChanged(firebaseUser => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    // Cleanup the listener when the component unmounts
    return unsubscribe;
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    await loginUser(email, password);
    // onAuthStateChanged will update `user` state automatically
  }, []);

  const register = useCallback(async (name: string, email: string, password: string) => {
    await registerUser(name, email, password);
    // onAuthStateChanged will update `user` state automatically
  }, []);

  const logout = useCallback(async () => {
    await logoutUser();
    // onAuthStateChanged fires with null → user state clears automatically
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
