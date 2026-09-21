import {ROLE_HIERARCHY} from "@constants/userRoles.js";

export const decodeJwt = (token) => {
    if (!token || typeof token !== "string") {
        return null;
    }

    try {
        const parts = token.split(".");
        if (parts.length !== 3) {
            return null;
        }

        // Extract payload from token
        const base64Url = parts[1];
        const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");

        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split("")
                .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
                .join("")
        );


        return JSON.parse(jsonPayload);
    } catch {
        return null;
    }
};

export const isTokenExpired = (token) => {
    const decoded = decodeJwt(token);
    if (!decoded || !decoded.exp) {
        return true;
    }

    const currentTime = Date.now() / 1000;
    return decoded.exp < currentTime;
};

const normalizeRole = (role) => {
    const r = String(role).toLowerCase().replace(/^role_/, "");
    return r === "user" ? "student" : r;
};

export const getHighestPriorityRole = (roles = []) => {
    if (!Array.isArray(roles) || roles.length === 0) {
        return null;
    }

    const normalized = roles.map(normalizeRole);

    for (const role of ROLE_HIERARCHY) {
        if (normalized.includes(role)) {
            return role;
        }
    }

    return null;
};

export const extractUserFromToken = (token) => {
    const decoded = decodeJwt(token);
    if (!decoded) {
        return null;
    }

    const rawRoles = Array.isArray(decoded.roles) ? decoded.roles : [];
    const normalizedRoles = rawRoles.map(normalizeRole);
    const primaryRole = getHighestPriorityRole(normalizedRoles);

    if (!primaryRole) {
        return null;
    }

    return {
        id: decoded.userId,
        email: decoded.sub,
        activeRole: primaryRole,
        roles: normalizedRoles
    };
};
