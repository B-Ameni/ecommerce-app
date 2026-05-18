import React, { createContext, useState, useEffect } from 'react';

export const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
    const [admin, setAdmin] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const savedAdmin = localStorage.getItem('admin');
        if (savedAdmin) {
            setAdmin(JSON.parse(savedAdmin));
        }
        setLoading(false);
    }, []);

    const loginAdmin = (email, password) => {
        // Vérification des identifiants admin
        const ADMIN_EMAIL = 'admin@gmail.com';
        const ADMIN_PASSWORD = 'admin';

        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
            const adminData = {
                email: email,
                role: 'admin',
                loginTime: new Date().toISOString()
            };
            localStorage.setItem('admin', JSON.stringify(adminData));
            setAdmin(adminData);
            return true;
        }
        return false;
    };

    const logoutAdmin = () => {
        localStorage.removeItem('admin');
        setAdmin(null);
    };

    const isAdminLoggedIn = () => {
        return admin !== null;
    };

    return (
        <AdminContext.Provider value={{ admin, loginAdmin, logoutAdmin, isAdminLoggedIn, loading }}>
            {children}
        </AdminContext.Provider>
    );
};
