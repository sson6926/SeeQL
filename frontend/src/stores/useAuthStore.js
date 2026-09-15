import {create} from "zustand";
import {extractUserFromToken} from "@utils/auth/jwtHelper.js";
import {refreshToken} from "@services/authService.js";

export const useAuthStore = create((set) => ({
    token: null,
    user: null,
    isInitialized: false,

    setAuth: (token, customUser = null) => {
        if (!token) {
            set({token: null, user: null, isInitialized: true});
            return null;
        }

        const extracted = extractUserFromToken(token);
        const user = customUser || extracted;

        if (!user) {
            set({token: null, user: null, isInitialized: true});
            return null;
        }

        set({token, user, isInitialized: true});
        return user;
    },

    switchRole: (newRole) => {
        if (!newRole) return false;
        const normalized = String(newRole).toLowerCase().replace(/^role_/, "");

        let success = false;
        set((state) => {
            if (!state.user || !Array.isArray(state.user.roles) || !state.user.roles.includes(normalized)) {
                return state;
            }
            success = true;
            return {
                user: {
                    ...state.user,
                    activeRole: normalized
                }
            };
        });
        return success;
    },

    clearAuth: () => {
        set({token: null, user: null, isInitialized: true});
    },

    checkAuth: async () => {
        try {
            const response = await refreshToken();
            const authData = response?.data;

            if (authData?.accessToken) {
                const extracted = extractUserFromToken(authData.accessToken);
                if (extracted) {
                    set({token: authData.accessToken, user: extracted, isInitialized: true});
                    return extracted;
                }
            }

            set({token: null, user: null, isInitialized: true});
            return null;
        } catch (_error) {
            set({token: null, user: null, isInitialized: true});
            return null;
        }
    }
}));

useAuthStore.getState().checkAuth();
