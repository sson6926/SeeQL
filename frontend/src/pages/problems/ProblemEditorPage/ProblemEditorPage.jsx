import {Suspense, useMemo} from "react";
import {useLocation} from "react-router-dom";
import {Box} from "@mui/material";
import {StepCardGroup} from "@ui/card/StepCardItem.jsx";
import {getProblemDetailUrl, getProblemRoutePrefix} from "@utils/problem/problemHelpers.js";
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
    const {form, stepper, dialogs, actions} = useProblemEditor();
    const {id, isEditMode, formData, setFormData, errors, updateField} = form;
    const {activeStep, setActiveStep, isLastStep, onNextStep, onPrevStep} = stepper;

    useDocumentTitle(isEditMode ? "Chỉnh sửa bài tập" : "Tạo bài tập");

    const cancelRedirectUrl = useMemo(() => {
        const prefix = getProblemRoutePrefix(location.pathname);
        return isEditMode ? getProblemDetailUrl(formData.slug || id, location.pathname) : `${prefix}/problems`;
    }, [formData.slug, id, isEditMode, location.pathname]);

    const primaryDialect = formData.supportedDialects?.[0] || "MYSQL";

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