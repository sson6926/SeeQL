import {z} from "zod";
import {formatMarkdownTable, uppercaseSqlInMarkdown} from "@ui/editor/markdown/markdownHelper.js";

const parsedProblemSchema = z.object({
    title: z.string().default(""),
    slug: z.string().default(""),
    topic: z.string().default(""),
    difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).catch("EASY"),
    questionType: z.enum(["QUERY", "STORED_PROCEDURE"]).catch("QUERY"),
    status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).catch("DRAFT"),
    timeLimit: z.coerce.number().min(100).max(10000).catch(1000),
    memoryLimit: z.coerce.number().min(16).max(1024).catch(256),
    tags: z.string().default(""),
    topics: z.array(z.string()).default([]),
    description: z.string().default(""),
    starterSql: z.string().default(""),
    solutionSql: z.string().default(""),
    schemaSql: z.string().default(""),
    testcases: z.array(
        z.object({
            id: z.string(),
            name: z.string().default(""),
            visible: z.boolean().default(true),
            sql: z.string().default("")
        })
    ).default([])
});

const generateSlug = (text = "") => {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s_-]+/g, "-")
        .replace(/^-+|-+$/g, "");
};

const parseTopicsList = (val) => {
    if (!val) return [];
    if (val.startsWith("[") && val.endsWith("]")) {
        try {
            const parsed = JSON.parse(val.replace(/'/g, '"'));
            if (Array.isArray(parsed)) return parsed.map((item) => String(item).trim()).filter(Boolean);
        } catch {
            return val.slice(1, -1).split(",").map((s) => s.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
        }
    }
    return val.split(",").map((s) => s.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
};

const FRONTMATTER_FIELD_HANDLERS = {
    title: (val) => ({title: val}),
    slug: (val) => ({slug: val}),
    difficulty: (val) => ({difficulty: val.toUpperCase()}),
    questionType: (val) => ({questionType: val.toUpperCase()}),
    type: (val) => ({questionType: val.toUpperCase()}),
    status: (val) => ({status: val.toUpperCase()}),
    timeLimit: (val) => ({timeLimit: Number(val) || 1000}),
    memoryLimit: (val) => ({memoryLimit: Number(val) || 256}),
    topic: (val) => {
        const list = parseTopicsList(val);
        return {topic: list[0] || val, topics: list, tags: list.join(", ")};
    },
    topics: (val) => {
        const list = parseTopicsList(val);
        return {topic: list[0] || "", topics: list, tags: list.join(", ")};
    },
    tags: (val) => {
        const list = parseTopicsList(val);
        return {tags: list.join(", "), topics: list};
    }
};

const extractCodeBlock = (body, blockType) => {
    const regex = new RegExp(`\`\`\`(?:sql:)?${blockType}[^\\r\\n]*\\r?\\n([\\s\\S]*?)\`\`\``, "i");
    const match = body.match(regex);
    if (!match) return {content: "", cleanedBody: body};
    const content = match[1].trim();
    const startIndex = match.index;
    const endIndex = startIndex + match[0].length;
    const cleanedBody = (body.slice(0, startIndex) + body.slice(endIndex)).trim();
    return {content, cleanedBody};
};

export const parseProblemMarkdown = (markdownText) => {
    const rawResult = {
        title: "",
        slug: "",
        topic: "",
        difficulty: "EASY",
        questionType: "QUERY",
        status: "DRAFT",
        timeLimit: 1000,
        memoryLimit: 256,
        tags: "",
        description: "",
        starterSql: "",
        solutionSql: "",
        schemaSql: "",
        testcases: []
    };

    if (!markdownText || typeof markdownText !== "string") {
        return parsedProblemSchema.parse(rawResult);
    }

    let body = markdownText;

    const frontmatterMatch = markdownText.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
    if (frontmatterMatch) {
        body = markdownText.slice(frontmatterMatch[0].length);

        frontmatterMatch[1].split(/\r?\n/).forEach((line) => {
            const colonIndex = line.indexOf(":");
            if (colonIndex === -1) return;

            const key = line.slice(0, colonIndex).trim();
            const val = line.slice(colonIndex + 1).trim().replace(/^["']|["']$/g, "");

            if (FRONTMATTER_FIELD_HANDLERS[key]) {
                Object.assign(rawResult, FRONTMATTER_FIELD_HANDLERS[key](val));
            }
        });
    }

    if (!rawResult.slug && rawResult.title) {
        rawResult.slug = generateSlug(rawResult.title);
    }

    ["starter", "solution", "schema"].forEach((type) => {
        const fieldKey = `${type}Sql`;
        const {content, cleanedBody} = extractCodeBlock(body, type);
        rawResult[fieldKey] = content;
        body = cleanedBody;
    });

    const testcaseRegex = /```(?:testcase|sql:testcase):?([^:\r\n]*):?(sample|visible|hidden)?\r?\n([\s\S]*?)```/gi;
    let tcMatch;
    let tcIndex = 1;
    while ((tcMatch = testcaseRegex.exec(body)) !== null) {
        const visibilityTag = (tcMatch[2] || "").toLowerCase();
        const isVisible = visibilityTag === "sample" || visibilityTag === "visible" || visibilityTag === "";

        rawResult.testcases.push({
            id: String(Date.now() + tcIndex),
            name: tcMatch[1]?.trim() || `Testcase ${tcIndex}`,
            visible: isVisible,
            sql: tcMatch[3]?.trim() || ""
        });
        tcIndex++;
    }

    body = body
        .replace(testcaseRegex, "")
        .replace(/##\s*Cấu trúc bảng.*(?:\r?\n)?/gi, "")
        .replace(/##\s*Bộ kiểm thử.*(?:\r?\n)?/gi, "");

    rawResult.description = formatMarkdownTable(uppercaseSqlInMarkdown(body.trim()));

    return parsedProblemSchema.parse(rawResult);
};
