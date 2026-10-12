import {useCallback, useEffect, useMemo, useState} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {PROBLEM_STATUS} from "@constants/problemConstants.js";
import {getProblemDetail, saveProblem} from "@services/problemService.js";
import {getTopics} from "@services/topicService.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useLoadingBackdrop} from "@stores/useLoadingBackdropStore.js";
import {parseProblemMarkdown} from "@utils/problem/problemMarkdownParser.js";
import {getProblemRoutePrefix} from "@utils/problem/problemHelpers.js";
import {useDialog} from "@hooks/useDialog.js";
import sampleMarkdownTemplate from "@assets/files/problem-template.md?raw";
import {INITIAL_PROBLEM_FORM_DATA, problemEditorSchema} from "./problemEditorSchema.js";

export const useProblemEditor = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const isEditMode = Boolean(id);
    const queryClient = useQueryClient();

    const routePrefix = getProblemRoutePrefix(location.pathname);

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

    const {data: existingProblem} = useQuery({
        queryKey: ["problem", id],
        queryFn: () => getProblemDetail(id, {includeAuthoringData: true}),
        enabled: isEditMode
    });

    const saveMutation = useMutation({
        mutationFn: saveProblem,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["problems"]});
            queryClient.invalidateQueries({queryKey: ["problem", id]});
            showSuccess(isEditMode ? "Cập nhật bài tập thành công!" : "Xuất bản bài tập thành công!");
            navigate(`${routePrefix}/problems`);
        },
        onError: () => {
            showError("Có lỗi xảy ra trong quá trình lưu bài tập");
        },
        onSettled: () => {
            hideLoadingBackdrop();
        }
    });

    const updateField = useCallback((field, value) => {
        setFormData((prev) => ({...prev, [field]: value}));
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
        const matched = [];
        parsedTopics.forEach((pt) => {
            const found = rawTopics.find((rt) => rt.name.toLowerCase() === pt.toLowerCase());
            if (found) matched.push(found.id);
        });
        if (matched.length > 0) {
            return {topic: String(matched[0]), topicIds: matched};
        }
        return {topic: String(rawTopics[0].id), topicIds: [rawTopics[0].id]};
    }, [rawTopics]);

    useEffect(() => {
        if (existingProblem && isEditMode) {
            const mapped = {
                title: existingProblem.title || "",
                slug: existingProblem.slug || "",
                topic: existingProblem.topics?.[0]?.id ? String(existingProblem.topics[0].id) : "",
                topicIds: existingProblem.topics?.map((t) => t.id) || [],
                difficulty: existingProblem.difficulty || "EASY",
                questionType: existingProblem.questionType || "QUERY",
                problemStatus: existingProblem.status || PROBLEM_STATUS.PUBLISHED,
                timeLimit: existingProblem.timeLimit || 1000,
                memoryLimit: existingProblem.memoryLimit || 256,
                tags: existingProblem.topics?.map((t) => t.name).join(", ") || "",
                markdownContent: existingProblem.content || existingProblem.description || existingProblem.markdownContent || "",
                starterSql: existingProblem.starterSql || "",
                solutionSql: existingProblem.solutionSql || "",
                schemaSql: existingProblem.schemaSql || "",
                testcases: existingProblem.testcases?.map((tc, idx) => ({
                    id: tc.id || idx,
                    name: tc.name || `Testcase ${idx + 1}`,
                    sql: tc.sql || tc.input || "",
                    visible: tc.visible !== undefined ? tc.visible : !tc.isHidden
                })) || []
            };
            setFormData(mapped);
        }
    }, [existingProblem, isEditMode]);

    useEffect(() => {
        if (!isEditMode) {
            const imported = sessionStorage.getItem("imported_problem_markdown");
            if (imported) {
                const parsed = parseProblemMarkdown(imported);
                const topicBinding = matchTopics(parsed.topics);
                setFormData((prev) => ({
                    ...prev,
                    ...parsed,
                    ...topicBinding,
                    markdownContent: parsed.description || "",
                    problemStatus: prev.problemStatus || PROBLEM_STATUS.PUBLISHED
                }));
                sessionStorage.removeItem("imported_problem_markdown");
                showSuccess("Đã tự động điền thông tin và liên kết chủ đề từ file Markdown!");
            }
        }
    }, [isEditMode, matchTopics, showSuccess]);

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
                uploadDialog.closeDialog();
                showSuccess("Nhập dữ liệu và liên kết chủ đề thành công!");
            }
        };
        reader.readAsText(file);
    }, [matchTopics, showSuccess, uploadDialog]);

    const validateCurrentStep = useCallback(() => {
        if (activeStep === 1) {
            const step1Result = problemEditorSchema.pick({
                title: true,
                slug: true,
                difficulty: true,
                timeLimit: true,
                memoryLimit: true,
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
            ...(isEditMode ? {id} : {}),
            ...formData,
            problemStatus: status
        });
    }, [formData, id, isEditMode, saveMutation, showError, showLoadingBackdrop]);

    const handleSaveDraft = useCallback(async () => {
        await handlePublish(PROBLEM_STATUS.DRAFT);
    }, [handlePublish]);

    return {
        form: {
            id,
            isEditMode,
            formData,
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
            handlePublish: () => handlePublish(formData.problemStatus || PROBLEM_STATUS.PUBLISHED),
            handleSaveDraft
        }
    };
};
