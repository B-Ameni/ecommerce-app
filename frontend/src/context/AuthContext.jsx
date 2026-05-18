import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            // Vérification si c'est le compte admin
            const ADMIN_EMAIL = 'admin@gmail.com';
            const ADMIN_PASSWORD = 'admin';

            if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
                const adminData = {
                    email: email,
                    name: 'Administrateur',
                    role: 'admin',
                    token: 'admin-token-' + Date.now()
                };
                localStorage.setItem('user', JSON.stringify(adminData));
                setUser(adminData);
                return adminData;
            }

            // Login utilisateur normal via API
            const response = await api.post('/auth/login', { email, password });
            if (response.data.token) {
                const userData = {
                    ...response.data,
                    role: 'user'
                };
                localStorage.setItem('user', JSON.stringify(userData));
                setUser(userData);
            }
            return response.data;
        } catch (error) {
            throw error;
        }
    };

    const register = async (name, email, password) => {
        try {
            const response = await api.post('/auth/register', { name, email, password });
            return response.data;
        } catch (error) {
            throw error;
        }
    };

    const logout = () => {
        localStorage.removeItem('user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
