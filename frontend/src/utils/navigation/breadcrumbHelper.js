import {ROOT_PATH} from "@constants/routePaths.js";
import {ACTION_BREADCRUMB_LABELS, RESOURCE_BREADCRUMB_LABELS, STATIC_BREADCRUMB_MAP} from "@constants/breadcrumbMap.js";

const ROLE_SEGMENTS = new Set(["admin", "teacher", "student", "user"]);

const SEGMENT_TRANSLATIONS = {
    student: "Học viên",
    user: "Học viên",
    admin: "Quản trị viên",
    teacher: "Giảng viên",
    dashboard: "Tổng quan",
    playground: "DB Playground",
    usage: "Mức sử dụng",
    datasets: "Dữ liệu mẫu",
    contests: "Danh sách kỳ thi",
    problems: "Danh sách bài tập",
    submissions: "Danh sách bài nộp",
    topics: "Danh sách chủ đề",
    users: "Danh sách người dùng",
    roles: "Quản lý vai trò",
    notifications: "Thông báo",
    settings: "Cài đặt hệ thống",
    profile: "Thông tin cá nhân",
    archive: "Mục lưu trữ",
    create: "Thêm mới",
    edit: "Chỉnh sửa",
    manage: "Cấu hình đề thi",
    logs: "Nhật ký giám sát",
    arena: "Phòng thi",
    auth: "Xác thực",
    "sign-in": "Đăng nhập",
    "sign-up": "Đăng ký",
    forgot: "Quên mật khẩu"
};

const resolveBreadcrumbLabel = (accumulatedPath, segment, prevSegment, fullSegments = [], idx = 0) => {
    if (STATIC_BREADCRUMB_MAP[accumulatedPath]) {
        return STATIC_BREADCRUMB_MAP[accumulatedPath];
    }

    if (ACTION_BREADCRUMB_LABELS[segment]) {
        return ACTION_BREADCRUMB_LABELS[segment];
    }

    if (segment === "problems" && idx >= 2 && fullSegments[idx - 2] === "contests") {
        return "Danh sách bài thi";
    }

    if (idx >= 3 && fullSegments[idx - 1] === "problems" && fullSegments[idx - 3] === "contests") {
        return decodeURIComponent(segment);
    }

    if (RESOURCE_BREADCRUMB_LABELS[prevSegment]) {
        return RESOURCE_BREADCRUMB_LABELS[prevSegment];
    }

    if (SEGMENT_TRANSLATIONS[segment.toLowerCase()]) {
        return SEGMENT_TRANSLATIONS[segment.toLowerCase()];
    }

    return segment.charAt(0).toUpperCase() + segment.slice(1);
};

export const getBreadcrumbsByPath = (pathname) => {
    if (!pathname || pathname === ROOT_PATH) {
        return [{text: "Tổng quan", path: ROOT_PATH}];
    }

    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 0) {
        return [{text: "Tổng quan", path: ROOT_PATH}];
    }

    const hasRolePrefix = ROLE_SEGMENTS.has(segments[0]);
    if (hasRolePrefix && segments.length === 1) {
        return [{text: "Tổng quan", path: pathname}];
    }

    const crumbs = [];
    let accumulatedPath = "";

    segments.forEach((segment, idx) => {
        accumulatedPath += `/${segment}`;

        if (hasRolePrefix && idx === 0) {
            return;
        }

        if (segment === "problems" && segments[idx + 1] === "manage") {
            return;
        }

        if (segments[idx + 2] === "logs" && segment === "participants") {
            return;
        }

        if (segments[idx + 1] === "logs" && segments[idx - 1] === "participants") {
            return;
        }

        if (segment === "datasets" && segments[idx - 1] === "playground") {
            crumbs.push({
                text: "Dữ liệu mẫu",
                path: "/admin/playground?tab=datasets"
            });
            return;
        }

        const prevSegment = idx > 0 ? segments[idx - 1] : "";
        const label = resolveBreadcrumbLabel(accumulatedPath, segment, prevSegment, segments, idx);

        crumbs.push({
            text: label,
            path: accumulatedPath
        });
    });

    return crumbs.length > 0 ? crumbs : [{text: "Tổng quan", path: pathname}];
};
