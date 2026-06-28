"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type Role = "admin" | "member" | "guest";

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
}

export interface Session {
  token: string;
  expiresAt: string;
}

export interface AuthContextType {
  user: User | null;
  session: Session | null;
  isAuthenticated: boolean;
  login: (user: User, session: Session) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>({
    id: "user-1",
    email: "admin@next-forge.com",
    name: "Enterprise Admin",
    role: "admin",
  });

  const [session, setSession] = useState<Session | null>({
    token: "mock-jwt-token",
    expiresAt: new Date(Date.now() + 86400000).toISOString(),
  });

  const login = (newUser: User, newSession: Session) => {
    setUser(newUser);
    setSession(newSession);
  };

  const logout = () => {
    setUser(null);
    setSession(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        isAuthenticated: !!user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
