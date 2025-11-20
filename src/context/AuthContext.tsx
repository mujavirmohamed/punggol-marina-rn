"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";

interface User {
    id: string;
    name: string;
    email: string;
    role: "resident" | "admin";
    avatar?: string;
}

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (provider: "singpass" | "onepa") => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        // Check for stored user on mount
        const storedUser = localStorage.getItem("pmrn_user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = (provider: "singpass" | "onepa") => {
        setIsLoading(true);
        // Simulate API call delay
        setTimeout(() => {
            const mockUser: User = {
                id: "u123",
                name: "Tan Ah Gao",
                email: "tan.ah.gao@example.com",
                role: "resident",
                avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=TanAhGao",
            };
            setUser(mockUser);
            localStorage.setItem("pmrn_user", JSON.stringify(mockUser));
            setIsLoading(false);
            router.push("/dashboard"); // Redirect to dashboard after login
        }, 1500);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("pmrn_user");
        router.push("/");
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
