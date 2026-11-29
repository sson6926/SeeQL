import {PROBLEM_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";
import {mapProblemTestcases} from "@utils/problem/problemHelpers.js";

export const getProblems = async (params = {}) => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.LIST, {params});
    return data;
};

export const getAdminProblems = async (params = {}) => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.ADMIN_LIST, {params});
    return data;
};

export const getProblemById = async (id) => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.DETAIL(id));
    return data;
};

export const getProblemBySlug = async (slug) => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.BY_SLUG(slug));
    return data;
};

export const getAdminProblemById = async (id, params = {}) => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.ADMIN_DETAIL(id), {params});
    return data;
};

export const getAdminProblemBySlug = async (slug, params = {}) => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.ADMIN_BY_SLUG(slug), {params});
    return data;
};

export const createProblem = async (formData) => {
    const {data} = await v1HttpClient.post(PROBLEM_ENDPOINTS.ADMIN_CREATE, formData);
    return data;
};

export const createProblemFull = async (payload) => {
    const {data} = await v1HttpClient.post(PROBLEM_ENDPOINTS.ADMIN_CREATE_FULL, payload);
    return data;
};

export const updateProblem = async (id, formData) => {
    const {data} = await v1HttpClient.patch(PROBLEM_ENDPOINTS.ADMIN_UPDATE(id), formData);
    return data;
};

export const updateProblemFull = async (id, payload) => {
    const {data} = await v1HttpClient.put(PROBLEM_ENDPOINTS.ADMIN_UPDATE_FULL(id), payload);
    return data;
};

export const deleteProblem = async (id) => {
    const {data} = await v1HttpClient.delete(PROBLEM_ENDPOINTS.ADMIN_DELETE(id));
    return data;
};

export const getProblemSolution = async (id, dialect = "MYSQL") => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.ADMIN_SOLUTION(id), {params: {dialect}});
    return data;
};

export const saveProblemSolution = async (id, sql, dialect = "MYSQL") => {
    const {data} = await v1HttpClient.put(PROBLEM_ENDPOINTS.ADMIN_SOLUTION(id), {sql}, {params: {dialect}});
    return data;
};

export const getProblemSchemas = async (problemId, dialect = "MYSQL") => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.ADMIN_SCHEMA(problemId), {params: {dialect}});
    return data;
};

export const addProblemSchema = async (problemId, {content = ""}, dialect = "MYSQL") => {
    const {data} = await v1HttpClient.put(PROBLEM_ENDPOINTS.ADMIN_SCHEMA(problemId), {content}, {params: {dialect}});
    return data;
};

export const uploadProblemSchemaFile = async (problemId, file, dialect = "MYSQL") => {
    const formData = new FormData();
    formData.append("file", file);
    const {data} = await v1HttpClient.put(PROBLEM_ENDPOINTS.ADMIN_SCHEMA_UPLOAD(problemId), formData, {
        params: {dialect},
        headers: {"Content-Type": "multipart/form-data"}
    });
    return data;
};

export const deleteProblemSchema = async (problemId, dialect = "MYSQL") => {
    const {data} = await v1HttpClient.delete(PROBLEM_ENDPOINTS.ADMIN_DIALECTS(problemId), {params: {dialect}});
    return data;
};

export const getProblemDialects = async (problemId) => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.ADMIN_DIALECTS(problemId));
    return data;
};

export const updateProblemDialectStatus = async (problemId, dialect, request) => {
    const {data} = await v1HttpClient.patch(PROBLEM_ENDPOINTS.ADMIN_DIALECTS(problemId), request, {params: {dialect}});
    return data;
};

export const deleteProblemDialect = async (problemId, dialect) => {
    const {data} = await v1HttpClient.delete(PROBLEM_ENDPOINTS.ADMIN_DIALECTS(problemId), {params: {dialect}});
    return data;
};

export const getProblemTestCases = async (problemId, dialect = "MYSQL") => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.ADMIN_TESTCASES(problemId), {params: {dialect}});
    return data;
};

export const addProblemTestCase = async (problemId, {seed = "", isSample = true, orderIndex = 0}, dialect = "MYSQL") => {
    const {data} = await v1HttpClient.post(PROBLEM_ENDPOINTS.ADMIN_TESTCASES(problemId), {seed, isSample, orderIndex}, {params: {dialect}});
    return data;
};

export const uploadProblemTestCaseFile = async (problemId, file, dialect = "MYSQL") => {
    const formData = new FormData();
    formData.append("file", file);
    const {data} = await v1HttpClient.post(PROBLEM_ENDPOINTS.ADMIN_TESTCASES_UPLOAD(problemId), formData, {
        params: {dialect},
        headers: {"Content-Type": "multipart/form-data"}
    });
    return data;
};

export const getProblemTestCaseById = async (problemId, id, dialect = "MYSQL") => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.ADMIN_TESTCASES(problemId), {params: {dialect}});
    const list = Array.isArray(data?.data) ? data.data : (Array.isArray(data) ? data : []);
    const found = list.find((tc) => String(tc.id) === String(id));
    return {code: 200, message: "Success", data: found || null};
};

export const updateProblemTestCase = async (problemId, id, {seed, isSample, orderIndex}) => {
    const {data} = await v1HttpClient.patch(PROBLEM_ENDPOINTS.ADMIN_TESTCASE_DETAIL(problemId, id), {seed, isSample, orderIndex});
    return data;
};

export const deleteProblemTestCase = async (problemId, id) => {
    const {data} = await v1HttpClient.delete(PROBLEM_ENDPOINTS.ADMIN_TESTCASE_DETAIL(problemId, id));
    return data;
};

const extractSqlString = (data, dialect = "MYSQL") => {
    if (!data) return "";
    if (typeof data === "string") return data;
    if (data.data) {
        const nested = extractSqlString(data.data, dialect);
        if (nested) return nested;
    }
    if (typeof data.sql === "string") return data.sql;
    if (typeof data.schemaContent === "string") return data.schemaContent;
    if (typeof data.content === "string") return data.content;
    if (typeof data[dialect] === "string") return data[dialect];
    if (typeof data[dialect?.toLowerCase()] === "string") return data[dialect.toLowerCase()];
    if (typeof data[dialect?.toUpperCase()] === "string") return data[dialect.toUpperCase()];
    const values = Object.values(data);
    for (const val of values) {
        if (typeof val === "string" && val.trim().length > 0 && val !== "MYSQL" && val !== "MSSQL" && val !== "POSTGRESQL") {
            return val;
        }
    }
    return "";
};

export const getProblemDetail = async (idOrSlug, {includeAuthoringData = false} = {}) => {
    const isNumeric = /^\d+$/.test(String(idOrSlug));
    let prob = null;

    if (includeAuthoringData) {
        try {
            const adminRes = isNumeric
                ? await getAdminProblemById(idOrSlug, {includeDetails: true})
                : await getAdminProblemBySlug(idOrSlug, {includeDetails: true});
            prob = adminRes?.data || adminRes;
        } catch {
            // Fallback to public detail
        }
    }

    if (!prob?.id) {
        const res = isNumeric
            ? await getProblemById(idOrSlug)
            : await getProblemBySlug(idOrSlug);
        prob = res?.data || res;
    }

    if (!prob?.id) return prob;

    const content = prob.content || "";
    prob.startersByDialect = {};
    const starterMatches = [...content.matchAll(/```(?:sql:)?starter:?([a-zA-Z0-9_-]+)?[^\r\n]*\r?\n([\s\S]*?)```/gi)];
    starterMatches.forEach((m) => {
        const d = (m[1] || "MYSQL").toUpperCase();
        prob.startersByDialect[d] = m[2].trim();
    });
    prob.starterSql = prob.starterSql || prob.startersByDialect["MYSQL"] || (starterMatches.length > 0 ? starterMatches[0][2].trim() : (prob.starter || ""));
    const solutionMatches = [...content.matchAll(/```(?:sql:)?solution[^\r\n]*\r?\n([\s\S]*?)```/gi)];
    prob.solutionSql = solutionMatches.length > 0 ? solutionMatches.map((m) => m[1].trim()).join("\n\n") : "";
    const schemaMatches = [...content.matchAll(/```(?:sql:)?schema[^\r\n]*\r?\n([\s\S]*?)```/gi)];
    prob.schemaSql = schemaMatches.length > 0 ? schemaMatches.map((m) => m[1].trim()).join("\n\n") : (prob.schema || "");
    prob.description = content
        ? content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "")
            .replace(/```(?:sql:)?(?:starter|solution|schema)[^\r\n]*\r?\n[\s\S]*?```/gi, "")
            .replace(/```(?:testcase|sql:testcase):?[^\r\n]*\r?\n[\s\S]*?```/gi, "")
            .replace(/##\s*(?:Cấu trúc bảng|Bộ kiểm thử).*(?:\r?\n)?/gi, "").trim()
        : "";

    const frontmatterMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    const memoryLimitMatch = frontmatterMatch?.[1]?.match(/memoryLimit:\s*(\d+)/i);
    if (memoryLimitMatch?.[1]) {
        prob.memoryLimit = Number(memoryLimitMatch[1]);
    }

    const rawDialects = prob.supportedDialects || prob.dialects;
    const baseDialects = Array.isArray(rawDialects) && rawDialects.length > 0
        ? rawDialects.map((d) => (typeof d === "string" ? d : (d.dialect || d.name))).filter(Boolean)
        : ["MYSQL"];

    const allKnownDialects = Array.from(new Set([
        ...baseDialects,
        ...(Array.isArray(prob.dialects) ? prob.dialects.map((d) => (typeof d === "string" ? d : (d.dialect || d.name))).filter(Boolean) : [])
    ]));

    const activeDialects = Array.isArray(prob.dialects)
        ? prob.dialects.filter((d) => d.isActive !== false).map((d) => (typeof d === "string" ? d : (d.dialect || d.name))).filter(Boolean)
        : [];
    prob.supportedDialects = activeDialects.length > 0 ? activeDialects : (baseDialects.length > 0 ? baseDialects : ["MYSQL"]);

    const dialectStatusMap = {};
    if (Array.isArray(prob.dialects)) {
        prob.dialects.forEach((item) => {
            const name = typeof item === "string" ? item : (item.dialect || item.name);
            if (name) dialectStatusMap[name] = item.isActive !== undefined ? Boolean(item.isActive) : true;
        });
    }
    prob.dialectStatusMap = dialectStatusMap;

    if (!includeAuthoringData) return prob;

    prob.schemasByDialect = {};
    prob.solutionsByDialect = {};
    prob.testcasesByDialect = {};

    const embeddedDialects = Array.isArray(prob.dialects)
        ? prob.dialects.filter((item) => (
            item && typeof item === "object"
            && (item.schemaContent !== undefined || item.solutionSql !== undefined || Array.isArray(item.testCases))
        ))
        : [];

    if (embeddedDialects.length > 0) {
        embeddedDialects.forEach((item) => {
            const d = item.dialect || item.name;
            if (!d) return;
            if (typeof item.schemaContent === "string" && item.schemaContent.trim()) {
                prob.schemasByDialect[d] = item.schemaContent;
            }
            if (typeof item.solutionSql === "string" && item.solutionSql.trim()) {
                prob.solutionsByDialect[d] = item.solutionSql;
            }
            if (Array.isArray(item.testCases) && item.testCases.length > 0) {
                prob.testcasesByDialect[d] = mapProblemTestcases(item.testCases);
            }
        });
    } else if (!Array.isArray(prob.dialects) || prob.dialects.length > 0) {
        await Promise.allSettled(
            allKnownDialects.map(async (d) => {
                const [solRes, schemaRes, tcRes] = await Promise.allSettled([
                    getProblemSolution(prob.id, d),
                    getProblemSchemas(prob.id, d),
                    getProblemTestCases(prob.id, d)
                ]);

                const solData = solRes.status === "fulfilled" ? (solRes.value?.data || solRes.value) : null;
                const schemaData = schemaRes.status === "fulfilled" ? (schemaRes.value?.data || schemaRes.value) : null;
                const tcList = tcRes.status === "fulfilled" ? (tcRes.value?.data || tcRes.value) : null;

                const extractedSol = extractSqlString(solData, d);
                if (extractedSol) prob.solutionsByDialect[d] = extractedSol;

                const extractedSchema = extractSqlString(schemaData, d);
                if (extractedSchema) prob.schemasByDialect[d] = extractedSchema;

                if (Array.isArray(tcList) && tcList.length > 0) {
                    prob.testcasesByDialect[d] = mapProblemTestcases(tcList);
                }
            })
        );
    }

    const primaryDialect = prob.supportedDialects[0] || "MYSQL";
    if (prob.solutionsByDialect[primaryDialect]) {
        prob.solutionSql = prob.solutionsByDialect[primaryDialect];
    }
    if (prob.schemasByDialect[primaryDialect]) {
        prob.schemaSql = prob.schemasByDialect[primaryDialect];
    }
    if (prob.testcasesByDialect[primaryDialect]?.length > 0) {
        prob.testcases = prob.testcasesByDialect[primaryDialect];
    }

    return prob;
};

export const saveProblem = async (formData) => {
    const {
        id,
        title,
        slug,
        markdownContent,
        description,
        starterSql = "",
        questionType = "QUERY",
        difficulty = "EASY",
        problemStatus = "DRAFT",
        visibility = "PUBLIC",
        timeLimit = 1000,
        topicIds = [],
        schemaSql = "",
        solutionSql = "",
        schemasByDialect = {},
        startersByDialect = {},
        solutionsByDialect = {},
        testcases = [],
        testcasesByDialect = {},
        supportedDialects = ["MYSQL"]
    } = formData;

    const dialects = Array.isArray(supportedDialects) && supportedDialects.length > 0
        ? supportedDialects
        : ["MYSQL"];
    const primaryDialect = dialects[0] || "MYSQL";

    const starterRegex = /```(?:sql:)?starter[^\r\n]*\r?\n[\s\S]*?```/gi;
    let content = (markdownContent || description || "").replace(starterRegex, "").trim();
    dialects.forEach((d) => {
        const dStarter = startersByDialect[d] !== undefined ? startersByDialect[d] : (d === primaryDialect ? starterSql : "");
        if (dStarter && dStarter.trim()) {
            content = `${content}\n\n\`\`\`sql:starter:${d.toLowerCase()}\n${dStarter.trim()}\n\`\`\``;
        }
    });

    const dialectPayloads = dialects.map((d) => {
        const dSchema = (schemasByDialect[d] !== undefined ? schemasByDialect[d] : (d === primaryDialect ? schemaSql : ""))?.trim() || "";
        const dSolution = (solutionsByDialect[d] !== undefined ? solutionsByDialect[d] : (d === primaryDialect ? solutionSql : ""))?.trim() || "";
        const dTestcases = Array.isArray(testcasesByDialect[d])
            ? testcasesByDialect[d]
            : (d === primaryDialect ? testcases : []);

        const normalizedTestCases = [];
        let orderIdx = 0;
        dTestcases.forEach((tc) => {
            const trimmedSeed = typeof tc.sql === "string" ? tc.sql.trim() : "";
            if (!trimmedSeed) return;
            const rawId = tc.id != null ? String(tc.id) : "";
            normalizedTestCases.push({
                id: /^\d+$/.test(rawId) ? Number(rawId) : null,
                seed: trimmedSeed,
                isSample: tc.visible !== undefined ? Boolean(tc.visible) : true,
                orderIndex: orderIdx
            });
            orderIdx += 1;
        });

        return {
            dialect: d,
            schema: dSchema,
            solution: dSolution,
            testCases: normalizedTestCases
        };
    });

    const payload = {
        title,
        slug,
        content,
        questionType,
        difficulty,
        status: problemStatus,
        visibility,
        timeLimit: Number(timeLimit) || 1000,
        topicIds: Array.isArray(topicIds) ? topicIds.map(Number).filter((n) => !isNaN(n) && n > 0) : [],
        dialects: dialectPayloads
    };

    const res = id
        ? await updateProblemFull(id, payload)
        : await createProblemFull(payload);
    const saved = res?.data || res;
    return {id: saved?.id || id, slug: saved?.slug || slug};
};
