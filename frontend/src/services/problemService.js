import {PROBLEM_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";
import {mapProblemTestcases} from "@utils/problem/problemHelpers.js";

export const getProblems = async (params = {}) => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.LIST, {params});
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

export const createProblem = async (formData) => {
    const {data} = await v1HttpClient.post(PROBLEM_ENDPOINTS.CREATE, formData);
    return data;
};

export const updateProblem = async (id, formData) => {
    const {data} = await v1HttpClient.patch(PROBLEM_ENDPOINTS.UPDATE(id), formData);
    return data;
};

export const deleteProblem = async (id) => {
    const {data} = await v1HttpClient.delete(PROBLEM_ENDPOINTS.DELETE(id));
    return data;
};

export const getProblemSolution = async (id) => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.SOLUTION(id));
    return data;
};

export const saveProblemSolution = async (id, sql) => {
    const {data} = await v1HttpClient.put(PROBLEM_ENDPOINTS.SOLUTION(id), {sql});
    return data;
};

export const getProblemSchemas = async (problemId) => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.SCHEMAS(problemId));
    return data;
};

export const addProblemSchema = async (problemId, {name = "schema.sql", content = ""}) => {
    const {data} = await v1HttpClient.post(PROBLEM_ENDPOINTS.SCHEMAS(problemId), {name, content});
    return data;
};

export const deleteProblemSchema = async (problemId) => {
    const {data} = await v1HttpClient.delete(PROBLEM_ENDPOINTS.DELETE_SCHEMA(problemId));
    return data;
};

export const getProblemTestCases = async (problemId) => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.TESTCASES(problemId));
    return data;
};

export const addProblemTestCase = async (problemId, {seed = "", isSample = true}) => {
    const {data} = await v1HttpClient.post(PROBLEM_ENDPOINTS.TESTCASES(problemId), {seed, isSample});
    return data;
};

export const getProblemTestCaseById = async (problemId, id) => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.TESTCASE_DETAIL(problemId, id));
    return data;
};

export const updateProblemTestCase = async (problemId, id, {seed, isSample}) => {
    const {data} = await v1HttpClient.patch(PROBLEM_ENDPOINTS.TESTCASE_DETAIL(problemId, id), {seed, isSample});
    return data;
};

export const deleteProblemTestCase = async (problemId, id) => {
    const {data} = await v1HttpClient.delete(PROBLEM_ENDPOINTS.TESTCASE_DETAIL(problemId, id));
    return data;
};

export const getProblemDetail = async (idOrSlug, {includeAuthoringData = false} = {}) => {
    const isNumeric = /^\d+$/.test(String(idOrSlug));
    const res = isNumeric ? await getProblemById(idOrSlug) : await getProblemBySlug(idOrSlug);
    const prob = res?.data || res;

    if (!prob?.id) return prob;

    const content = prob.content || "";
    prob.starterSql = prob.starterSql || prob.starter || "";
    prob.solutionSql = content.match(/```(?:sql:)?solution[^\r\n]*\r?\n([\s\S]*?)```/i)?.[1]?.trim() || "";
    prob.schemaSql = content.match(/```(?:sql:)?schema[^\r\n]*\r?\n([\s\S]*?)```/i)?.[1]?.trim() || prob.schema || "";
    prob.description = content
        ? content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "")
            .replace(/```(?:sql:)?(?:starter|solution|schema)[^\r\n]*\r?\n[\s\S]*?```/gi, "")
            .replace(/```(?:testcase|sql:testcase):?[^\r\n]*\r?\n[\s\S]*?```/gi, "")
            .replace(/##\s*(?:Cấu trúc bảng|Bộ kiểm thử).*(?:\r?\n)?/gi, "").trim()
        : "";

    const sampleCases = Array.isArray(prob.sampleTestCases) ? prob.sampleTestCases : [];
    prob.testcases = sampleCases.length > 0 ? mapProblemTestcases(sampleCases) : [];

    if (!includeAuthoringData) return prob;

    const [solRes, schemaRes, tcRes] = await Promise.allSettled([
        getProblemSolution(prob.id),
        getProblemSchemas(prob.id),
        getProblemTestCases(prob.id)
    ]);

    const solData = solRes.status === "fulfilled" ? solRes.value?.data : null;
    const schemaData = schemaRes.status === "fulfilled" ? (schemaRes.value?.data || schemaRes.value) : null;
    const tcList = tcRes.status === "fulfilled" ? (tcRes.value?.data || tcRes.value) : null;

    prob.solutionSql = (typeof solData === "string" ? solData : solData?.sql) || solRes.value?.sql || prob.solutionSql;
    prob.schemaSql = schemaData?.content || schemaData?.sql || (Array.isArray(schemaData) ? schemaData[0]?.content : "") || prob.schemaSql;
    if (Array.isArray(tcList) && tcList.length > 0) {
        prob.testcases = mapProblemTestcases(tcList);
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
        timeLimit = 1000,
        topicIds = [],
        schemaSql = "",
        solutionSql = "",
        testcases = []
    } = formData;

    const starterRegex = /```(?:sql:)?starter[^\r\n]*\r?\n[\s\S]*?```/gi;
    const content = (markdownContent || description || "").replace(starterRegex, "").trim();
    const trimmedStarter = starterSql ? starterSql.trim() : "";

    const payload = {
        title,
        slug,
        content,
        starterSql: trimmedStarter,
        starter: trimmedStarter,
        questionType,
        difficulty,
        status: problemStatus,
        timeLimit: Number(timeLimit) || 1000,
        topicIds: Array.isArray(topicIds) ? topicIds.map(Number).filter((n) => !isNaN(n)) : []
    };

    let problemId = id;
    if (problemId) {
        await updateProblem(problemId, payload);
    } else {
        const createRes = await createProblem(payload);
        const created = createRes?.data || createRes;
        problemId = created.id;
    }

    if (schemaSql && schemaSql.trim()) {
        try {
            await addProblemSchema(problemId, {name: "schema.sql", content: schemaSql.trim()});
        } catch {
            // Non-blocking schema creation error
        }
    }

    if (solutionSql && solutionSql.trim()) {
        try {
            await saveProblemSolution(problemId, solutionSql.trim());
        } catch {
            // Non-blocking solution error
        }
    }

    if (Array.isArray(testcases)) {
        let existingList = [];
        if (id) {
            try {
                const res = await getProblemTestCases(problemId);
                existingList = res?.data || res || [];
                if (!Array.isArray(existingList)) existingList = [];
            } catch {
                existingList = [];
            }
        }

        const existingMap = new Map(existingList.map((tc) => [String(tc.id), tc]));
        const currentIds = new Set(testcases.map((tc) => String(tc.id)));

        for (const [oldId] of existingMap) {
            if (!currentIds.has(oldId)) {
                try {
                    await deleteProblemTestCase(problemId, oldId);
                } catch {
                    // Ignore error
                }
            }
        }

        for (const tc of testcases) {
            if (!tc.sql || !tc.sql.trim()) continue;
            const strId = String(tc.id);
            if (existingMap.has(strId)) {
                try {
                    await updateProblemTestCase(problemId, strId, {
                        seed: tc.sql.trim(),
                        isSample: tc.visible !== undefined ? tc.visible : true
                    });
                } catch {
                    // Ignore error
                }
            } else {
                try {
                    await addProblemTestCase(problemId, {
                        seed: tc.sql.trim(),
                        isSample: tc.visible !== undefined ? tc.visible : true
                    });
                } catch {
                    // Ignore error
                }
            }
        }
    }

    return {id: problemId};
};
