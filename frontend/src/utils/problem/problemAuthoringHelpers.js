import {
    convertQuerySql,
    convertSchemaSql,
    convertTestCaseSql,
    parseTablesFromSql
} from "@utils/problem/sqlGeneratorHelpers.js";

const STARTER_BLOCK_REGEX = /```(?:sql:)?starter:?([a-zA-Z0-9_-]+)?[^\r\n]*\r?\n([\s\S]*?)```/gi;
const SOLUTION_BLOCK_REGEX = /```(?:sql:)?solution[^\r\n]*\r?\n([\s\S]*?)```/gi;
const SCHEMA_BLOCK_REGEX = /```(?:sql:)?schema[^\r\n]*\r?\n([\s\S]*?)```/gi;
const STRIP_STARTER_REGEX = /```(?:sql:)?starter[^\r\n]*\r?\n[\s\S]*?```/gi;

const normalizeDialectName = (entry) => (
    typeof entry === "string" ? entry : (entry?.dialect || entry?.name || "")
);

export const extractDialectSql = (response, fieldName) => {
    const payload = response?.data ?? response;
    if (!payload) return "";
    if (typeof payload === "string") return payload;
    if (fieldName && typeof payload[fieldName] === "string") return payload[fieldName];
    if (typeof payload.sql === "string") return payload.sql;
    if (typeof payload.schemaContent === "string") return payload.schemaContent;
    if (typeof payload.content === "string") return payload.content;
    return "";
};

export const parseProblemContentBlocks = (problem = {}) => {
    const content = problem.content || "";
    const startersByDialect = {};
    const starterMatches = [...content.matchAll(STARTER_BLOCK_REGEX)];
    starterMatches.forEach((match) => {
        const dialect = (match[1] || "MYSQL").toUpperCase();
        startersByDialect[dialect] = match[2].trim();
    });

    const solutionMatches = [...content.matchAll(SOLUTION_BLOCK_REGEX)];
    const schemaMatches = [...content.matchAll(SCHEMA_BLOCK_REGEX)];

    const starterSql = problem.starterSql
        || startersByDialect.MYSQL
        || (starterMatches.length > 0 ? starterMatches[0][2].trim() : (problem.starter || ""));
    const solutionSql = solutionMatches.length > 0
        ? solutionMatches.map((m) => m[1].trim()).join("\n\n")
        : "";
    const schemaSql = schemaMatches.length > 0
        ? schemaMatches.map((m) => m[1].trim()).join("\n\n")
        : (problem.schema || "");
    const description = content
        ? content
            .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "")
            .replace(/```(?:sql:)?(?:starter|solution|schema)[^\r\n]*\r?\n[\s\S]*?```/gi, "")
            .replace(/```(?:testcase|sql:testcase):?[^\r\n]*\r?\n[\s\S]*?```/gi, "")
            .replace(/##\s*(?:Cấu trúc bảng|Bộ kiểm thử).*(?:\r?\n)?/gi, "")
            .trim()
        : "";

    return {description, startersByDialect, starterSql, schemaSql, solutionSql};
};

export const normalizeProblemDialects = (problem = {}) => {
    const rawDialects = problem.supportedDialects || problem.dialects;
    const baseDialects = Array.isArray(rawDialects) && rawDialects.length > 0
        ? rawDialects.map(normalizeDialectName).filter(Boolean)
        : ["MYSQL"];

    const dialectEntries = Array.isArray(problem.dialects) ? problem.dialects : [];
    const allKnownDialects = Array.from(new Set([
        ...baseDialects,
        ...dialectEntries.map(normalizeDialectName).filter(Boolean)
    ]));

    const activeDialects = dialectEntries
        .filter((item) => item?.isActive !== false)
        .map(normalizeDialectName)
        .filter(Boolean);
    const supportedDialects = activeDialects.length > 0
        ? activeDialects
        : (baseDialects.length > 0 ? baseDialects : ["MYSQL"]);

    const dialectStatusMap = {};
    dialectEntries.forEach((item) => {
        const name = normalizeDialectName(item);
        if (name) {
            dialectStatusMap[name] = item?.isActive !== undefined ? Boolean(item.isActive) : true;
        }
    });
    if (Object.keys(dialectStatusMap).length === 0) {
        supportedDialects.forEach((name) => {
            dialectStatusMap[name] = true;
        });
    }

    return {allKnownDialects, supportedDialects, dialectStatusMap};
};

export const buildProblemPayload = (formData) => {
    const {
        title,
        slug,
        markdownContent,
        description,
        starterSql = "",
        questionType = "QUERY",
        difficulty = "EASY",
        visibility = "PUBLIC",
        timeLimit = 1000,
        topicIds = [],
        startersByDialect = {},
        supportedDialects = ["MYSQL"]
    } = formData;

    const dialects = Array.isArray(supportedDialects) && supportedDialects.length > 0
        ? supportedDialects
        : ["MYSQL"];
    const primaryDialect = dialects[0] || "MYSQL";

    let content = (markdownContent || description || "").replace(STRIP_STARTER_REGEX, "").trim();
    dialects.forEach((dialect) => {
        const starter = startersByDialect[dialect] !== undefined
            ? startersByDialect[dialect]
            : (dialect === primaryDialect ? starterSql : "");
        if (starter && starter.trim()) {
            content = `${content}\n\n\`\`\`sql:starter:${dialect.toLowerCase()}\n${starter.trim()}\n\`\`\``;
        }
    });

    return {
        title,
        slug,
        content,
        questionType,
        difficulty,
        visibility,
        timeLimit: Number(timeLimit) || 1000,
        topicIds: Array.isArray(topicIds) ? topicIds.map(Number).filter((n) => !isNaN(n)) : []
    };
};

const normalizePayloadForComparison = (payload) => ({
    ...payload,
    topicIds: [...(payload.topicIds || [])].sort((a, b) => a - b)
});

export const hasMetadataChanges = (payload, initialSnapshot) => {
    if (!initialSnapshot) return true;
    const prevPayload = buildProblemPayload(initialSnapshot);
    return JSON.stringify(normalizePayloadForComparison(prevPayload))
        !== JSON.stringify(normalizePayloadForComparison(payload));
};

export const resolveDialectAuthoringState = (formData) => {
    const {
        schemaSql = "",
        solutionSql = "",
        schemasByDialect = {},
        solutionsByDialect = {},
        testcases = [],
        testcasesByDialect = {},
        supportedDialects = ["MYSQL"]
    } = formData;

    const dialects = Array.isArray(supportedDialects) && supportedDialects.length > 0
        ? supportedDialects
        : ["MYSQL"];
    const primaryDialect = dialects[0] || "MYSQL";

    const getRawSchema = (d) => (schemasByDialect[d] !== undefined ? schemasByDialect[d] : (d === primaryDialect ? schemaSql : "")) || "";
    const getRawSolution = (d) => (solutionsByDialect[d] !== undefined ? solutionsByDialect[d] : (d === primaryDialect ? solutionSql : "")) || "";
    const getRawCases = (d) => {
        const list = testcasesByDialect[d];
        if (Array.isArray(list) && list.length > 0) return list;
        if (d === primaryDialect && Array.isArray(testcases) && testcases.length > 0) return testcases;
        return [];
    };

    const schemaSource = dialects.find((d) => getRawSchema(d).trim()) || primaryDialect;
    const solutionSource = dialects.find((d) => getRawSolution(d).trim()) || primaryDialect;
    const casesSource = dialects.find((d) => getRawCases(d).some((tc) => tc.sql?.trim()))
        || dialects.find((d) => getRawCases(d).length > 0)
        || primaryDialect;
    const fallbackSchema = getRawSchema(schemaSource);
    const fallbackSolution = getRawSolution(solutionSource);
    const fallbackCases = getRawCases(casesSource);
    const parsedSourceTables = parseTablesFromSql(fallbackSchema);

    const byDialect = {};
    for (const d of dialects) {
        const rawSchema = getRawSchema(d).trim();
        const schema = rawSchema || (fallbackSchema.trim()
            ? (d === schemaSource ? fallbackSchema.trim() : convertSchemaSql(fallbackSchema, d))
            : "");
        const rawSolution = getRawSolution(d).trim();
        const solution = rawSolution || (fallbackSolution.trim()
            ? (d === solutionSource ? fallbackSolution.trim() : convertQuerySql(fallbackSolution, d))
            : "");
        const rawCases = getRawCases(d);
        const resolvedCases = rawCases.some((tc) => tc.sql?.trim())
            ? rawCases
            : (d === casesSource
                ? fallbackCases
                : fallbackCases.map((tc, idx) => ({
                    ...tc,
                    id: `${Date.now()}_${d}_${idx}`,
                    sql: convertTestCaseSql(tc.sql, d, parsedSourceTables)
                })));
        byDialect[d] = {schema, solution, testcases: resolvedCases};
    }

    return {dialects, byDialect};
};

export const buildDialectJudgingDiff = ({dialect, schema, solution, testcases, initialSnapshot, existingTestCases}) => {
    const prevSchema = (initialSnapshot?.schemasByDialect?.[dialect] || "").trim();
    const prevSolution = (initialSnapshot?.solutionsByDialect?.[dialect] || "").trim();
    const existingList = Array.isArray(existingTestCases) ? existingTestCases : [];
    const existingMap = new Map(existingList.map((tc) => [String(tc.id), tc]));

    const validCases = testcases.filter((tc) => tc.sql?.trim());
    const hasAnyVisible = validCases.some((tc) => Boolean(tc.visible));
    const cases = [];
    let casesChanged = false;

    for (let i = 0; i < testcases.length; i++) {
        const tc = testcases[i];
        const existing = existingMap.get(String(tc.id));
        const seed = tc.sql?.trim();

        if (!seed) {
            if (existing) {
                cases.push({
                    id: existing.id,
                    isSample: Boolean(existing.isSample ?? existing.visible),
                    orderIndex: existing.orderIndex ?? i
                });
            }
            continue;
        }

        const isSample = hasAnyVisible
            ? (tc.visible === undefined || Boolean(tc.visible))
            : validCases[0] === tc;
        const previousSeed = (existing?.seed ?? existing?.sql ?? "").trim();
        const seedChanged = !existing || seed !== previousSeed;

        casesChanged ||= seedChanged
            || isSample !== Boolean(existing?.isSample ?? existing?.visible)
            || i !== (existing?.orderIndex ?? i);

        cases.push({
            id: existing?.id,
            seed: seedChanged ? seed : undefined,
            isSample,
            orderIndex: i
        });
    }

    const configuration = {};
    if (schema && schema !== prevSchema) configuration.schema = schema;
    if (solution && solution !== prevSolution) configuration.solution = solution;
    if (casesChanged || cases.length !== existingList.length) configuration.testCases = cases;

    return {
        configuration,
        hasChanges: Object.keys(configuration).length > 0
    };
};

const getSnapshotActiveDialects = (initialSnapshot) => {
    if (initialSnapshot?.dialectStatusMap && Object.keys(initialSnapshot.dialectStatusMap).length > 0) {
        return Object.entries(initialSnapshot.dialectStatusMap)
            .filter(([, active]) => Boolean(active))
            .map(([name]) => name);
    }
    return Array.isArray(initialSnapshot?.supportedDialects) && initialSnapshot.supportedDialects.length > 0
        ? initialSnapshot.supportedDialects
        : ["MYSQL"];
};

export const hasJudgingConfigChanges = (formData) => {
    const {initialSnapshot} = formData || {};
    if (!initialSnapshot) return true;

    if ((initialSnapshot.questionType || "QUERY") !== (formData.questionType || "QUERY")) {
        return true;
    }
    if ((Number(initialSnapshot.timeLimit) || 1000) !== (Number(formData.timeLimit) || 1000)) {
        return true;
    }

    const {dialects, byDialect} = resolveDialectAuthoringState(formData);
    const prevActive = [...getSnapshotActiveDialects(initialSnapshot)].sort();
    const nextActive = [...dialects].sort();
    if (JSON.stringify(prevActive) !== JSON.stringify(nextActive)) {
        return true;
    }

    return dialects.some((dialect) => {
        const {schema, solution, testcases} = byDialect[dialect];
        return buildDialectJudgingDiff({
            dialect,
            schema,
            solution,
            testcases,
            initialSnapshot,
            existingTestCases: initialSnapshot.testcasesByDialect?.[dialect] || []
        }).hasChanges;
    });
};
