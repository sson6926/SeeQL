import {convertQuerySql, convertSchemaSql, convertTestCaseSql, parseTablesFromSql} from "@utils/problem/sqlGeneratorHelpers.js";
import {parseSqlInsertToTables} from "@utils/problem/sqlInsertParser.js";

export const buildRowsByTableFromSql = (schemaTables = [], insertSql = "") => {
    const parsedInsertTables = parseSqlInsertToTables(insertSql);
    const insertMap = new Map(
        parsedInsertTables.map((t) => [t.tableName.toLowerCase(), t])
    );

    const nextMap = {};
    schemaTables.forEach((schemaTable) => {
        const key = schemaTable.name;
        const matched = insertMap.get(key.toLowerCase());
        if (matched && Array.isArray(matched.rows) && matched.rows.length > 0) {
            nextMap[key] = matched.rows.map((rowArr) => {
                const rowObj = {};
                schemaTable.columns.forEach((col, colIdx) => {
                    const matchedColIdx = matched.columns.findIndex(
                        (c) => c.toLowerCase() === col.name.toLowerCase()
                    );
                    const targetIdx = matchedColIdx !== -1 ? matchedColIdx : colIdx;
                    const rawVal = rowArr[targetIdx];
                    rowObj[col.name] = rawVal !== undefined && rawVal !== "NULL" ? rawVal : "";
                });
                return rowObj;
            });
        } else {
            const emptyRow = {};
            schemaTable.columns.forEach((col) => {
                emptyRow[col.name] = "";
            });
            nextMap[key] = [emptyRow];
        }
    });
    return nextMap;
};

export const updateDialectMapState = (prev, mapKey, singleKey, primaryDialect, targetDialect, val) => {
    const currentMap = prev[mapKey] || {};
    const baseMap = {
        ...currentMap,
        ...(currentMap[primaryDialect] === undefined && prev[singleKey] ? {[primaryDialect]: prev[singleKey]} : {})
    };
    return {
        ...prev,
        [mapKey]: {...baseMap, [targetDialect]: val},
        ...(targetDialect === primaryDialect ? {[singleKey]: val} : {})
    };
};

export const buildSyncedDialectState = (prev, supportedDialects, primaryDialect) => {
    const schemasMap = prev.schemasByDialect || {};
    const startersMap = prev.startersByDialect || {};
    const solutionsMap = prev.solutionsByDialect || {};
    const testcasesMap = prev.testcasesByDialect || {};

    const getSchemaFor = (d) => (schemasMap[d] !== undefined ? schemasMap[d] : (d === primaryDialect ? prev.schemaSql : "")) || "";
    const getStarterFor = (d) => (startersMap[d] !== undefined ? startersMap[d] : (d === primaryDialect ? prev.starterSql : "")) || "";
    const getSolutionFor = (d) => (solutionsMap[d] !== undefined ? solutionsMap[d] : (d === primaryDialect ? prev.solutionSql : "")) || "";
    const getCasesFor = (d) => {
        const list = testcasesMap[d];
        if (Array.isArray(list) && list.length > 0) return list;
        if (d === primaryDialect && Array.isArray(prev.testcases) && prev.testcases.length > 0) {
            return prev.testcases;
        }
        return [];
    };

    const schemaSourceDialect = supportedDialects.find((d) => getSchemaFor(d).trim()) || primaryDialect;
    const starterSourceDialect = supportedDialects.find((d) => getStarterFor(d).trim()) || primaryDialect;
    const solutionSourceDialect = supportedDialects.find((d) => getSolutionFor(d).trim()) || primaryDialect;
    const casesSourceDialect = supportedDialects.find((d) => getCasesFor(d).some((tc) => tc.sql?.trim()))
        || supportedDialects.find((d) => getCasesFor(d).length > 0)
        || primaryDialect;

    const sourceSchema = getSchemaFor(schemaSourceDialect);
    const sourceStarter = getStarterFor(starterSourceDialect);
    const sourceSolution = getSolutionFor(solutionSourceDialect);
    const sourceCases = getCasesFor(casesSourceDialect);
    const parsedTables = parseTablesFromSql(sourceSchema);

    const nextSchemas = {...schemasMap};
    const nextStarters = {...startersMap};
    const nextSolutions = {...solutionsMap};
    const nextCases = {...testcasesMap};

    supportedDialects.forEach((d) => {
        if (sourceSchema.trim()) {
            nextSchemas[d] = d === schemaSourceDialect ? sourceSchema : convertSchemaSql(sourceSchema, d);
        }
        if (sourceStarter.trim()) {
            nextStarters[d] = d === starterSourceDialect ? sourceStarter : convertQuerySql(sourceStarter, d);
        }
        if (sourceSolution.trim()) {
            nextSolutions[d] = d === solutionSourceDialect ? sourceSolution : convertQuerySql(sourceSolution, d);
        }
        if (sourceCases.length > 0) {
            nextCases[d] = d === casesSourceDialect
                ? sourceCases
                : sourceCases.map((tc, idx) => ({
                    ...tc,
                    id: `${Date.now()}_${d}_${idx}`,
                    sql: convertTestCaseSql(tc.sql, d, parsedTables)
                }));
        }
    });

    return {
        ...prev,
        schemasByDialect: nextSchemas,
        startersByDialect: nextStarters,
        solutionsByDialect: nextSolutions,
        testcasesByDialect: nextCases,
        schemaSql: nextSchemas[primaryDialect] ?? prev.schemaSql,
        starterSql: nextStarters[primaryDialect] ?? prev.starterSql,
        solutionSql: nextSolutions[primaryDialect] ?? prev.solutionSql,
        testcases: nextCases[primaryDialect] ?? prev.testcases
    };
};
