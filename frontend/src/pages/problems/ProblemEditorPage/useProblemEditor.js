import {useCallback, useEffect, useMemo, useRef, useState} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useQuery, useQueryClient} from "@tanstack/react-query";
import {PROBLEM_STATUS} from "@constants/problemConstants.js";
import {
    getProblemDetail,
    publishProblem,
    saveProblemBasicInfo,
    saveProblemSchemaAndSolution,
    saveProblemTestCasesAndDialects
} from "@services/problemService.js";
import {getTopics} from "@services/topicService.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useLoadingBackdrop} from "@stores/useLoadingBackdropStore.js";
import {parseProblemMarkdown} from "@utils/problem/problemMarkdownParser.js";
import {getProblemEditUrl, getProblemRoutePrefix, mapProblemToFormData} from "@utils/problem/problemHelpers.js";
import {useDialog} from "@hooks/useDialog.js";
import sampleMarkdownTemplate from "@assets/files/problem-template.md?raw";
import {INITIAL_PROBLEM_FORM_DATA, problemEditorSchema, problemPublishSchema} from "./problemEditorSchema.js";

const STEP_1_FIELDS = new Set([
    "title", "slug", "topic", "topicIds", "difficulty",
    "questionType", "timeLimit", "memoryLimit", "tags",
    "markdownContent", "visibility", "problemStatus", "supportedDialects"
]);

const STEP_2_FIELDS = new Set([
    "schemaSql", "starterSql", "solutionSql",
    "schemasByDialect", "startersByDialect", "solutionsByDialect"
]);

const STEP_3_FIELDS = new Set([
    "testcases", "testcasesByDialect"
]);

const extractApiErrorMessage = (error, fallback = "Có lỗi xảy ra trong quá trình lưu bài tập") => {
    return error?.response?.data?.message || error?.message || fallback;
};

export const useProblemEditor = () => {
    const {id: rawId, slug: rawSlug} = useParams();
    const problemIdentifier = rawSlug || rawId;
    const navigate = useNavigate();
    const location = useLocation();
    const isEditMode = Boolean(problemIdentifier);
    const queryClient = useQueryClient();

    const routePrefix = getProblemRoutePrefix(location.pathname);

    const {showLoadingBackdrop, hideLoadingBackdrop} = useLoadingBackdrop();
    const {showError, showSuccess} = useAppSnackbar();

    const [activeStep, setActiveStep] = useState(1);
    const cancelDialog = useDialog();
    const uploadDialog = useDialog();
    const [formData, setFormData] = useState(INITIAL_PROBLEM_FORM_DATA);
    const [errors, setErrors] = useState({});
    const [draftProblemId, setDraftProblemId] = useState(null);
    const [isSaving, setIsSaving] = useState(false);

    const dirtyStepsRef = useRef(new Set());
    const hydratedIdentifierRef = useRef(null);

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
        queryKey: ["problem", problemIdentifier],
        queryFn: () => getProblemDetail(problemIdentifier, {includeAuthoringData: true}),
        enabled: isEditMode
    });

    const resolvedProblemId = existingProblem?.id
        || draftProblemId
        || (rawId && /^\d+$/.test(rawId) ? rawId : undefined);

    const markStepsDirty = useCallback((...steps) => {
        steps.forEach((step) => {
            if (step) dirtyStepsRef.current.add(step);
        });
    }, []);

    const markFieldDirty = useCallback((field) => {
        if (STEP_1_FIELDS.has(field)) dirtyStepsRef.current.add(1);
        if (field === "supportedDialects") dirtyStepsRef.current.add(3);
        if (STEP_2_FIELDS.has(field)) dirtyStepsRef.current.add(2);
        if (STEP_3_FIELDS.has(field)) dirtyStepsRef.current.add(3);
    }, []);

    const updateField = useCallback((field, value) => {
        markFieldDirty(field);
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
    }, [markFieldDirty]);

    const setFields = useCallback((fieldsObject) => {
        Object.keys(fieldsObject || {}).forEach(markFieldDirty);
        setFormData((prev) => ({...prev, ...fieldsObject}));
        setErrors({});
    }, [markFieldDirty]);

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
        if (existingProblem && isEditMode && hydratedIdentifierRef.current !== problemIdentifier) {
            hydratedIdentifierRef.current = problemIdentifier;
            dirtyStepsRef.current = new Set();
            const mapped = mapProblemToFormData(existingProblem);
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setFormData(mapped);
        }
    }, [existingProblem, isEditMode, problemIdentifier]);

    useEffect(() => {
        if (!isEditMode) {
            const imported = sessionStorage.getItem("imported_problem_markdown");
            if (imported) {
                const parsed = parseProblemMarkdown(imported);
                const topicBinding = matchTopics(parsed.topics);
                dirtyStepsRef.current = new Set([1, 2, 3]);
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setFormData((prev) => ({
                    ...prev,
                    ...parsed,
                    ...topicBinding,
                    markdownContent: parsed.description || "",
                    problemStatus: prev.problemStatus || PROBLEM_STATUS.DRAFT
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
                dirtyStepsRef.current = new Set([1, 2, 3]);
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

    const syncDraftCreated = useCallback((saved) => {
        if (!saved?.id) return;
        setDraftProblemId(saved.id);
        setFormData((prev) => ({
            ...prev,
            id: String(saved.id),
            slug: saved.slug || prev.slug
        }));
        if (!isEditMode && typeof window !== "undefined") {
            const editUrl = getProblemEditUrl(saved.slug || saved.id, location.pathname);
            window.history.replaceState(null, "", editUrl);
        }
        queryClient.invalidateQueries({queryKey: ["problems"]});
    }, [isEditMode, location.pathname, queryClient]);

    const persistSteps = useCallback(async (stepsToRun, snapshotData, {includeStatus = false} = {}) => {
        let currentId = resolvedProblemId || snapshotData.id;
        let currentSlug = snapshotData.slug;
        let workingData = {...snapshotData, ...(currentId ? {id: currentId} : {})};

        const shouldRunStep1 = !currentId || stepsToRun.includes(1);
        if (shouldRunStep1) {
            const saved = await saveProblemBasicInfo(workingData, {includeStatus});
            const wasNew = !currentId;
            currentId = saved.id;
            currentSlug = saved.slug || currentSlug;
            workingData = {...workingData, id: String(currentId), slug: currentSlug};
            dirtyStepsRef.current.delete(1);
            if (wasNew) {
                syncDraftCreated(saved);
            }
        }

        if (stepsToRun.includes(2)) {
            await saveProblemSchemaAndSolution(currentId, workingData);
            dirtyStepsRef.current.delete(2);
        }

        if (stepsToRun.includes(3)) {
            const synced = await saveProblemTestCasesAndDialects(currentId, workingData);
            dirtyStepsRef.current.delete(3);
            setFormData((prev) => ({
                ...prev,
                testcases: synced.testcases,
                testcasesByDialect: synced.testcasesByDialect
            }));
        }

        return {id: currentId, slug: currentSlug};
    }, [resolvedProblemId, syncDraftCreated]);

    const validateCurrentStep = useCallback(() => {
        if (activeStep === 1) {
            const step1Result = problemEditorSchema.pick({
                title: true,
                slug: true,
                difficulty: true,
                timeLimit: true,
                memoryLimit: true,
                markdownContent: true,
                supportedDialects: true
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

    const handleNextStep = useCallback(async () => {
        if (isSaving) return;
        if (!validateCurrentStep()) {
            showError("Vui lòng hoàn thành đúng các thông tin bắt buộc");
            return;
        }

        const stepsToRun = [];
        if (activeStep === 1 && (!resolvedProblemId || dirtyStepsRef.current.has(1))) {
            stepsToRun.push(1);
        } else if (activeStep === 2) {
            if (!resolvedProblemId || dirtyStepsRef.current.has(1)) stepsToRun.push(1);
            if (dirtyStepsRef.current.has(2)) stepsToRun.push(2);
        } else if (activeStep === 3) {
            if (!resolvedProblemId || dirtyStepsRef.current.has(1)) stepsToRun.push(1);
            if (dirtyStepsRef.current.has(2)) stepsToRun.push(2);
            if (dirtyStepsRef.current.has(3)) stepsToRun.push(3);
        }

        if (stepsToRun.length === 0) {
            setActiveStep((prev) => Math.min(prev + 1, 4));
            return;
        }

        setIsSaving(true);
        showLoadingBackdrop();
        try {
            await persistSteps(stepsToRun, formData, {includeStatus: false});
            setActiveStep((prev) => Math.min(prev + 1, 4));
        } catch (error) {
            showError(extractApiErrorMessage(error, "Không thể lưu bước hiện tại, vui lòng thử lại"));
        } finally {
            setIsSaving(false);
            hideLoadingBackdrop();
        }
    }, [
        activeStep,
        formData,
        hideLoadingBackdrop,
        isSaving,
        persistSteps,
        resolvedProblemId,
        showError,
        showLoadingBackdrop,
        validateCurrentStep
    ]);

    const handlePrevStep = useCallback(() => {
        if (isSaving) return;
        setActiveStep((prev) => Math.max(prev - 1, 1));
    }, [isSaving]);

    const handleStepClick = useCallback((targetStep) => {
        if (targetStep === activeStep || isSaving) return;
        if (targetStep > 1 && !resolvedProblemId) {
            showError("Vui lòng hoàn thành và nhấn Tiếp theo ở Bước 1 để lưu bản nháp trước");
            return;
        }
        setActiveStep(targetStep);
    }, [activeStep, isSaving, resolvedProblemId, showError]);

    const handleSubmit = useCallback(async (targetStatus) => {
        if (isSaving) return;

        const payloadData = {
            ...formData,
            ...(resolvedProblemId ? {id: resolvedProblemId} : {}),
            problemStatus: targetStatus
        };

        const schema = targetStatus === PROBLEM_STATUS.PUBLISHED ? problemPublishSchema : problemEditorSchema;
        const result = schema.safeParse(payloadData);
        if (!result.success) {
            const newErrors = {};
            result.error.issues.forEach((issue) => {
                if (issue.path[0] && !newErrors[issue.path[0]]) {
                    newErrors[issue.path[0]] = issue.message;
                }
            });
            setErrors(newErrors);
            showError(result.error.issues[0]?.message || "Dữ liệu bài tập chưa hợp lệ, vui lòng kiểm tra lại");
            return;
        }

        setErrors({});
        setIsSaving(true);
        showLoadingBackdrop();
        try {
            const pendingSteps = [1, 2, 3].filter((step) => dirtyStepsRef.current.has(step));

            if (targetStatus === PROBLEM_STATUS.PUBLISHED) {
                const saved = await persistSteps(pendingSteps, payloadData, {includeStatus: false});
                await publishProblem(saved.id);
            } else {
                const stepsWithStatus = pendingSteps.includes(1) || !resolvedProblemId
                    ? pendingSteps
                    : [1, ...pendingSteps];
                await persistSteps(stepsWithStatus, payloadData, {includeStatus: true});
            }

            queryClient.invalidateQueries({queryKey: ["problems"]});
            queryClient.invalidateQueries({queryKey: ["problem"]});

            if (targetStatus === PROBLEM_STATUS.DRAFT) {
                showSuccess("Lưu bản nháp thành công!");
            } else if (isEditMode) {
                showSuccess("Cập nhật bài tập thành công!");
            } else {
                showSuccess("Xuất bản bài tập thành công!");
            }
            navigate(`${routePrefix}/problems`);
        } catch (error) {
            showError(extractApiErrorMessage(error));
        } finally {
            setIsSaving(false);
            hideLoadingBackdrop();
        }
    }, [
        formData,
        hideLoadingBackdrop,
        isEditMode,
        isSaving,
        navigate,
        persistSteps,
        queryClient,
        resolvedProblemId,
        routePrefix,
        showError,
        showLoadingBackdrop,
        showSuccess
    ]);

    const handlePublish = useCallback(async () => {
        const targetStatus = isEditMode
            ? (formData.problemStatus || PROBLEM_STATUS.PUBLISHED)
            : PROBLEM_STATUS.PUBLISHED;
        await handleSubmit(targetStatus);
    }, [formData.problemStatus, handleSubmit, isEditMode]);

    const handleSaveDraft = useCallback(async () => {
        await handleSubmit(PROBLEM_STATUS.DRAFT);
    }, [handleSubmit]);

    return {
        form: {
            id: resolvedProblemId || problemIdentifier,
            isEditMode,
            formData,
            setFormData,
            errors,
            topicOptions,
            updateField,
            setFields,
            markStepsDirty
        },
        stepper: {
            activeStep,
            setActiveStep,
            isLastStep: activeStep === 4,
            onNextStep: handleNextStep,
            onPrevStep: handlePrevStep,
            onStepClick: handleStepClick
        },
        dialogs: {
            cancelDialog,
            uploadDialog
        },
        actions: {
            handleDownloadTemplate,
            handleFileSelected,
            handlePublish,
            handleSaveDraft
        }
    };
};
