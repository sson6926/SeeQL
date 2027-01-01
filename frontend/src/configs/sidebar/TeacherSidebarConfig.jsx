import {USER_ROLES} from "@constants/userRoles.js";
import {buildSidebarSection} from "@utils/navigation/sidebarHelper.js";

export const TEACHER_SIDEBAR_SECTIONS = [
    buildSidebarSection(USER_ROLES.TEACHER, "Chính", ["DASHBOARD"]),
    buildSidebarSection(USER_ROLES.TEACHER, "Bài tập", ["PROBLEMS", "TOPICS"]),
    buildSidebarSection(USER_ROLES.TEACHER, "Playground", ["PLAYGROUND", "PLAYGROUND_USAGE"]),
    buildSidebarSection(USER_ROLES.TEACHER, "Lịch sử", ["SUBMISSIONS"]),
    buildSidebarSection(USER_ROLES.TEACHER, "Kỳ thi", ["CONTESTS"])
];
