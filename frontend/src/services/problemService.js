import {PROBLEM_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";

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
    try {
        const isNumeric = /^\d+$/.test(String(idOrSlug));
        const res = isNumeric
            ? await getProblemById(idOrSlug)
            : await getProblemBySlug(idOrSlug);
        const prob = res?.data || res;

        if (prob?.id) {
            prob.schemaSql = prob.schema || "";
            prob.solutionSql = "";

            if (Array.isArray(prob.sampleTestCases) && prob.sampleTestCases.length > 0) {
                prob.testcases = prob.sampleTestCases.map((tc, idx) => ({
                    id: String(tc.id || idx),
                    name: `Testcase ${idx + 1}`,
                    visible: true,
                    sql: tc.seed || tc.input || ""
                }));
            } else {
                prob.testcases = [];
            }

            if (includeAuthoringData) {
                try {
                    const solutionRes = await getProblemSolution(prob.id);
                    prob.solutionSql = solutionRes?.data?.sql || solutionRes?.sql || "";
                } catch {
                    prob.solutionSql = "";
                }

                try {
                    const schemasRes = await getProblemSchemas(prob.id);
                    const schemaList = schemasRes?.data || schemasRes || [];
                    if (Array.isArray(schemaList) && schemaList.length > 0) {
                        prob.schemaSql = schemaList[0].content;
                    }
                } catch {
                    // Ignore non-admin or missing schema error
                }

                try {
                    const tcRes = await getProblemTestCases(prob.id);
                    const tcList = tcRes?.data || tcRes || [];
                    if (Array.isArray(tcList) && tcList.length > 0) {
                        prob.testcases = tcList.map((tc, idx) => ({
                            id: String(tc.id || idx),
                            name: tc.name || `Testcase ${idx + 1}`,
                            visible: tc.isSample !== undefined ? tc.isSample : true,
                            sql: tc.seed || ""
                        }));
                    }
                } catch {
                    // Ignore non-admin or missing testcases error
                }
            }
        }
        return prob;
    } catch (err) {
        throw err;
    }
};

export const saveProblem = async (formData) => {
    const {
        id,
        title,
        slug,
        markdownContent,
        description,
        questionType = "QUERY",
        difficulty = "EASY",
        problemStatus = "DRAFT",
        timeLimit = 1000,
        topicIds = [],
        schemaSql = "",
        starterSql = "",
        solutionSql = "",
        testcases = []
    } = formData;

    const payload = {
        title,
        slug,
        content: markdownContent || description || "",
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

    if (Array.isArray(testcases) && testcases.length > 0) {
        for (const tc of testcases) {
            if (tc.sql && tc.sql.trim()) {
                try {
                    await addProblemTestCase(problemId, {
                        seed: tc.sql.trim(),
                        isSample: tc.visible !== undefined ? tc.visible : true
                    });
                } catch {
                    // Non-blocking testcase error
                }
            }
        }
    }

    return {id: problemId};
};
