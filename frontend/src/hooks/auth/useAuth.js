import {useAuthStore} from "@stores/useAuthStore.js";

export const useAuth = () => {
    const token = useAuthStore((state) => state.token);
    const user = useAuthStore((state) => state.user);
    const isInitialized = useAuthStore((state) => state.isInitialized);

    const setAuth = useAuthStore((state) => state.setAuth);
    const updateAccessToken = useAuthStore((state) => state.updateAccessToken);
    const updateAuthUser = useAuthStore((state) => state.updateAuthUser);
    const clearAuth = useAuthStore((state) => state.clearAuth);
    const switchRole = useAuthStore((state) => state.switchRole);

    const activeRole = user?.activeRole ? String(user.activeRole).toLowerCase() : null;
    const roles = Array.isArray(user?.roles) ? user.roles : [];
    const isAuthenticated = Boolean(user && activeRole);

    const normalizedRoles = roles.map((r) => String(r).toLowerCase().replace(/^role_/, ""));

    const hasRole = (targetRole) => {
        if (!targetRole) return false;
        const normalizedTarget = String(targetRole).toLowerCase().replace(/^role_/, "");
        if (activeRole) {
            return activeRole.replace(/^role_/, "") === normalizedTarget;
        }
        return normalizedRoles.includes(normalizedTarget);
    };

    const hasAnyRole = (allowedRoles = []) => {
        if (!Array.isArray(allowedRoles) || allowedRoles.length === 0) return false;
        const normalizedTargets = allowedRoles.map((r) => String(r).toLowerCase().replace(/^role_/, ""));
        if (activeRole) {
            return normalizedTargets.includes(activeRole.replace(/^role_/, ""));
        }
        return normalizedRoles.some((r) => normalizedTargets.includes(r));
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
        updateAccessToken,
        updateAuthUser,
        clearAuth,
        switchRole
    };
};
