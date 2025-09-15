
"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AuthContextType {
    isLoggedIn: boolean;
    isAdmin: boolean;
    isLoading: boolean;
    login: () => void;
    logout: () => void;
    loginAdmin: () => void;
    logoutAdmin: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

     useEffect(() => {
        try {
            const storedAuth = localStorage.getItem('isLoggedIn');
            if (storedAuth === 'true') {
                setIsLoggedIn(true);
            }
            const storedAdminAuth = localStorage.getItem('isAdmin');
             if (storedAdminAuth === 'true') {
                setIsAdmin(true);
            }
        } catch (error) {
            console.error("Failed to access localStorage", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const login = () => {
        localStorage.setItem('isLoggedIn', 'true');
        setIsLoggedIn(true);
    };

    const logout = () => {
        localStorage.removeItem('isLoggedIn');
        setIsLoggedIn(false);
    };

    const loginAdmin = () => {
        localStorage.setItem('isAdmin', 'true');
        setIsAdmin(true);
    };

    const logoutAdmin = () => {
        localStorage.removeItem('isAdmin');
        setIsAdmin(false);
    };

    return (
        <AuthContext.Provider value={{ isLoggedIn, isAdmin, isLoading, login, logout, loginAdmin, logoutAdmin }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
