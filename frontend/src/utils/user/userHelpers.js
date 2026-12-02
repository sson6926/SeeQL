import {ROLE_CONFIG_MAP} from "@constants/userRoles.js";

export const getRoleTagProps = (role = "") => {
    if (!role) {
        return {
            label: "Chưa phân vai trò",
            color: "default"
        };
    }

    const upperRole = String(role).toUpperCase();
    const config = ROLE_CONFIG_MAP[upperRole];

    if (config) {
        return {
            label: config.label,
            color: config.color
        };
    }

    return {
        label: role,
        color: "default"
    };
};

