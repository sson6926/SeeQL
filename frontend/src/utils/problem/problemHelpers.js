import {PROBLEM_STATUS, getVisibilityTagProps} from "@constants/problemConstants.js";
export {getVisibilityTagProps};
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

export const getProblemTopicDisplay = (problem) => {
    if (!problem) return null;
    if (Array.isArray(problem.topics) && problem.topics.length > 0) {
        const names = problem.topics.map((t) => (typeof t === "object" ? t.name : t)).filter(Boolean);
        if (names.length > 0) return names.join(", ");
    }
    if (typeof problem.topic === "object" && problem.topic?.name) {
        return problem.topic.name;
    }
    if (typeof problem.topic === "string" && problem.topic.trim()) {
        return getTopicLabel(problem.topic);
    }
    if (problem.topicName) return problem.topicName;
    if (problem.category) return problem.category;
    return null;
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

export const getProblemEditUrl = (slugOrProblem, pathname = "") => {
    const prefix = getProblemRoutePrefix(pathname);
    const identifier = typeof slugOrProblem === "object" && slugOrProblem !== null
        ? (slugOrProblem.slug || slugOrProblem.id)
        : slugOrProblem;
    return `${prefix}/problems/${identifier}/edit`;
};

export const getProblemCreateUrl = (pathname = "") => {
    const prefix = getProblemRoutePrefix(pathname);
    return `${prefix}/problems/create`;
};

export const mapProblemTestcases = (rawTestcases = []) => {
    if (!Array.isArray(rawTestcases)) return [];
    return rawTestcases.map((tc, idx) => ({
        id: String(tc.id ?? idx),
        name: tc.name || `Testcase ${idx + 1}`,
        sql: tc.sql || tc.seed || tc.input || "",
        expectedHash: tc.expectedHash ?? null,
        visible: tc.visible !== undefined ? Boolean(tc.visible) : (tc.isSample !== undefined ? Boolean(tc.isSample) : !tc.isHidden)
    }));
};

export const mapProblemToFormData = (problem = {}) => {
    if (!problem || typeof problem !== "object") return {};

    const topics = Array.isArray(problem.topics) ? problem.topics : [];
    const firstTopicId = topics[0]?.id ? String(topics[0].id) : (problem.topic ? String(problem.topic) : "");
    const topicIds = topics.length > 0 ? topics.map((t) => (typeof t === "object" ? t.id : t)) : (problem.topicIds || []);
    const tags = topics.length > 0 ? topics.map((t) => (typeof t === "object" ? t.name : t)).filter(Boolean).join(", ") : (problem.tags || "");

    const timeLimitNum = Number(problem.timeLimit);
    if (problem.timeLimit !== undefined && problem.timeLimit !== null && (isNaN(timeLimitNum) || timeLimitNum <= 0)) {
        throw new Error("Dữ liệu thời gian chạy của bài tập không hợp lệ");
    }

    const rawTestcases = Array.isArray(problem.testcases) && problem.testcases.length > 0
        ? problem.testcases
        : (Array.isArray(problem.sampleTestCases) ? problem.sampleTestCases : []);

    const rawDialects = problem.supportedDialects || problem.dialects;
    const resolvedDialects = Array.isArray(rawDialects) && rawDialects.length > 0
        ? rawDialects.map((d) => (typeof d === "string" ? d : (d.dialect || d.name))).filter(Boolean)
        : ["MYSQL"];

    const primary = resolvedDialects[0] || "MYSQL";
    const mappedTestcases = mapProblemTestcases(rawTestcases);

    const schemasByDialect = problem.schemasByDialect && Object.keys(problem.schemasByDialect).length > 0
        ? {...problem.schemasByDialect}
        : (problem.schemaSql ? {[primary]: problem.schemaSql} : {});

    const startersByDialect = problem.startersByDialect && Object.keys(problem.startersByDialect).length > 0
        ? {...problem.startersByDialect}
        : (problem.starterSql ? {[primary]: problem.starterSql} : {});

    const hasValidSolutions = problem.solutionsByDialect && Object.values(problem.solutionsByDialect).some((v) => typeof v === "string" && v.trim().length > 0);
    const solutionsByDialect = hasValidSolutions
        ? {...problem.solutionsByDialect}
        : (problem.solutionSql ? {[primary]: problem.solutionSql} : (problem.solutionsByDialect ? {...problem.solutionsByDialect} : {}));

    const testcasesByDialect = problem.testcasesByDialect && Object.keys(problem.testcasesByDialect).length > 0
        ? {...problem.testcasesByDialect}
        : (mappedTestcases.length > 0 ? {[primary]: mappedTestcases} : {});

    const dialectStatusMap = problem.dialectStatusMap && Object.keys(problem.dialectStatusMap).length > 0
        ? {...problem.dialectStatusMap}
        : resolvedDialects.reduce((acc, d) => {
            acc[d] = true;
            return acc;
        }, {});

    return {
        id: problem.id ? String(problem.id) : undefined,
        title: problem.title || "",
        slug: problem.slug || "",
        topic: firstTopicId,
        topicIds,
        difficulty: problem.difficulty || "",
        questionType: problem.questionType || "",
        problemStatus: problem.status || "",
        visibility: problem.visibility || "PUBLIC",
        timeLimit: timeLimitNum,
        tags,
        markdownContent: problem.description || problem.content || "",
        starterSql: problem.starterSql || "",
        solutionSql: problem.solutionSql || "",
        schemaSql: problem.schemaSql || "",
        schemasByDialect,
        startersByDialect,
        solutionsByDialect,
        testcases: mappedTestcases,
        testcasesByDialect,
        supportedDialects: resolvedDialects,
        dialectStatusMap
    };
};
