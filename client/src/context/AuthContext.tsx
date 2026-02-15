import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { onAuthStateChanged, type User as FirebaseUser } from "firebase/auth";
import { auth } from "@/lib/firebase";
import {
  registerCustomer,
  loginCustomer,
  logoutCustomer,
  deleteCustomerAccount,
  getCustomerProfile,
  type CustomerProfile,
} from "@/services/authService";

interface AuthState {
  user: FirebaseUser | null;
  profile: CustomerProfile | null;
  isGuest: boolean;
  isLoading: boolean;
  login: (phone: string, password: string) => Promise<void>;
  register: (fullName: string, phone: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  deleteAccount: () => Promise<void>;
  browseAsGuest: () => void;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<CustomerProfile | null>(null);
  const [isGuest, setIsGuest] = useState(() => {
    return localStorage.getItem("bearphone_guest") === "true";
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        try {
          const p = await getCustomerProfile(firebaseUser.uid);
          setProfile(p);
        } catch {
          setProfile(null);
        }
        setIsGuest(false);
        localStorage.removeItem("bearphone_guest");
      } else {
        setProfile(null);
      }
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const login = useCallback(async (phone: string, password: string) => {
    await loginCustomer(phone, password);
  }, []);

  const register = useCallback(async (fullName: string, phone: string, password: string) => {
    await registerCustomer(fullName, phone, password);
  }, []);

  const logout = useCallback(async () => {
    await logoutCustomer();
    setProfile(null);
    setUser(null);
    setIsGuest(false);
    localStorage.removeItem("bearphone_guest");
  }, []);

  const deleteAccount = useCallback(async () => {
    await deleteCustomerAccount();
    setProfile(null);
    setUser(null);
    setIsGuest(false);
    localStorage.removeItem("bearphone_guest");
  }, []);

  const browseAsGuest = useCallback(() => {
    setIsGuest(true);
    localStorage.setItem("bearphone_guest", "true");
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isGuest,
        isLoading,
        login,
        register,
        logout,
        deleteAccount,
        browseAsGuest,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
