import {useAuthStore} from "@stores/useAuthStore.js";

export const useAuth = () => {
    const token = useAuthStore((state) => state.token);
    const user = useAuthStore((state) => state.user);
    const isInitialized = useAuthStore((state) => state.isInitialized);

    const setAuth = useAuthStore((state) => state.setAuth);
    const clearAuth = useAuthStore((state) => state.clearAuth);
    const switchRole = useAuthStore((state) => state.switchRole);

    const activeRole = user?.activeRole ? String(user.activeRole).toLowerCase() : null;
    const roles = Array.isArray(user?.roles) ? user.roles : [];
    const isAuthenticated = Boolean(user && activeRole);

    const hasRole = (targetRole) => {
        if (!targetRole || !activeRole) return false;
        return activeRole === String(targetRole).toLowerCase();
    };

    const hasAnyRole = (allowedRoles = []) => {
        if (!Array.isArray(allowedRoles) || allowedRoles.length === 0 || !activeRole) return false;
        const normalized = allowedRoles.map((r) => String(r).toLowerCase());
        return normalized.includes(activeRole);
    };

    return {
        user,
        activeRole,
        roles,
        token,
        isAuthenticated,
        isInitialized,
        hasRole,
        hasAnyRole,
        setAuth,
        clearAuth,
        switchRole
    };
};
