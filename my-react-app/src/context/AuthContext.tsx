// Trường-code
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import api from "../services/api";
import type { AuthResponse, RegisterForm, User } from "../types/user";


interface AuthContextValue {
  user: User | null;
  setUser: (user: User | null) => void;
  loading: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (form: RegisterForm) => Promise<User>;
  logout: () => void;
  
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect() => {
    if (!localStorage.getItem("token")) {
      setLoading(false);
      return;
    }
    api
      .get<{ user: User }>("/auth/me")
      
      .catch(() => localStorage.removeItem("token"))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    const onLogout = () => {
      setUser(null);
    };
    window.addEventListener("auth:logout", onLogout);
    return () => window.removeEventListener("auth:logout", onLogout);
  }, []);

  const saveSession = (data: AuthResponse): User => {
    localStorage.setItem("token", data.token);
    setUser(data.user);
    return data.user;
  };

  const login = async (email: string, password: string) => {
    const { data } = await api.post<AuthResponse>("/auth/login", {
      email,
      password,
    });
    const u = saveSession(data);
    
    return u;
  };

  const register = async (form: RegisterForm) => {
    const { data } = await api.post<AuthResponse>("/auth/register", form);
    const u = saveSession(data);
    
    return u;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    
  };

  const value: AuthContextValue = {
    user,
    setUser,
    loading,
    isAuthenticated: !!user,
    isAdmin: user?.role === "admin",
    login,
    register,
    logout,
   
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth phải dùng bên trong <AuthProvider>");
  return ctx;
}
