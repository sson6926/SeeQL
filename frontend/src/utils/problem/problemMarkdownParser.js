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
    tags: z.string().default(""),
    topics: z.array(z.string()).default([]),
    supportedDialects: z.array(z.string()).default(["MYSQL"]),
    schemasByDialect: z.record(z.string()).default({}),
    solutionsByDialect: z.record(z.string()).default({}),
    startersByDialect: z.record(z.string()).default({}),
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
    ).default([]),
    testcasesByDialect: z.record(z.array(z.any())).default({})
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
    },
    dialects: (val) => {
        const list = parseTopicsList(val).map((d) => d.toUpperCase());
        return {supportedDialects: list.length > 0 ? list : ["MYSQL"]};
    },
    supportedDialects: (val) => {
        const list = parseTopicsList(val).map((d) => d.toUpperCase());
        return {supportedDialects: list.length > 0 ? list : ["MYSQL"]};
    }
};

const extractCodeBlock = (body, blockType) => {
    const regex = new RegExp(`\`\`\`(?:sql:)?${blockType}[^\\r\\n]*\\r?\\n([\\s\\S]*?)\`\`\``, "gi");
    const contents = [];
    let match;
    while ((match = regex.exec(body)) !== null) {
        if (match[1]?.trim()) {
            contents.push(match[1].trim());
        }
    }
    const cleanedBody = body.replace(regex, "").trim();
    return {
        content: contents.join("\n\n"),
        cleanedBody
    };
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
        tags: "",
        supportedDialects: ["MYSQL"],
        schemasByDialect: {},
        solutionsByDialect: {},
        startersByDialect: {},
        description: "",
        starterSql: "",
        solutionSql: "",
        schemaSql: "",
        testcases: [],
        testcasesByDialect: {}
    };

    if (!markdownText || typeof markdownText !== "string") {
        return parsedProblemSchema.parse(rawResult);
    }

    let body = markdownText;

    const frontmatterMatch = markdownText.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
    if (frontmatterMatch) {
        body = markdownText.slice(frontmatterMatch[0].length);
        let activeListKey = null;
        const collectedLists = {};

        frontmatterMatch[1].split(/\r?\n/).forEach((line) => {
            const listItemMatch = line.match(/^\s*-\s+(.+)$/);
            if (listItemMatch && activeListKey) {
                const item = listItemMatch[1].trim().replace(/^["']|["']$/g, "");
                if (item) {
                    collectedLists[activeListKey].push(item);
                }
                return;
            }

            const colonIndex = line.indexOf(":");
            if (colonIndex === -1) {
                activeListKey = null;
                return;
            }

            const key = line.slice(0, colonIndex).trim();
            const val = line.slice(colonIndex + 1).trim().replace(/^["']|["']$/g, "");
            const handler = FRONTMATTER_FIELD_HANDLERS[key] || FRONTMATTER_FIELD_HANDLERS[key.toLowerCase()];

            if (!val && handler) {
                activeListKey = key;
                collectedLists[key] = [];
                return;
            }

            activeListKey = null;
            if (handler) {
                Object.assign(rawResult, handler(val));
            }
        });

        Object.entries(collectedLists).forEach(([key, items]) => {
            if (items.length === 0) return;
            const handler = FRONTMATTER_FIELD_HANDLERS[key] || FRONTMATTER_FIELD_HANDLERS[key.toLowerCase()];
            if (handler) {
                Object.assign(rawResult, handler(items.join(", ")));
            }
        });
    }

    if (!rawResult.slug && rawResult.title) {
        rawResult.slug = generateSlug(rawResult.title);
    }

    ["starter", "solution", "schema"].forEach((type) => {
        const fieldKey = `${type}Sql`;
        const dialectKey = `${type}sByDialect`;

        const dialectRegex = new RegExp(`\`\`\`(?:sql:)?${type}:([a-zA-Z0-9_-]+)[^\\r\\n]*\\r?\\n([\\s\\S]*?)\`\`\``, "gi");
        let dMatch;
        while ((dMatch = dialectRegex.exec(body)) !== null) {
            const dialect = dMatch[1].toUpperCase();
            const sqlContent = dMatch[2]?.trim() || "";
            rawResult[dialectKey][dialect] = sqlContent;
            if (!rawResult.supportedDialects.includes(dialect)) {
                rawResult.supportedDialects.push(dialect);
            }
        }
        body = body.replace(dialectRegex, "").trim();

        const {content, cleanedBody} = extractCodeBlock(body, type);
        rawResult[fieldKey] = content;
        body = cleanedBody;

        if (content) {
            rawResult.supportedDialects.forEach((d) => {
                if (!rawResult[dialectKey][d]) {
                    rawResult[dialectKey][d] = content;
                }
            });
        }
        if (!rawResult[fieldKey]) {
            const primary = rawResult.supportedDialects[0] || "MYSQL";
            rawResult[fieldKey] = rawResult[dialectKey][primary] || Object.values(rawResult[dialectKey])[0] || "";
        }
    });

    const testcaseRegex = /```(?:testcase|sql:testcase):?([^:\r\n]*):?(sample|visible|hidden)?(?::([a-zA-Z0-9_-]+))?\r?\n([\s\S]*?)```/gi;
    let tcMatch;
    let tcIndex = 1;
    while ((tcMatch = testcaseRegex.exec(body)) !== null) {
        const visibilityTag = (tcMatch[2] || "").toLowerCase();
        const isVisible = visibilityTag === "sample" || visibilityTag === "visible" || visibilityTag === "";
        const tcDialect = tcMatch[3]?.toUpperCase();
        const tcItem = {
            id: String(Date.now() + tcIndex),
            name: tcMatch[1]?.trim() || `Testcase ${tcIndex}`,
            visible: isVisible,
            sql: tcMatch[4]?.trim() || ""
        };

        if (tcDialect) {
            if (!rawResult.testcasesByDialect[tcDialect]) {
                rawResult.testcasesByDialect[tcDialect] = [];
            }
            rawResult.testcasesByDialect[tcDialect].push(tcItem);
            if (!rawResult.supportedDialects.includes(tcDialect)) {
                rawResult.supportedDialects.push(tcDialect);
            }
        } else {
            rawResult.testcases.push(tcItem);
        }
        tcIndex++;
    }

    const primary = rawResult.supportedDialects[0] || "MYSQL";
    if (rawResult.testcases.length === 0 && rawResult.testcasesByDialect[primary]?.length > 0) {
        rawResult.testcases = rawResult.testcasesByDialect[primary];
    } else if (rawResult.testcases.length > 0) {
        rawResult.supportedDialects.forEach((d) => {
            if (!rawResult.testcasesByDialect[d] || rawResult.testcasesByDialect[d].length === 0) {
                rawResult.testcasesByDialect[d] = rawResult.testcases.map((tc, idx) => ({
                    ...tc,
                    id: `${tc.id}_${d}_${idx}`
                }));
            }
        });
    }

    body = body
        .replace(testcaseRegex, "")
        .replace(/##\s*Cấu trúc bảng.*(?:\r?\n)?/gi, "")
        .replace(/##\s*Bộ kiểm thử.*(?:\r?\n)?/gi, "");

    rawResult.description = formatMarkdownTable(uppercaseSqlInMarkdown(body.trim()));

    return parsedProblemSchema.parse(rawResult);
};
