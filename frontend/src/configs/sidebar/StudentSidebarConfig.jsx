import {USER_ROLES} from "@constants/userRoles.js";
import {buildSidebarSection} from "@utils/navigation/sidebarHelper.js";

export const STUDENT_SIDEBAR_SECTIONS = [
    buildSidebarSection(USER_ROLES.STUDENT, "Học tập", ["DASHBOARD", "PROBLEMS", "CONTESTS", "SUBMISSIONS"])
];
