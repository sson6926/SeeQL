import {Suspense, useMemo, useState} from "react";
import {useLocation} from "react-router-dom";
import {Box} from "@mui/material";
import {AVAILABLE_DIALECTS} from "@constants/problemConstants.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {StepCardGroup} from "@ui/card/StepCardItem.jsx";
import {getProblemDetailUrl, getProblemRoutePrefix} from "@utils/problem/problemHelpers.js";
import {convertQuerySql, convertSchemaSql, convertTestCaseSql, parseTablesFromSql} from "@utils/problem/sqlGeneratorHelpers.js";
import {PROBLEM_CREATION_STEPS} from "@pages/sample/data/problem/mockProblemEditorConfig.js";
import {useProblemEditor} from "./useProblemEditor.js";
import {ProblemEditorHeader} from "./components/ProblemEditorHeader.jsx";
import {ProblemEditorFooter} from "./components/ProblemEditorFooter.jsx";
import {ProblemBasicInfoStep} from "./components/ProblemBasicInfoStep.jsx";
import {ProblemSchemaStep} from "./components/ProblemSchemaStep.jsx";
import {ProblemTestCaseStep} from "./components/ProblemTestCaseStep.jsx";
import {ProblemPreviewStep} from "./components/ProblemPreviewStep.jsx";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {lazyNamed} from "@utils/routing/lazyNamed.js";

const CancelConfirmDialog = lazyNamed(() => import("@ui/modal/CancelConfirmDialog.jsx"), "CancelConfirmDialog");
const FileUploadDialog = lazyNamed(() => import("@ui/modal/FileUploadDialog.jsx"), "FileUploadDialog");

export const ProblemEditorPage = () => {
    const location = useLocation();
    const {showSuccess, showWarning} = useAppSnackbar();
    const {form, stepper, dialogs, actions} = useProblemEditor();
    const {id, isEditMode, formData, setFormData, errors, updateField} = form;
    const {activeStep, setActiveStep, isLastStep, onNextStep, onPrevStep} = stepper;

    useDocumentTitle(isEditMode ? "Chỉnh sửa bài tập" : "Tạo bài tập");

    const cancelRedirectUrl = useMemo(() => {
        const prefix = getProblemRoutePrefix(location.pathname);
        return isEditMode ? getProblemDetailUrl(formData.slug || id, location.pathname) : `${prefix}/problems`;
    }, [formData.slug, id, isEditMode, location.pathname]);

    const supportedDialects = Array.isArray(formData.supportedDialects) && formData.supportedDialects.length > 0
        ? formData.supportedDialects
        : ["MYSQL"];
    const primaryDialect = supportedDialects[0] || "MYSQL";

    const getDialectLabel = (d) => {
        return AVAILABLE_DIALECTS.find((item) => item.value === d)?.label || d;
    };

    const [syncSignal, setSyncSignal] = useState(0);

    const handleSyncAllFromSourceDialect = () => {
        const schemasMap = formData.schemasByDialect || {};
        const startersMap = formData.startersByDialect || {};
        const solutionsMap = formData.solutionsByDialect || {};
        const testcasesMap = formData.testcasesByDialect || {};

        const getSchemaFor = (d) => (schemasMap[d] !== undefined ? schemasMap[d] : (d === primaryDialect ? formData.schemaSql : "")) || "";
        const getStarterFor = (d) => (startersMap[d] !== undefined ? startersMap[d] : (d === primaryDialect ? formData.starterSql : "")) || "";
        const getSolutionFor = (d) => (solutionsMap[d] !== undefined ? solutionsMap[d] : (d === primaryDialect ? formData.solutionSql : "")) || "";
        const getCasesFor = (d) => {
            const list = testcasesMap[d];
            if (Array.isArray(list) && list.length > 0) return list;
            if (d === primaryDialect && Array.isArray(formData.testcases) && formData.testcases.length > 0) {
                return formData.testcases;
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

        setFormData((prev) => ({
            ...prev,
            schemasByDialect: nextSchemas,
            startersByDialect: nextStarters,
            solutionsByDialect: nextSolutions,
            testcasesByDialect: nextCases,
            schemaSql: nextSchemas[primaryDialect] ?? prev.schemaSql,
            starterSql: nextStarters[primaryDialect] ?? prev.starterSql,
            solutionSql: nextSolutions[primaryDialect] ?? prev.solutionSql,
            testcases: nextCases[primaryDialect] ?? prev.testcases
        }));

        setSyncSignal((prev) => prev + 1);

        if (supportedDialects.length > 1) {
            showSuccess(
                `Đã đồng bộ cấu hình bài tập và các phương ngữ`
            );
        } else {
            showSuccess("Đã đồng bộ dữ liệu giữa bảng trực quan và trình soạn mã SQL!");
        }
    };

    const handleSchemaChange = (val, dialect) => {
        const target = dialect || primaryDialect;
        setFormData((prev) => {
            const currentSchemas = prev.schemasByDialect || {};
            const baseSchemas = {
                ...currentSchemas,
                ...(currentSchemas[primaryDialect] === undefined && prev.schemaSql ? {[primaryDialect]: prev.schemaSql} : {})
            };
            const nextSchemas = {...baseSchemas, [target]: val};
            return {
                ...prev,
                schemasByDialect: nextSchemas,
                ...(target === primaryDialect ? {schemaSql: val} : {})
            };
        });
    };

    const handleStarterChange = (val, dialect) => {
        const target = dialect || primaryDialect;
        setFormData((prev) => {
            const currentStarters = prev.startersByDialect || {};
            const baseStarters = {
                ...currentStarters,
                ...(currentStarters[primaryDialect] === undefined && prev.starterSql ? {[primaryDialect]: prev.starterSql} : {})
            };
            const nextStarters = {...baseStarters, [target]: val};
            return {
                ...prev,
                startersByDialect: nextStarters,
                ...(target === primaryDialect ? {starterSql: val} : {})
            };
        });
    };

    const handleSolutionChange = (val, dialect) => {
        const target = dialect || primaryDialect;
        setFormData((prev) => {
            const currentSolutions = prev.solutionsByDialect || {};
            const baseSolutions = {
                ...currentSolutions,
                ...(currentSolutions[primaryDialect] === undefined && prev.solutionSql ? {[primaryDialect]: prev.solutionSql} : {})
            };
            const nextSolutions = {...baseSolutions, [target]: val};
            return {
                ...prev,
                solutionsByDialect: nextSolutions,
                ...(target === primaryDialect ? {solutionSql: val} : {})
            };
        });
    };

    const handleTestcasesChange = (newCases, dialect) => {
        const target = dialect || primaryDialect;
        setFormData((prev) => {
            const currentCases = prev.testcasesByDialect || {};
            const baseCases = {
                ...currentCases,
                ...(currentCases[primaryDialect] === undefined && prev.testcases ? {[primaryDialect]: prev.testcases} : {})
            };
            const nextCases = {...baseCases, [target]: newCases};
            return {
                ...prev,
                testcasesByDialect: nextCases,
                ...(target === primaryDialect ? {testcases: newCases} : {})
            };
        });
    };

    return (
        <Box
            sx={{
                height: {xs: "auto", lg: "calc(100vh - 112px)"},
                display: "flex",
                flexDirection: "column",
                overflow: {xs: "visible", lg: "hidden"},
                pb: {xs: 4, lg: 0}
            }}
        >
            <ProblemEditorHeader
                id={id}
                isEditMode={isEditMode}
                title={formData.title}
                problemStatus={formData.problemStatus}
                activeStep={activeStep}
                onSyncAll={() => handleSyncAllFromSourceDialect()}
                onBackClick={() => dialogs.cancelDialog.openDialog()}
                onUploadClick={() => dialogs.uploadDialog.openDialog()}
            />

            <Box sx={{mb: 2, flexShrink: 0}}>
                <StepCardGroup
                    steps={PROBLEM_CREATION_STEPS}
                    activeStep={activeStep}
                    onStepClick={(step) => setActiveStep(step)}
                    sx={{mb: 0}}
                />
            </Box>

            <Box sx={{flex: 1, minHeight: 0, display: "flex", flexDirection: "column", overflow: {xs: "visible", lg: "hidden"}}}>
                {activeStep === 1 && (
                    <ProblemBasicInfoStep
                        formData={formData}
                        errors={errors}
                        updateField={updateField}
                        topicOptions={form.topicOptions}
                        isEditMode={form.isEditMode}
                    />
                )}

                {activeStep === 2 && (
                    <ProblemSchemaStep
                        schemaSql={formData.schemaSql}
                        starterSql={formData.starterSql}
                        solutionSql={formData.solutionSql}
                        supportedDialects={formData.supportedDialects}
                        schemasByDialect={formData.schemasByDialect}
                        startersByDialect={formData.startersByDialect}
                        solutionsByDialect={formData.solutionsByDialect}
                        syncSignal={syncSignal}
                        onChange={handleSchemaChange}
                        onStarterSqlChange={handleStarterChange}
                        onSolutionSqlChange={handleSolutionChange}
                    />
                )}

                {activeStep === 3 && (
                    <ProblemTestCaseStep
                        testcases={formData.testcases}
                        supportedDialects={formData.supportedDialects}
                        testcasesByDialect={formData.testcasesByDialect}
                        schemaSql={formData.schemaSql}
                        schemasByDialect={formData.schemasByDialect}
                        syncSignal={syncSignal}
                        onChange={handleTestcasesChange}
                    />
                )}

                {activeStep === 4 && (
                    <ProblemPreviewStep
                        formData={formData}
                        topicOptions={form.topicOptions}
                    />
                )}
            </Box>

            <ProblemEditorFooter
                activeStep={activeStep}
                isLastStep={isLastStep}
                isEditMode={isEditMode}
                onCancel={() => dialogs.cancelDialog.openDialog()}
                onPrevStep={onPrevStep}
                onNextStep={onNextStep}
                onPublish={actions.handlePublish}
                onSaveDraft={actions.handleSaveDraft}
            />

            <Suspense fallback={null}>
                {dialogs.cancelDialog.isOpen && (
                    <CancelConfirmDialog
                        open={dialogs.cancelDialog.isOpen}
                        onClose={dialogs.cancelDialog.closeDialog}
                        to={cancelRedirectUrl}
                        title={isEditMode ? "Xác nhận hủy chỉnh sửa?" : "Xác nhận hủy tạo bài tập?"}
                        description={isEditMode ? "Mọi thay đổi chưa lưu trên bài tập này sẽ bị hủy bỏ và không thể hoàn tác." : "Toàn bộ nội dung đề bài, cấu trúc bảng và các bộ dữ liệu bạn vừa nhập sẽ không được lưu lại."}
                    />
                )}
                {dialogs.uploadDialog.isOpen && (
                    <FileUploadDialog
                        open={dialogs.uploadDialog.isOpen}
                        onClose={dialogs.uploadDialog.closeDialog}
                        onFileSelected={actions.handleFileSelected}
                        title="Nhập bài tập từ file Markdown (.md)"
                        description="Tải lên file định dạng .md chứa đầy đủ tiêu đề, cấu hình, cấu trúc bảng và bộ test case để tự động điền vào form tạo bài."
                        accept=".md,.markdown,.txt"
                        acceptLabel="tệp tin .md, .markdown"
                        maxFiles={1}
                        confirmText="Tiến hành tạo bài"
                        templateButtonText="Tải file mẫu (.md) về máy"
                        onDownloadTemplate={actions.handleDownloadTemplate}
                    />
                )}
            </Suspense>
        </Box>
    );
};