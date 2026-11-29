import {z} from "zod";
import {PROBLEM_STATUS} from "@constants/problemConstants.js";

export const problemEditorSchema = z.object({
    title: z.string()
        .trim()
        .min(1, "Vui lòng nhập tiêu đề bài tập"),
    slug: z.string()
        .trim()
        .min(1, "Vui lòng nhập định danh slug"),
    topic: z.string().optional().default(""),
    topicIds: z.array(z.union([z.number(), z.string()])).optional().default([]),
    difficulty: z.string()
        .min(1, "Vui lòng chọn độ khó"),
    questionType: z.string().default("QUERY"),
    timeLimit: z.number({invalid_type_error: "Giới hạn thời gian phải là số"})
        .min(100, "Thời gian tối thiểu là 100 ms")
        .max(10000, "Thời gian tối đa là 10,000 ms"),
    memoryLimit: z.number({invalid_type_error: "Giới hạn bộ nhớ phải là số"})
        .min(16, "Bộ nhớ tối thiểu là 16 MB")
        .max(1024, "Bộ nhớ tối đa là 1024 MB"),
    tags: z.string().optional().default(""),
    markdownContent: z.string()
        .trim()
        .min(1, "Vui lòng nhập mô tả đề bài"),
    starterSql: z.string().optional().default(""),
    solutionSql: z.string().optional().default(""),
    schemaSql: z.string().optional().default(""),
    schemasByDialect: z.record(z.string()).optional().default({}),
    startersByDialect: z.record(z.string()).optional().default({}),
    solutionsByDialect: z.record(z.string()).optional().default({}),
    testcases: z.array(
        z.object({
            id: z.string(),
            name: z.string().trim().min(1, "Vui lòng nhập tên testcase"),
            visible: z.boolean().default(true),
            sql: z.string().default("")
        })
    ).optional().default([]),
    testcasesByDialect: z.record(z.array(z.any())).optional().default({}),
    supportedDialects: z.array(z.string()).min(1, "Vui lòng chọn ít nhất một phương ngữ").default(["MYSQL"]),
    visibility: z.string().default("PUBLIC"),
    problemStatus: z.string().default(PROBLEM_STATUS.DRAFT)
});

export const problemPublishSchema = problemEditorSchema.superRefine((data, ctx) => {
    if (data.problemStatus !== PROBLEM_STATUS.PUBLISHED) return;

    const dialects = Array.isArray(data.supportedDialects) && data.supportedDialects.length > 0
        ? data.supportedDialects
        : ["MYSQL"];
    const primaryDialect = dialects[0];

    dialects.forEach((dialect) => {
        const rawSchema = data.schemasByDialect?.[dialect] !== undefined
            ? data.schemasByDialect[dialect]
            : (dialect === primaryDialect ? data.schemaSql : "");
        if (!rawSchema || !rawSchema.trim()) {
            ctx.addIssue({
                code: "custom",
                path: ["schemaSql"],
                message: `Vui lòng nhập cấu trúc bảng (Schema) cho phương ngữ ${dialect}`
            });
        }

        const rawSolution = data.solutionsByDialect?.[dialect] !== undefined
            ? data.solutionsByDialect[dialect]
            : (dialect === primaryDialect ? data.solutionSql : "");
        if (!rawSolution || !rawSolution.trim()) {
            ctx.addIssue({
                code: "custom",
                path: ["solutionSql"],
                message: `Vui lòng nhập truy vấn lời giải chuẩn cho phương ngữ ${dialect}`
            });
        }

        const rawCases = Array.isArray(data.testcasesByDialect?.[dialect])
            ? data.testcasesByDialect[dialect]
            : (dialect === primaryDialect ? data.testcases : []);
        const validCases = (rawCases || []).filter((tc) => typeof tc?.sql === "string" && tc.sql.trim().length > 0);

        if (validCases.length < 1) {
            ctx.addIssue({
                code: "custom",
                path: ["testcases"],
                message: `Vui lòng thêm ít nhất 1 bộ kiểm thử có SQL cho phương ngữ ${dialect}`
            });
        } else if (validCases.length > 100) {
            ctx.addIssue({
                code: "custom",
                path: ["testcases"],
                message: `Phương ngữ ${dialect} chỉ được tối đa 100 bộ kiểm thử`
            });
        }
    });
});

export const INITIAL_PROBLEM_FORM_DATA = {
    title: "",
    slug: "",
    topic: "",
    topicIds: [],
    difficulty: "",
    questionType: "QUERY",
    timeLimit: 1000,
    memoryLimit: 256,
    tags: "",
    markdownContent: "",
    starterSql: "",
    solutionSql: "",
    schemaSql: "",
    schemasByDialect: {},
    startersByDialect: {},
    solutionsByDialect: {},
    testcases: [],
    testcasesByDialect: {},
    supportedDialects: ["MYSQL"],
    visibility: "PUBLIC",
    problemStatus: PROBLEM_STATUS.DRAFT
};
