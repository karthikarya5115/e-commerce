import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAdmin: false,
            login: (userData, token) => {
                const isAdmin = userData.roles?.includes('ROLE_ADMIN');
                set({ user: userData, token, isAdmin });
            },
            logout: () => set({ user: null, token: null, isAdmin: false }),
        }),
        {
            name: 'auth-storage',
        }
    )
);

export default useAuthStore;
