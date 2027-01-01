import {USER_ROLES} from "@constants/userRoles.js";
import {buildSidebarSection} from "@utils/navigation/sidebarHelper.js";

export const ADMIN_SIDEBAR_SECTIONS = [
    buildSidebarSection(USER_ROLES.ADMIN, "Chính", ["DASHBOARD"]),
    buildSidebarSection(USER_ROLES.ADMIN, "Người dùng", ["USERS"]),
    buildSidebarSection(USER_ROLES.ADMIN, "Bài tập", ["PROBLEMS", "TOPICS"]),
    buildSidebarSection(USER_ROLES.ADMIN, "Playground", ["PLAYGROUND", "PLAYGROUND_USAGE"]),
    buildSidebarSection(USER_ROLES.ADMIN, "Lịch sử", ["SUBMISSIONS"]),
    buildSidebarSection(USER_ROLES.ADMIN, "Kỳ thi", ["CONTESTS"]),
    buildSidebarSection(USER_ROLES.ADMIN, "Hệ thống", ["PLAYGROUND_ADMIN", "AI_MODELS", "AI_RECOMMENDATION"])
];