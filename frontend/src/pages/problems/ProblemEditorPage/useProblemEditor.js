import {useCallback, useEffect, useMemo, useState} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {PROBLEM_STATUS} from "@constants/problemConstants.js";
import {getProblemDetail, saveProblem} from "@services/problemService.js";
import {getTopics} from "@services/topicService.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useLoadingBackdrop} from "@stores/useLoadingBackdropStore.js";
import {parseProblemMarkdown} from "@utils/problem/problemMarkdownParser.js";
import {getProblemRoutePrefix, mapProblemToFormData} from "@utils/problem/problemHelpers.js";
import {useDialog} from "@hooks/useDialog.js";
import {useProblemPermission} from "@pages/problems/hooks/useProblemPermission.js";
import sampleMarkdownTemplate from "@assets/files/problem-template.md?raw";
import {INITIAL_PROBLEM_FORM_DATA, problemEditorSchema} from "./problemEditorSchema.js";

export const useProblemEditor = () => {
    const {id: rawId, slug: rawSlug} = useParams();
    const problemIdentifier = rawSlug || rawId;
    const navigate = useNavigate();
    const location = useLocation();
    const isEditMode = Boolean(problemIdentifier);
    const queryClient = useQueryClient();

    const routePrefix = getProblemRoutePrefix(location.pathname);
    const {canCreate, canEdit} = useProblemPermission();

    const {showLoadingBackdrop, hideLoadingBackdrop} = useLoadingBackdrop();
    const {showError, showSuccess} = useAppSnackbar();

    const [activeStep, setActiveStep] = useState(1);
    const cancelDialog = useDialog();
    const uploadDialog = useDialog();
    const [formData, setFormData] = useState(INITIAL_PROBLEM_FORM_DATA);
    const [errors, setErrors] = useState({});

    const {data: topicsData} = useQuery({
        queryKey: ["topics"],
        queryFn: getTopics
    });

    const rawTopics = useMemo(() => {
        if (Array.isArray(topicsData)) return topicsData;
        if (Array.isArray(topicsData?.data)) return topicsData.data;
        return [];
    }, [topicsData]);

    const topicOptions = useMemo(() => {
        const base = [{value: "", label: "Chọn chủ đề"}];
        rawTopics.forEach((t) => {
            base.push({value: String(t.id), label: t.name});
        });
        return base;
    }, [rawTopics]);

    const {data: problemDetail} = useQuery({
        queryKey: ["problem", problemIdentifier, true],
        queryFn: () => getProblemDetail(problemIdentifier, {includeAuthoringData: true}),
        enabled: isEditMode,
        staleTime: 0,
        refetchOnMount: "always"
    });

    const [createdProblemId, setCreatedProblemId] = useState(null);
    const [initialSnapshot, setInitialSnapshot] = useState(null);
    const [pendingImportedTopics, setPendingImportedTopics] = useState(null);
    const resolvedProblemId = problemDetail?.id || createdProblemId || (rawId && /^\d+$/.test(rawId) ? rawId : undefined);

    const saveMutation = useMutation({
        mutationFn: saveProblem,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["problems"]});
            queryClient.invalidateQueries({queryKey: ["problem", problemIdentifier]});
            showSuccess(isEditMode ? "Cập nhật bài tập thành công!" : "Xuất bản bài tập thành công!");
            navigate(`${routePrefix}/problems`);
        },
        onError: (err) => {
            if (err?.problemId && !createdProblemId) {
                setCreatedProblemId(err.problemId);
            }
            showError(err?.response?.data?.message || "Có lỗi xảy ra trong quá trình lưu bài tập");
        },
        onSettled: () => {
            hideLoadingBackdrop();
        }
    });

    const updateField = useCallback((field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: typeof value === "function" ? value(prev[field], prev) : value
        }));
        setErrors((prev) => {
            if (prev[field]) {
                const next = {...prev};
                delete next[field];
                return next;
            }
            return prev;
        });
    }, []);

    const setFields = useCallback((fieldsObject) => {
        setFormData((prev) => ({...prev, ...fieldsObject}));
        setErrors({});
    }, []);

    const matchTopics = useCallback((parsedTopics = []) => {
        if (!parsedTopics || parsedTopics.length === 0 || rawTopics.length === 0) return {topic: "", topicIds: []};
        const normalizeTopicKey = (val) => String(val || "").trim().toLowerCase().replace(/[\s_-]+/g, "");
        const matched = [];
        parsedTopics.forEach((pt) => {
            const targetKey = normalizeTopicKey(pt);
            const found = rawTopics.find((rt) => normalizeTopicKey(rt.name) === targetKey);
            if (found && !matched.includes(found.id)) {
                matched.push(found.id);
            }
        });
        if (matched.length > 0) {
            return {topic: String(matched[0]), topicIds: matched};
        }
        return {topic: String(rawTopics[0].id), topicIds: [rawTopics[0].id]};
    }, [rawTopics]);

    const [loadedProblemKey, setLoadedProblemKey] = useState(null);

    useEffect(() => {
        if (!isEditMode && !canCreate) {
            showError("Bạn không có quyền tạo bài tập mới!");
            navigate(`${routePrefix}/problems`);
        }
    }, [canCreate, isEditMode, navigate, routePrefix, showError]);

    useEffect(() => {
        if (isEditMode && problemDetail) {
            const currentKey = String(problemDetail.id || problemDetail.slug || problemIdentifier);
            if (loadedProblemKey === currentKey) {
                return;
            }
            if (!canEdit(problemDetail)) {
                showError("Bạn không có quyền chỉnh sửa bài tập này!");
                navigate(`${routePrefix}/problems`);
                return;
            }
            const mapped = mapProblemToFormData(problemDetail);
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setFormData(mapped);
            setInitialSnapshot(mapped);
            setLoadedProblemKey(currentKey);
        }
    }, [canEdit, isEditMode, loadedProblemKey, navigate, problemDetail, problemIdentifier, routePrefix, showError]);

    useEffect(() => {
        if (!isEditMode) {
            const imported = sessionStorage.getItem("imported_problem_markdown");
            if (imported) {
                const parsed = parseProblemMarkdown(imported);
                const topicBinding = matchTopics(parsed.topics);
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setFormData((prev) => ({
                    ...prev,
                    ...parsed,
                    ...topicBinding,
                    markdownContent: parsed.description || "",
                    problemStatus: prev.problemStatus || PROBLEM_STATUS.DRAFT
                }));
                if (rawTopics.length === 0 && parsed.topics?.length > 0) {
                    setPendingImportedTopics(parsed.topics);
                }
                sessionStorage.removeItem("imported_problem_markdown");
                showSuccess("Đã tự động điền thông tin và liên kết chủ đề từ file Markdown!");
            }
        }
    }, [isEditMode, matchTopics, rawTopics.length, showSuccess]);

    useEffect(() => {
        if (pendingImportedTopics && rawTopics.length > 0) {
            const topicBinding = matchTopics(pendingImportedTopics);
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setFormData((prev) => ({
                ...prev,
                ...topicBinding
            }));
            setPendingImportedTopics(null);
        }
    }, [matchTopics, pendingImportedTopics, rawTopics.length]);

    const handleDownloadTemplate = useCallback(() => {
        const blob = new Blob([sampleMarkdownTemplate], {type: "text/markdown;charset=utf-8"});
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "problem-template.md";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }, []);

    const handleFileSelected = useCallback((file) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            const content = event.target?.result;
            if (typeof content === "string") {
                const parsed = parseProblemMarkdown(content);
                const topicBinding = matchTopics(parsed.topics);
                setFormData((prev) => ({
                    ...prev,
                    ...parsed,
                    ...topicBinding,
                    markdownContent: parsed.description || ""
                }));
                if (rawTopics.length === 0 && parsed.topics?.length > 0) {
                    setPendingImportedTopics(parsed.topics);
                }
                uploadDialog.closeDialog();
                showSuccess("Nhập dữ liệu và liên kết chủ đề thành công!");
            }
        };
        reader.readAsText(file);
    }, [matchTopics, rawTopics.length, showSuccess, uploadDialog]);

    const validateCurrentStep = useCallback(() => {
        if (activeStep === 1) {
            const step1Result = problemEditorSchema.pick({
                title: true,
                slug: true,
                difficulty: true,
                timeLimit: true,
                markdownContent: true
            }).safeParse(formData);

            if (!step1Result.success) {
                const newErrors = {};
                step1Result.error.issues.forEach((issue) => {
                    newErrors[issue.path[0]] = issue.message;
                });
                setErrors(newErrors);
                return false;
            }
        }

        if (activeStep === 2) {
            const step2Result = problemEditorSchema.pick({
                schemaSql: true,
                starterSql: true,
                solutionSql: true
            }).safeParse(formData);

            if (!step2Result.success) {
                const newErrors = {};
                step2Result.error.issues.forEach((issue) => {
                    newErrors[issue.path[0]] = issue.message;
                });
                setErrors(newErrors);
                return false;
            }
        }

        if (activeStep === 3) {
            const step3Result = problemEditorSchema.pick({
                testcases: true
            }).safeParse(formData);

            if (!step3Result.success) {
                const newErrors = {};
                step3Result.error.issues.forEach((issue) => {
                    newErrors[issue.path[0]] = issue.message;
                });
                setErrors(newErrors);
                return false;
            }
        }

        setErrors({});
        return true;
    }, [activeStep, formData]);

    const handleNextStep = useCallback(() => {
        if (!validateCurrentStep()) {
            showError("Vui lòng hoàn thành đúng các thông tin bắt buộc");
            return;
        }
        setActiveStep((prev) => Math.min(prev + 1, 4));
    }, [showError, validateCurrentStep]);

    const handlePrevStep = useCallback(() => {
        setActiveStep((prev) => Math.max(prev - 1, 1));
    }, []);

    const handlePublish = useCallback(async (status = PROBLEM_STATUS.PUBLISHED) => {
        if (saveMutation.isPending) return;

        const result = problemEditorSchema.safeParse({...formData, problemStatus: status});
        if (!result.success) {
            const newErrors = {};
            result.error.issues.forEach((issue) => {
                if (issue.path[0]) {
                    newErrors[issue.path[0]] = issue.message;
                }
            });
            setErrors(newErrors);
            showError("Dữ liệu bài tập chưa hợp lệ, vui lòng kiểm tra lại");
            return;
        }

        showLoadingBackdrop();
        saveMutation.mutate({
            ...(resolvedProblemId ? {id: resolvedProblemId} : {}),
            ...formData,
            problemStatus: status,
            initialSnapshot
        });
    }, [formData, initialSnapshot, resolvedProblemId, saveMutation, showError, showLoadingBackdrop]);

    const handleSaveDraft = useCallback(async () => {
        await handlePublish(PROBLEM_STATUS.DRAFT);
    }, [handlePublish]);

    return {
        form: {
            id: resolvedProblemId || problemIdentifier,
            isEditMode,
            formData,
            savedTestcasesByDialect: problemDetail?.testcasesByDialect,
            setFormData,
            errors,
            topicOptions,
            updateField,
            setFields
        },
        stepper: {
            activeStep,
            setActiveStep,
            isLastStep: activeStep === 4,
            onNextStep: handleNextStep,
            onPrevStep: handlePrevStep
        },
        dialogs: {
            cancelDialog,
            uploadDialog
        },
        actions: {
            handleDownloadTemplate,
            handleFileSelected,
            handlePublish: () => handlePublish(PROBLEM_STATUS.PUBLISHED),
            handleSaveDraft
        }
    };
};
