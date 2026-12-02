import {useCallback, useState} from "react";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {runProblemCode, submitProblemCode} from "@services/submissionService.js";

export const useProblemExecution = ({problemId, selectedDialect}) => {
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();
    const [executionResult, setExecutionResult] = useState(null);

    const runMutation = useMutation({
        mutationFn: (sql) => {
            if (!problemId) throw new Error("Chưa tải được thông tin bài tập");
            return runProblemCode(problemId, {sql, dialect: selectedDialect});
        },
        onSuccess: (data) => {
            const res = data?.data || data;
            setExecutionResult(res);
        },
        onError: (err) => {
            const msg = err?.response?.data?.message || err?.message || "Có lỗi xảy ra khi thực thi câu lệnh SQL";
            setExecutionResult({
                kind: "RUN",
                status: "FAILED",
                isServerError: true,
                errorMessage: msg
            });
        }
    });

    const submitMutation = useMutation({
        mutationFn: (sql) => {
            if (!problemId) throw new Error("Chưa tải được thông tin bài tập");
            return submitProblemCode(problemId, {sql, dialect: selectedDialect});
        },
        onSuccess: (data) => {
            const res = data?.data || data;
            setExecutionResult(res);
            queryClient.invalidateQueries({queryKey: ["submissions", problemId]});
            if (res.status === "FAILED" || res.isServerError) {
                showError(res.errorMessage || "Lỗi máy chủ chấm bài! Vui lòng thử lại sau.");
            } else if (res.verdict === "ACCEPTED") {
                showSuccess("Tuyệt vời! Bạn đã vượt qua toàn bộ các bộ kiểm thử.");
            } else {
                showError(`Bài nộp chưa đạt: ${res.verdict || res.errorMessage || "Chưa đạt"}`);
            }
        },
        onError: (err) => {
            const msg = err?.response?.data?.message || err?.message || "Có lỗi xảy ra khi nộp bài chấm";
            showError(msg);
        }
    });

    const handleRunCode = useCallback((sql) => {
        if (!problemId) return;
        runMutation.mutate(sql);
    }, [problemId, runMutation]);

    const handleSubmitCode = useCallback((sql) => {
        if (!problemId) return;
        submitMutation.mutate(sql);
    }, [problemId, submitMutation]);

    const handleResetResult = useCallback(() => {
        setExecutionResult(null);
    }, []);

    return {
        result: executionResult,
        isRunning: runMutation.isPending,
        isSubmitting: submitMutation.isPending,
        onRun: handleRunCode,
        onSubmit: handleSubmitCode,
        onReset: handleResetResult
    };
};