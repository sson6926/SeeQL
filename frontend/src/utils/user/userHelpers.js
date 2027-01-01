import {generatePath} from "react-router-dom";
import {ADMIN_PATHS} from "@constants/routePaths.js";
import {ROLE_CONFIG_MAP, USER_ROLES} from "@constants/userRoles.js";

export const getAdminStudentPath = (user) => user.roles?.some((role) => role.toLowerCase() === USER_ROLES.STUDENT)
    ? generatePath(ADMIN_PATHS.USERS_DETAIL, {id: String(user.id)})
    : null;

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

