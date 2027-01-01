import {create} from "zustand";
import {decodeJwt, extractUserFromToken} from "@utils/auth/jwtHelper.js";
import {refreshToken} from "@services/authService.js";
import {getMe} from "@services/userService.js";
import {USER_ROLES} from "@constants/userRoles.js";
import {useUserPreferencesStore} from "@stores/useUserPreferencesStore.js";

let refreshTimer = null;
let refreshPromise = null;

const clearRefreshTimer = () => {
    if (refreshTimer) {
        clearTimeout(refreshTimer);
        refreshTimer = null;
    }
};

const normalizeRoles = (roles = []) => {
    return roles.map((r) => String(r).toLowerCase().replace(/^role_/, ""));
};

export const useAuthStore = create((set, get) => ({
    token: null,
    user: null,
    isInitialized: false,

    scheduleTokenRefresh: (token) => {
        clearRefreshTimer();
        if (!token) return;

        const decoded = decodeJwt(token);
        if (!decoded?.exp) return;

        const expiresInMs = decoded.exp * 1000 - Date.now();
        const refreshBufferMs = 60 * 1000;
        const delay = Math.max(expiresInMs - refreshBufferMs, 5000);

        refreshTimer = setTimeout(() => {
            get().refreshAuth();
        }, delay);
    },

    setAuth: (token, customUser = null) => {
        if (!token) {
            clearRefreshTimer();
            set({token: null, user: null, isInitialized: true});
            return null;
        }

        const extracted = extractUserFromToken(token);
        const user = customUser ? {...extracted, ...customUser} : extracted;

        if (!user) {
            clearRefreshTimer();
            set({token: null, user: null, isInitialized: true});
            return null;
        }

        set({token, user, isInitialized: true});
        get().scheduleTokenRefresh(token);
        useUserPreferencesStore.getState().setOwnerUserId(user.id);
        get().fetchProfile();
        useUserPreferencesStore.getState().fetchPreferences(user.id);

        return user;
    },

    updateAccessToken: (newToken) => {
        if (!newToken) return;
        set({token: newToken});
        get().scheduleTokenRefresh(newToken);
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
                            avatarUrl: profileData.avatarUrl ?? null,
                            roles,
                            activeRole: state.user.activeRole || roles[0] || USER_ROLES.USER,
                        }
                    };
                });
            }
        } catch {
            // Keep existing extracted info if profile fetch fails
        }
    },

    updateAuthUser: (partial) => {
        if (!partial || typeof partial !== "object") return;
        set((state) => {
            if (!state.user) return state;
            const nextRoles = partial.roles ? normalizeRoles(partial.roles) : state.user.roles;
            return {
                user: {
                    ...state.user,
                    ...partial,
                    roles: nextRoles
                }
            };
        });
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
        clearRefreshTimer();
        useUserPreferencesStore.getState().resetLocalPreferences();
        set({token: null, user: null, isInitialized: true});
    },

    refreshAuth: async () => {
        if (refreshPromise) {
            return refreshPromise;
        }

        refreshPromise = (async () => {
            try {
                const response = await refreshToken();
                const authData = response?.data;
                const newToken = authData?.accessToken || authData?.token || (typeof authData === "string" ? authData : null);

                if (newToken) {
                    const extracted = extractUserFromToken(newToken);
                    if (extracted) {
                        set((state) => ({
                            token: newToken,
                            user: state.user ? {...state.user, ...extracted} : extracted,
                            isInitialized: true
                        }));
                        get().scheduleTokenRefresh(newToken);
                        return newToken;
                    }
                }

                get().clearAuth();
                return null;
            } catch {
                get().clearAuth();
                return null;
            } finally {
                refreshPromise = null;
            }
        })();

        return refreshPromise;
    },

    checkAuth: async () => {
        const token = await get().refreshAuth();
        if (token) {
            const userId = get().user?.id;
            if (userId) {
                useUserPreferencesStore.getState().setOwnerUserId(userId);
            }
            get().fetchProfile();
            useUserPreferencesStore.getState().fetchPreferences(userId);
        }
        return token;
    }
}));

useAuthStore.getState().checkAuth();
