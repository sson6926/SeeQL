import {buildSidebarSection} from "@utils/navigation/sidebarHelper.js";
import {USER_ROLES} from "@constants/userRoles.js";

export const STUDENT_SIDEBAR_SECTIONS = [
    buildSidebarSection(USER_ROLES.USER, "Chính", ["DASHBOARD"]),
    buildSidebarSection(USER_ROLES.USER, "Bài tập", ["PROBLEMS", "TOPICS"]),
    buildSidebarSection(USER_ROLES.USER, "Playground", ["PLAYGROUND", "PLAYGROUND_USAGE"]),
    buildSidebarSection(USER_ROLES.USER, "Lịch sử", ["SUBMISSIONS"]),
    buildSidebarSection(USER_ROLES.USER, "Kỳ thi", ["CONTESTS"])
];