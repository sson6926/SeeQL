import {PROFILE_PATH, ROOT_PATH} from "@constants/routePaths.js";
import {ROLE_LIST} from "@constants/userRoles.js";
import {NAVIGATION_FEATURES} from "@configs/navigation/navigationFeatures.jsx";

export const STATIC_BREADCRUMB_MAP = {
    [ROOT_PATH]: "Tổng quan",
    [PROFILE_PATH]: "Thông tin cá nhân"
};

ROLE_LIST.forEach((role) => {
    Object.values(NAVIGATION_FEATURES).forEach((feature) => {
        const path = `/${role}${feature.subPath}`;
        STATIC_BREADCRUMB_MAP[path] = feature.label;
    });
});

export const RESOURCE_BREADCRUMB_LABELS = {
    problems: "Chi tiết bài tập",
    users: "Chi tiết người dùng",
    contests: "Chi tiết kỳ thi",
    submissions: "Chi tiết bài nộp",
    topics: "Chi tiết chủ đề",
    roles: "Chi tiết vai trò",
    notifications: "Chi tiết thông báo"
};

export const ACTION_BREADCRUMB_LABELS = {
    edit: "Chỉnh sửa",
    create: "Thêm mới",
    archive: "Mục lưu trữ",
    settings: "Cài đặt",
    manage: "Cấu hình đề thi"
};
