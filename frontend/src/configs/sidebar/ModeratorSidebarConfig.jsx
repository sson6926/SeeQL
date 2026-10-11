import {USER_ROLES} from "@constants/userRoles.js";
import {buildSidebarSection} from "@utils/navigation/sidebarHelper.js";

export const MODERATOR_SIDEBAR_SECTIONS = [
    buildSidebarSection(USER_ROLES.MODERATOR, "Chính", ["DASHBOARD"]),
    buildSidebarSection(USER_ROLES.MODERATOR, "Kỳ thi", ["CONTESTS", "SUBMISSIONS"])
];
