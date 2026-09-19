import {create} from "zustand";
import {extractUserFromToken} from "@utils/auth/jwtHelper.js";
import {getMe, refreshToken} from "@services/authService.js";
import {USER_ROLES} from "@constants/userRoles.js";

const normalizeRoles = (roles = []) => {
    return roles.map((r) => {
        const normalized = String(r).toLowerCase().replace(/^role_/, "");
        return normalized === "user" ? USER_ROLES.STUDENT : normalized;
    });
};

export const useAuthStore = create((set, get) => ({
    token: null,
    user: null,
    isInitialized: false,

    setAuth: (token, customUser = null) => {
        if (!token) {
            set({token: null, user: null, isInitialized: true});
            return null;
        }

        const extracted = extractUserFromToken(token);
        const user = customUser ? {...extracted, ...customUser} : extracted;

        if (!user) {
            set({token: null, user: null, isInitialized: true});
            return null;
        }

        set({token, user, isInitialized: true});

        // Asynchronously fetch full profile
        get().fetchProfile();

        return user;
    },

    fetchProfile: async () => {
        try {
            const response = await getMe();
            const profileData = response?.data;

            if (profileData) {
                set((state) => {
                    if (!state.user) return state;

                    const roles = profileData.roles
                        ? normalizeRoles(profileData.roles)
                        : state.user.roles;

                    return {
                        user: {
                            ...state.user,
                            id: profileData.id ?? state.user.id,
                            name: profileData.name ?? state.user.name,
                            email: profileData.email ?? state.user.email,
                            roles,
                            activeRole: state.user.activeRole || roles[0] || USER_ROLES.STUDENT,
                        }
                    };
                });
            }
        } catch (_error) {
            // Keep existing extracted info if profile fetch fails
        }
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
                    get().fetchProfile();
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
