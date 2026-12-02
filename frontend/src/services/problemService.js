import {PROBLEM_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";
import {mapProblemTestcases} from "@utils/problem/problemHelpers.js";
import {convertQuerySql, convertSchemaSql, convertTestCaseSql, parseTablesFromSql} from "@utils/problem/sqlGeneratorHelpers.js";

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

export const getAdminProblemById = async (id) => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.ADMIN_DETAIL(id));
    return data;
};

export const getAdminProblemBySlug = async (slug) => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.ADMIN_BY_SLUG(slug));
    return data;
};

export const createProblem = async (formData) => {
    const {data} = await v1HttpClient.post(PROBLEM_ENDPOINTS.ADMIN_CREATE, formData);
    return data;
};

export const updateProblem = async (id, formData) => {
    const {data} = await v1HttpClient.patch(PROBLEM_ENDPOINTS.ADMIN_UPDATE(id), formData);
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
    formData.append("seed", file);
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
                ? await getAdminProblemById(idOrSlug)
                : await getAdminProblemBySlug(idOrSlug);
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

const buildProblemPayload = (formData) => {
    const {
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
        startersByDialect = {},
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

    return {
        title,
        slug,
        content,
        questionType,
        difficulty,
        status: problemStatus,
        visibility,
        timeLimit: Number(timeLimit) || 1000,
        topicIds: Array.isArray(topicIds) ? topicIds.map(Number).filter((n) => !isNaN(n)) : []
    };
};

export const saveProblem = async (formData) => {
    const {
        id,
        problemStatus = "DRAFT",
        schemaSql = "",
        solutionSql = "",
        schemasByDialect = {},
        solutionsByDialect = {},
        testcases = [],
        testcasesByDialect = {},
        supportedDialects = ["MYSQL"],
        initialSnapshot = null
    } = formData;

    const dialects = Array.isArray(supportedDialects) && supportedDialects.length > 0
        ? supportedDialects
        : ["MYSQL"];
    const primaryDialect = dialects[0] || "MYSQL";
    const payload = buildProblemPayload(formData);
    const wantsPublish = problemStatus === "PUBLISHED";
    const wasPublished = initialSnapshot?.problemStatus === "PUBLISHED";
    const needsDeferredPublish = wantsPublish && (!id || !wasPublished);

    let problemId = id;
    if (problemId) {
        const prevPayload = initialSnapshot ? buildProblemPayload(initialSnapshot) : null;
        const metadataChanged = !prevPayload || JSON.stringify(prevPayload) !== JSON.stringify(payload);
        if (metadataChanged) {
            const safePayload = needsDeferredPublish
                ? {...payload, status: initialSnapshot?.problemStatus || "DRAFT"}
                : payload;
            await updateProblem(problemId, safePayload);
        }
    } else {
        const initialPayload = needsDeferredPublish ? {...payload, status: "DRAFT"} : payload;
        const createRes = await createProblem(initialPayload);
        const created = createRes?.data || createRes;
        problemId = created.id;
    }

    try {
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

        for (const d of dialects) {
            const rawSchema = getRawSchema(d).trim();
            const dSchema = rawSchema || (fallbackSchema.trim() ? (d === schemaSource ? fallbackSchema.trim() : convertSchemaSql(fallbackSchema, d)) : "");
            const prevSchema = (initialSnapshot?.schemasByDialect?.[d] || "").trim();
            if (dSchema && (!initialSnapshot || dSchema !== prevSchema)) {
                await addProblemSchema(problemId, {content: dSchema}, d);
            }

            const rawSolution = getRawSolution(d).trim();
            const dSolution = rawSolution || (fallbackSolution.trim() ? (d === solutionSource ? fallbackSolution.trim() : convertQuerySql(fallbackSolution, d)) : "");
            const prevSolution = (initialSnapshot?.solutionsByDialect?.[d] || "").trim();
            if (dSolution && (!initialSnapshot || dSolution !== prevSolution)) {
                await saveProblemSolution(problemId, dSolution, d);
            }

            const rawCases = getRawCases(d);
            const dTestcases = rawCases.some((tc) => tc.sql?.trim())
                ? rawCases
                : (d === casesSource
                    ? fallbackCases
                    : fallbackCases.map((tc, idx) => ({
                        ...tc,
                        id: `${Date.now()}_${d}_${idx}`,
                        sql: convertTestCaseSql(tc.sql, d, parsedSourceTables)
                    })));

            if (Array.isArray(dTestcases)) {
                let existingList = [];
                if (initialSnapshot?.testcasesByDialect?.[d]) {
                    existingList = initialSnapshot.testcasesByDialect[d];
                } else if (id) {
                    const res = await getProblemTestCases(problemId, d);
                    existingList = res?.data || res || [];
                    if (!Array.isArray(existingList)) existingList = [];
                }

                const existingMap = new Map(existingList.map((tc) => [String(tc.id), tc]));
                const currentIds = new Set(dTestcases.map((tc) => String(tc.id)));

                for (const [oldId] of existingMap) {
                    if (!currentIds.has(oldId)) {
                        await deleteProblemTestCase(problemId, oldId);
                    }
                }

                const validCases = dTestcases.filter((tc) => tc.sql && tc.sql.trim());
                const hasAnyVisible = validCases.some((tc) => Boolean(tc.visible));

                for (let i = 0; i < dTestcases.length; i++) {
                    const tc = dTestcases[i];
                    if (!tc.sql || !tc.sql.trim()) continue;
                    const strId = String(tc.id);
                    const isFirstValid = validCases[0]?.id === tc.id;
                    const isSample = hasAnyVisible
                        ? (tc.visible !== undefined ? Boolean(tc.visible) : true)
                        : isFirstValid;
                    const existingTc = existingMap.get(strId);
                    if (existingTc) {
                        const prevSeed = (existingTc.seed ?? existingTc.sql ?? "").trim();
                        const prevSample = Boolean(existingTc.isSample ?? existingTc.visible);
                        const prevOrder = existingTc.orderIndex ?? i;
                        if (prevSeed !== tc.sql.trim() || prevSample !== isSample || prevOrder !== i) {
                            await updateProblemTestCase(problemId, strId, {
                                seed: tc.sql.trim(),
                                isSample,
                                orderIndex: i
                            });
                        }
                    } else {
                        await addProblemTestCase(problemId, {
                            seed: tc.sql.trim(),
                            isSample,
                            orderIndex: i
                        }, d);
                    }
                }
            }

            if (!initialSnapshot || initialSnapshot.dialectStatusMap?.[d] !== true) {
                await updateProblemDialectStatus(problemId, d, {isActive: true});
            }
        }

        if (id) {
            if (initialSnapshot?.dialectStatusMap) {
                for (const [dialectName, isActive] of Object.entries(initialSnapshot.dialectStatusMap)) {
                    if (isActive && !dialects.includes(dialectName)) {
                        await updateProblemDialectStatus(problemId, dialectName, {isActive: false});
                    }
                }
            } else {
                const currentDialectsRes = await getProblemDialects(problemId);
                const currentDialects = currentDialectsRes?.data || currentDialectsRes || [];
                if (Array.isArray(currentDialects)) {
                    for (const item of currentDialects) {
                        const dialectName = typeof item === "string" ? item : (item.dialect || item.name);
                        if (dialectName && !dialects.includes(dialectName)) {
                            await updateProblemDialectStatus(problemId, dialectName, {isActive: false});
                        }
                    }
                }
            }
        }

        if (needsDeferredPublish) {
            await updateProblem(problemId, {...payload, status: "PUBLISHED"});
        }
    } catch (err) {
        if (err && typeof err === "object") {
            err.problemId = problemId;
        }
        throw err;
    }

    return {id: problemId};
};
