import {PROBLEM_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";
import {mapProblemTestcases} from "@utils/problem/problemHelpers.js";
import {
    buildDialectJudgingDiff,
    buildProblemPayload,
    extractDialectSql,
    hasJudgingConfigChanges,
    hasMetadataChanges,
    normalizeProblemDialects,
    parseProblemContentBlocks,
    resolveDialectAuthoringState
} from "@utils/problem/problemAuthoringHelpers.js";

export {hasJudgingConfigChanges};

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

export const createProblem = async (payload) => {
    const {data} = await v1HttpClient.post(PROBLEM_ENDPOINTS.ADMIN_CREATE, payload);
    return data;
};

export const updateProblem = async (id, payload) => {
    const {data} = await v1HttpClient.patch(PROBLEM_ENDPOINTS.ADMIN_UPDATE(id), payload);
    return data;
};

export const publishProblem = async (id) => {
    const {data} = await v1HttpClient.post(PROBLEM_ENDPOINTS.ADMIN_PUBLISH(id));
    return data;
};

export const deleteProblem = async (id) => {
    const {data} = await v1HttpClient.delete(PROBLEM_ENDPOINTS.ADMIN_DELETE(id));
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

export const saveProblemJudgingConfiguration = async (problemId, dialect, configuration) => {
    const {data} = await v1HttpClient.put(
        PROBLEM_ENDPOINTS.ADMIN_JUDGING_CONFIGURATION(problemId),
        configuration,
        {params: {dialect}}
    );
    return data;
};

export const getProblemSolution = async (id, dialect = "MYSQL") => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.ADMIN_SOLUTION(id), {params: {dialect}});
    return data;
};

export const getProblemSchemas = async (problemId, dialect = "MYSQL") => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.ADMIN_SCHEMA(problemId), {params: {dialect}});
    return data;
};

export const getProblemTestCases = async (problemId, dialect = "MYSQL") => {
    const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.ADMIN_TESTCASES(problemId), {params: {dialect}});
    return data;
};

const fetchBaseProblem = async (idOrSlug, includeAuthoringData) => {
    const isNumeric = /^\d+$/.test(String(idOrSlug));
    if (includeAuthoringData) {
        try {
            const adminRes = isNumeric
                ? await getAdminProblemById(idOrSlug)
                : await getAdminProblemBySlug(idOrSlug);
            const adminProblem = adminRes?.data || adminRes;
            if (adminProblem?.id) return adminProblem;
        } catch {
            // Fall back to public detail when admin endpoint is unavailable to the viewer.
        }
    }
    const publicRes = isNumeric
        ? await getProblemById(idOrSlug)
        : await getProblemBySlug(idOrSlug);
    return publicRes?.data || publicRes;
};

const fetchAuthoringDataByDialect = async (problemId, dialects) => {
    const schemasByDialect = {};
    const solutionsByDialect = {};
    const testcasesByDialect = {};

    await Promise.allSettled(
        dialects.map(async (dialect) => {
            const [solRes, schemaRes, tcRes] = await Promise.allSettled([
                getProblemSolution(problemId, dialect),
                getProblemSchemas(problemId, dialect),
                getProblemTestCases(problemId, dialect)
            ]);

            if (solRes.status === "fulfilled") {
                const sql = extractDialectSql(solRes.value, "sql");
                if (sql) solutionsByDialect[dialect] = sql;
            }
            if (schemaRes.status === "fulfilled") {
                const schema = extractDialectSql(schemaRes.value, "schemaContent");
                if (schema) schemasByDialect[dialect] = schema;
            }
            if (tcRes.status === "fulfilled") {
                const list = tcRes.value?.data || tcRes.value;
                if (Array.isArray(list) && list.length > 0) {
                    testcasesByDialect[dialect] = mapProblemTestcases(list);
                }
            }
        })
    );

    return {schemasByDialect, solutionsByDialect, testcasesByDialect};
};

export const getProblemDetail = async (idOrSlug, {includeAuthoringData = false} = {}) => {
    const rawProblem = await fetchBaseProblem(idOrSlug, includeAuthoringData);
    if (!rawProblem?.id) return rawProblem;

    const contentParts = parseProblemContentBlocks(rawProblem);
    const {allKnownDialects, supportedDialects, dialectStatusMap} = normalizeProblemDialects(rawProblem);
    const baseDetail = {
        ...rawProblem,
        ...contentParts,
        supportedDialects,
        dialectStatusMap
    };

    if (!includeAuthoringData) return baseDetail;

    const authoring = await fetchAuthoringDataByDialect(rawProblem.id, allKnownDialects);
    const primaryDialect = supportedDialects[0] || "MYSQL";

    return {
        ...baseDetail,
        ...authoring,
        solutionSql: authoring.solutionsByDialect[primaryDialect] || baseDetail.solutionSql,
        schemaSql: authoring.schemasByDialect[primaryDialect] || baseDetail.schemaSql,
        testcases: authoring.testcasesByDialect[primaryDialect]?.length > 0
            ? authoring.testcasesByDialect[primaryDialect]
            : baseDetail.testcases
    };
};

const deactivateRemovedDialects = async (problemId, activeDialects, initialSnapshot) => {
    let removedAny = false;
    if (initialSnapshot?.dialectStatusMap) {
        for (const [dialectName, isActive] of Object.entries(initialSnapshot.dialectStatusMap)) {
            if (isActive && !activeDialects.includes(dialectName)) {
                removedAny = true;
                await updateProblemDialectStatus(problemId, dialectName, {isActive: false});
            }
        }
        return removedAny;
    }

    const res = await getProblemDialects(problemId);
    const list = res?.data || res || [];
    if (Array.isArray(list)) {
        for (const item of list) {
            const dialectName = typeof item === "string" ? item : (item.dialect || item.name);
            if (dialectName && item?.isActive !== false && !activeDialects.includes(dialectName)) {
                removedAny = true;
                await updateProblemDialectStatus(problemId, dialectName, {isActive: false});
            }
        }
    }
    return removedAny;
};

export const saveProblem = async (formData) => {
    const {id, initialSnapshot = null} = formData;
    const {dialects, byDialect} = resolveDialectAuthoringState(formData);
    const payload = buildProblemPayload(formData);
    const wasPublished = initialSnapshot?.problemStatus === "PUBLISHED";
    const judgingParamsChanged = !initialSnapshot
        || (initialSnapshot.questionType || "QUERY") !== payload.questionType
        || (Number(initialSnapshot.timeLimit) || 1000) !== payload.timeLimit;

    let problemId = id;
    let savedSlug = payload.slug;

    if (problemId) {
        if (hasMetadataChanges(payload, initialSnapshot)) {
            const updateRes = await updateProblem(problemId, payload);
            savedSlug = updateRes?.data?.slug || updateRes?.slug || savedSlug;
        }
    } else {
        const createRes = await createProblem({...payload, status: "DRAFT"});
        const created = createRes?.data || createRes;
        problemId = created.id;
        savedSlug = created.slug || savedSlug;
    }

    let judgingConfigChanged = judgingParamsChanged;

    try {
        for (const dialect of dialects) {
            const {schema, solution, testcases} = byDialect[dialect];
            let existingTestCases = initialSnapshot?.testcasesByDialect?.[dialect];
            if (!Array.isArray(existingTestCases)) {
                const res = id ? await getProblemTestCases(problemId, dialect) : [];
                existingTestCases = res?.data || res || [];
            }

            const {configuration, hasChanges} = buildDialectJudgingDiff({
                dialect,
                schema,
                solution,
                testcases,
                initialSnapshot,
                existingTestCases
            });

            if (hasChanges) {
                judgingConfigChanged = true;
                await saveProblemJudgingConfiguration(problemId, dialect, configuration);
            }

            if (!initialSnapshot || initialSnapshot.dialectStatusMap?.[dialect] !== true) {
                judgingConfigChanged = true;
                await updateProblemDialectStatus(problemId, dialect, {isActive: true});
            }
        }

        if (id) {
            const deactivated = await deactivateRemovedDialects(problemId, dialects, initialSnapshot);
            judgingConfigChanged ||= deactivated;
        }
    } catch (err) {
        if (err && typeof err === "object") {
            err.problemId = problemId;
        }
        throw err;
    }

    const demotedToDraft = Boolean(id && wasPublished && judgingConfigChanged);
    const finalStatus = id
        ? (wasPublished ? (demotedToDraft ? "DRAFT" : "PUBLISHED") : (initialSnapshot?.problemStatus || "DRAFT"))
        : "DRAFT";

    return {
        id: problemId,
        slug: savedSlug,
        status: finalStatus,
        demotedToDraft
    };
};
