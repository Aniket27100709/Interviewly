import { createContext, useEffect, useState } from 'react';
import { getMe } from './services/auth.api';
export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        const restoreUser = async () => {
            try {
                const data = await getMe();
                if (!cancelled) {
                    setUser(data.user);
                }
            } catch (error) {
                if (error.response?.status !== 401) {
                    console.error('Unable to restore the current user:', error);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        restoreUser();
        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <AuthContext.Provider value={{ user, setUser, loading, setLoading }}>
            {children}
        </AuthContext.Provider>
    );
};
