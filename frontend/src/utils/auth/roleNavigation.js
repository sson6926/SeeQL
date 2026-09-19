import {ADMIN_PATHS, ROOT_PATH, STUDENT_PATHS, TEACHER_PATHS} from "@constants/routePaths.js";
import {USER_ROLES} from "@constants/userRoles.js";

export const getRedirectPathByRole = (role) => {
    const normalizedRole = String(role || "").toLowerCase().replace(/^role_/, "");
    if (normalizedRole === USER_ROLES.ADMIN) {
        return ADMIN_PATHS.DASHBOARD;
    }
    if (normalizedRole === USER_ROLES.TEACHER) {
        return TEACHER_PATHS.DASHBOARD;
    }
    if (normalizedRole === USER_ROLES.STUDENT || normalizedRole === "user") {
        return STUDENT_PATHS.DASHBOARD;
    }
    return ROOT_PATH;
};
