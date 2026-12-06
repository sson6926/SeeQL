import {useMemo, useState} from "react";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {
    addContestProblem,
    deleteContestProblem,
    updateContestProblem
} from "@services/contestService.js";
import {getAdminProblems, updateProblem} from "@services/problemService.js";
import {getTopics} from "@services/topicService.js";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const BANK_PAGE_SIZE = 10;

export const useContestProblemsManage = ({
    contest,
    contestId: propContestId,
    contestSlug,
    initialProblems = []
}) => {
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();
    const contestId = contest?.id || propContestId;

    const [rows, setRows] = useState(() => {
        const safeInitial = Array.isArray(initialProblems) ? initialProblems : [];
        return safeInitial.map((item) => {
            const problemId = item.problemId || item.id;
            const contestProblemId = item.contestProblemId || item.id;
            return {
                tempId: `saved-${contestProblemId}`,
                contestProblemId,
                problemId,
                label: item.label,
                point: item.point ?? 100,
                problem: {
                    id: problemId,
                    title: item.title,
                    difficulty: item.difficulty || "MEDIUM"
                },
                isNew: false,
                isDirty: false
            };
        });
    });

    const [bankSearch, setBankSearch] = useState("");
    const [difficultyFilter, setDifficultyFilter] = useState("ALL");
    const [topicFilter, setTopicFilter] = useState("ALL");
    const [bankPage, setBankPage] = useState(1);
    const [isSaving, setIsSaving] = useState(false);

    const {data: topicsData} = useQuery({
        queryKey: ["topics"],
        queryFn: getTopics
    });

    const topicOptions = useMemo(() => {
        const raw = Array.isArray(topicsData?.data) ? topicsData.data : (Array.isArray(topicsData) ? topicsData : []);
        return [
            {value: "ALL", label: "Tất cả chủ đề"},
            ...raw.map((t) => ({value: String(t.id), label: t.name}))
        ];
    }, [topicsData]);

    const bankQueryParams = useMemo(() => ({
        page: bankPage - 1,
        size: BANK_PAGE_SIZE,
        status: "PUBLISHED",
        ...(bankSearch.trim() ? {keyword: bankSearch.trim()} : {}),
        ...(difficultyFilter !== "ALL" ? {difficulty: difficultyFilter} : {}),
        ...(topicFilter !== "ALL" ? {topicId: Number(topicFilter)} : {})
    }), [bankPage, bankSearch, difficultyFilter, topicFilter]);

    const {data: bankData, isLoading: isBankLoading} = useQuery({
        queryKey: ["adminProblemsBank", bankQueryParams],
        queryFn: () => getAdminProblems(bankQueryParams)
    });

    const selectedProblemIdSet = useMemo(() => {
        return new Set(rows.map((r) => String(r.problemId)).filter(Boolean));
    }, [rows]);

    const getNextLabel = (currentRows) => {
        const used = new Set(currentRows.map((r) => r.label?.trim().toUpperCase()));
        for (let i = 0; i < LETTERS.length; i++) {
            if (!used.has(LETTERS[i])) return LETTERS[i];
        }
        return `P${currentRows.length + 1}`;
    };

    const handleAddProblem = (problem) => {
        if (selectedProblemIdSet.has(String(problem.id))) return;
        setRows((prev) => [
            ...prev,
            {
                tempId: `new-${Date.now()}-${problem.id}`,
                contestProblemId: null,
                problemId: problem.id,
                label: getNextLabel(prev),
                point: 100,
                problem,
                isNew: true,
                isDirty: true
            }
        ]);
    };

    const deleteMutation = useMutation({
        mutationFn: (contestProblemId) => deleteContestProblem(contestId, contestProblemId),
        onSuccess: () => {
            showSuccess("Đã gỡ bài thi khỏi kỳ thi!");
            queryClient.invalidateQueries({queryKey: ["adminContestProblems", contestId]});
            queryClient.invalidateQueries({queryKey: ["contestProblems", contestSlug]});
            queryClient.invalidateQueries({queryKey: ["contest", contestSlug]});
        },
        onError: (err) => {
            showError(err?.response?.data?.message || "Không thể gỡ bài thi đã có lượt nộp!");
        }
    });

    const handleRemoveRow = (row) => {
        if (row.isNew) {
            setRows((prev) => prev.filter((r) => r.tempId !== row.tempId));
        } else if (row.contestProblemId && contestId) {
            deleteMutation.mutate(row.contestProblemId);
            setRows((prev) => prev.filter((r) => r.tempId !== row.tempId));
        }
    };

    const handleUpdateRow = (tempId, field, value) => {
        setRows((prev) =>
            prev.map((r) => (r.tempId === tempId ? {...r, [field]: value, isDirty: true} : r))
        );
    };

    const handleMoveRow = (index, direction) => {
        const targetIndex = index + direction;
        if (targetIndex < 0 || targetIndex >= rows.length) return;
        setRows((prev) => {
            const next = [...prev];
            const temp = next[index];
            next[index] = next[targetIndex];
            next[targetIndex] = temp;
            return next.map((r) => ({...r, isDirty: true}));
        });
    };

    const handleReorder = (fromIndex, toIndex) => {
        if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0 || fromIndex >= rows.length || toIndex >= rows.length) return;
        setRows((prev) => {
            const next = [...prev];
            const [movedItem] = next.splice(fromIndex, 1);
            next.splice(toIndex, 0, movedItem);
            return next.map((r) => ({...r, isDirty: true}));
        });
    };

    const handleApplyLabelMacro = ({macroType, prefix, suffix, numberingType}) => {
        setRows((prev) =>
            prev.map((r, i) => {
                let newLabel;
                if (macroType === "ALPHA") {
                    newLabel = i < LETTERS.length ? LETTERS[i] : `P${i + 1}`;
                } else if (macroType === "NUMERIC") {
                    newLabel = String(i + 1);
                } else {
                    const seq = numberingType === "ALPHA"
                        ? (i < LETTERS.length ? LETTERS[i] : `P${i + 1}`)
                        : String(i + 1);
                    newLabel = `${prefix || ""}${seq}${suffix || ""}`;
                }
                return {...r, label: newLabel, isDirty: true};
            })
        );
        showSuccess("Đã áp dụng macro đánh nhãn thành công!");
    };

    const handleEqualizePoints = (pointValue = 100) => {
        setRows((prev) => prev.map((r) => ({...r, point: pointValue, isDirty: true})));
        showSuccess(`Đã đặt lại tất cả bài thi thành ${pointValue} điểm!`);
    };

    const pagedBankProblems = useMemo(() => {
        const pagData = bankData?.data || bankData || {};
        const content = pagData?.content || pagData?.problems;
        if (Array.isArray(content)) return content;
        if (Array.isArray(pagData)) return pagData;
        return [];
    }, [bankData]);

    const totalBankCount = bankData?.data?.totalElements ?? bankData?.totalElements ?? pagedBankProblems.length;
    const totalBankPages = bankData?.data?.totalPages ?? bankData?.totalPages ?? (Math.ceil(totalBankCount / BANK_PAGE_SIZE) || 1);

    const totalPoints = useMemo(() => {
        return rows.reduce((acc, r) => acc + (Number(r.point) || 0), 0);
    }, [rows]);

    const hasChanges = useMemo(() => {
        return rows.some((r) => r.isNew || r.isDirty);
    }, [rows]);

    const unsavedCount = useMemo(() => {
        return rows.filter((r) => r.isNew).length;
    }, [rows]);

    const handleSaveAll = async () => {
        if (!contestId) {
            showError("Không tìm thấy thông tin kỳ thi!");
            return;
        }
        if (rows.length === 0) {
            showError("Vui lòng thêm ít nhất một bài thi vào kỳ thi!");
            return;
        }
        const labels = rows.map((r) => r.label?.trim());
        if (labels.some((l) => !l)) {
            showError("Vui lòng nhập đầy đủ mã nhãn cho tất cả các bài thi!");
            return;
        }
        if (new Set(labels.map((l) => l.toUpperCase())).size !== labels.length) {
            showError("Mã nhãn bài thi không được trùng lặp trong cùng kỳ thi!");
            return;
        }
        if (rows.some((r) => r.point === "" || r.point == null || Number.isNaN(Number(r.point)) || Number(r.point) < 0)) {
            showError("Vui lòng nhập điểm hợp lệ (từ 0 trở lên) cho tất cả các bài thi!");
            return;
        }
        setIsSaving(true);
        try {
            const updatedRows = [...rows];
            for (let i = 0; i < updatedRows.length; i++) {
                const r = updatedRows[i];
                if (r.problemId && r.problem?.status && r.problem.status !== "PUBLISHED") {
                    await updateProblem(r.problemId, {status: "PUBLISHED"});
                }
                if (r.isNew) {
                    const res = await addContestProblem(contestId, {
                        problemId: Number(r.problemId),
                        label: r.label.trim(),
                        point: Number(r.point)
                    });
                    const createdId = res?.data?.id || res?.id;
                    updatedRows[i] = {
                        ...r,
                        contestProblemId: createdId || r.contestProblemId,
                        isNew: false,
                        isDirty: false
                    };
                } else if (r.contestProblemId && r.isDirty) {
                    await updateContestProblem(contestId, r.contestProblemId, {
                        label: r.label.trim(),
                        point: Number(r.point)
                    });
                    updatedRows[i] = {
                        ...r,
                        isDirty: false
                    };
                }
            }
            await queryClient.invalidateQueries({queryKey: ["adminContestProblems", contestId]});
            await queryClient.invalidateQueries({queryKey: ["contestProblems", contestSlug]});
            await queryClient.invalidateQueries({queryKey: ["contest", contestSlug]});
            showSuccess("Lưu cấu hình toàn bộ bài thi thành công!");
            setRows(updatedRows);
        } catch (err) {
            await queryClient.invalidateQueries({queryKey: ["adminContestProblems", contestId]});
            await queryClient.invalidateQueries({queryKey: ["contestProblems", contestSlug]});
            await queryClient.invalidateQueries({queryKey: ["contest", contestSlug]});
            showError(err?.response?.data?.message || "Có lỗi xảy ra khi lưu cấu hình bài thi!");
        } finally {
            setIsSaving(false);
        }
    };

    return {
        rows,
        selectedProblemIdSet,
        bankSearch,
        setBankSearch: (val) => {
            setBankSearch(val);
            setBankPage(1);
        },
        difficultyFilter,
        setDifficultyFilter: (val) => {
            setDifficultyFilter(val);
            setBankPage(1);
        },
        topicFilter,
        setTopicFilter: (val) => {
            setTopicFilter(val);
            setBankPage(1);
        },
        topicOptions,
        bankPage,
        setBankPage,
        totalBankPages,
        pagedBankProblems,
        totalBankCount,
        isBankLoading,
        totalPoints,
        hasChanges,
        unsavedCount,
        isSaving,
        handleAddProblem,
        handleRemoveRow,
        handleUpdateRow,
        handleMoveRow,
        handleReorder,
        handleApplyLabelMacro,
        handleEqualizePoints,
        handleSaveAll
    };
};
