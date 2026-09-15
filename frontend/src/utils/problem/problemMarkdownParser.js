import {z} from "zod";
import {formatMarkdownTable, uppercaseSqlInMarkdown} from "@ui/editor/markdown/markdownHelper.js";

// TODO: Bind topics and tags dynamically once the respective backend API endpoints are available.

const parsedProblemSchema = z.object({
    title: z.string().default(""),
    topic: z.string().default(""),
    difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).catch("EASY"),
    timeLimit: z.coerce.number().min(100).max(10000).catch(1000),
    memoryLimit: z.coerce.number().min(16).max(1024).catch(256),
    tags: z.string().default(""),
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

const FRONTMATTER_FIELD_HANDLERS = {
    title: (val) => ({title: val}),
    difficulty: (val) => ({difficulty: val.toUpperCase()}),
    timeLimit: (val) => ({timeLimit: Number(val) || 1000}),
    memoryLimit: (val) => ({memoryLimit: Number(val) || 256})
};

const extractCodeBlock = (body, blockType) => {
    const regex = new RegExp(`\`\`\`sql:${blockType}\\r?\\n([\\s\\S]*?)\`\`\``, "i");
    const match = body.match(regex);
    if (!match) return {content: "", cleanedBody: body};
    return {
        content: match[1].trim(),
        cleanedBody: body.replace(match[0], "")
    };
};

export const parseProblemMarkdown = (markdownText) => {
    const rawResult = {
        title: "",
        topic: "",
        difficulty: "EASY",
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

    ["starter", "solution", "schema"].forEach((type) => {
        const fieldKey = `${type}Sql`;
        const {content, cleanedBody} = extractCodeBlock(body, type);
        rawResult[fieldKey] = content;
        body = cleanedBody;
    });

    const testcaseRegex = /```(?:testcase|sql:testcase):?([^:\r\n]*):?(visible|hidden)?\r?\n([\s\S]*?)```/gi;
    let tcMatch;
    let tcIndex = 1;
    while ((tcMatch = testcaseRegex.exec(body)) !== null) {
        rawResult.testcases.push({
            id: String(Date.now() + tcIndex),
            name: tcMatch[1]?.trim() || `Testcase ${tcIndex}`,
            visible: tcMatch[2]?.toLowerCase() !== "hidden",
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
