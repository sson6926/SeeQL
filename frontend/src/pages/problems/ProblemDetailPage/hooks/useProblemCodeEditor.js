import {useCallback, useMemo, useState} from "react";

export const useProblemCodeEditor = ({problem, problemIdentifier}) => {
    const supportedDialects = useMemo(() => {
        if (Array.isArray(problem?.supportedDialects)) return problem.supportedDialects;
        return [];
    }, [problem]);

    const [userSelectedDialect, setUserSelectedDialect] = useState(null);
    const selectedDialect = userSelectedDialect && supportedDialects.includes(userSelectedDialect)
        ? userSelectedDialect
        : (supportedDialects[0] || "");

    const [customSqlMap, setCustomSqlMap] = useState({});
    const problemKey = problem?.id || problemIdentifier || "default";
    const dialectKey = `${problemKey}_${selectedDialect}`;
    const starterForDialect = problem?.startersByDialect?.[selectedDialect]
        || (selectedDialect === supportedDialects[0] ? problem?.starterSql : "")
        || problem?.starterSql
        || "SELECT * FROM ";
    const userSql = customSqlMap[dialectKey] ?? starterForDialect;

    const setUserSql = useCallback((newSql) => {
        setCustomSqlMap((prev) => ({...prev, [`${problemKey}_${selectedDialect}`]: newSql}));
    }, [problemKey, selectedDialect]);

    const resetSql = useCallback(() => {
        setCustomSqlMap((prev) => ({
            ...prev,
            [problemKey]: problem?.starterSql || "SELECT * FROM ",
            [`${problemKey}_${selectedDialect}`]: starterForDialect
        }));
    }, [problem?.starterSql, problemKey, selectedDialect, starterForDialect]);

    return {
        sql: userSql,
        setSql: setUserSql,
        dialect: selectedDialect,
        setDialect: setUserSelectedDialect,
        supportedDialects,
        resetSql
    };
};