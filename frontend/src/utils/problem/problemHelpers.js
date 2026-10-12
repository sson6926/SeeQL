import {PROBLEM_STATUS} from "@constants/problemConstants.js";
import {PROBLEM_TOPICS} from "@pages/sample/data/problem/mockProblemEditorConfig.js";

const DIFFICULTY_MAP = {
    EASY: {label: "Dễ", color: "success"},
    MEDIUM: {label: "Trung bình", color: "warning"},
    HARD: {label: "Khó", color: "error"}
};

const STATUS_MAP = {
    [PROBLEM_STATUS.PUBLISHED]: {label: "ĐÃ XUẤT BẢN", textLabel: "Đã xuất bản", color: "success"},
    [PROBLEM_STATUS.DRAFT]: {label: "BẢN NHÁP", textLabel: "Bản nháp", color: "default"},
    [PROBLEM_STATUS.ARCHIVED]: {label: "ĐÃ LƯU TRỮ", textLabel: "Đã lưu trữ", color: "error"}
};

export const getDifficultyLabel = (diff) => {
    return DIFFICULTY_MAP[diff]?.label || diff || "Chưa chọn";
};

export const getDifficultyTagProps = (diff) => {
    const item = DIFFICULTY_MAP[diff];
    return item ? {color: item.color, label: item.label} : {color: "default", label: diff || "Chưa chọn"};
};

export const getStatusTagProps = (status) => {
    return STATUS_MAP[status] || STATUS_MAP.DRAFT;
};

export const getTopicLabel = (topic) => {
    const found = PROBLEM_TOPICS.find((t) => t.value === topic);
    return found?.label || topic || "Mặc định";
};

export const getProblemRoutePrefix = (pathname = "") => {
    if (pathname.startsWith("/student")) return "/student";
    if (pathname.startsWith("/teacher")) return "/teacher";
    return "/admin";
};

export const getProblemDetailUrl = (slugOrProblem, pathname = "") => {
    const prefix = getProblemRoutePrefix(pathname);
    const identifier = typeof slugOrProblem === "object" && slugOrProblem !== null
        ? (slugOrProblem.slug || slugOrProblem.id)
        : slugOrProblem;
    return `${prefix}/problems/${identifier}`;
};

export const getProblemEditUrl = (id, pathname = "") => {
    const prefix = getProblemRoutePrefix(pathname);
    return `${prefix}/problems/${id}/edit`;
};

export const getProblemCreateUrl = (pathname = "") => {
    const prefix = getProblemRoutePrefix(pathname);
    return `${prefix}/problems/create`;
};
