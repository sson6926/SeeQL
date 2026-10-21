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
import {lazyNamed} from "@utils/routing/lazyNamed.js";

const CancelConfirmDialog = lazyNamed(() => import("@ui/modal/CancelConfirmDialog.jsx"), "CancelConfirmDialog");
const FileUploadDialog = lazyNamed(() => import("@ui/modal/FileUploadDialog.jsx"), "FileUploadDialog");

export const ProblemEditorPage = () => {
    const location = useLocation();
    const {form, stepper, dialogs, actions} = useProblemEditor();
    const {id, isEditMode, formData, errors, updateField} = form;
    const {activeStep, setActiveStep, isLastStep, onNextStep, onPrevStep} = stepper;

    const cancelRedirectUrl = useMemo(() => {
        const prefix = getProblemRoutePrefix(location.pathname);
        return isEditMode ? getProblemDetailUrl(formData.slug || id, location.pathname) : `${prefix}/problems`;
    }, [formData.slug, id, isEditMode, location.pathname]);

    return (
        <Box sx={{pb: 6}}>
            <ProblemEditorHeader
                id={id}
                isEditMode={isEditMode}
                title={formData.title}
                problemStatus={formData.problemStatus}
                activeStep={activeStep}
                isLastStep={isLastStep}
                onBackClick={() => dialogs.cancelDialog.openDialog()}
                onUploadClick={() => dialogs.uploadDialog.openDialog()}
                onSaveDraft={actions.handleSaveDraft}
                onNextStep={onNextStep}
                onPublish={actions.handlePublish}
            />

            <Box sx={{mb: 3}}>
                <StepCardGroup
                    steps={PROBLEM_CREATION_STEPS}
                    activeStep={activeStep}
                    onStepClick={(step) => setActiveStep(step)}
                />
            </Box>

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
                    onChange={(val) => updateField("schemaSql", val)}
                    onStarterSqlChange={(val) => updateField("starterSql", val)}
                    onSolutionSqlChange={(val) => updateField("solutionSql", val)}
                />
            )}

            {activeStep === 3 && (
                <ProblemTestCaseStep
                    testcases={formData.testcases}
                    onChange={(newCases) => updateField("testcases", newCases)}
                />
            )}

            {activeStep === 4 && (
                <ProblemPreviewStep
                    formData={formData}
                    topicOptions={form.topicOptions}
                />
            )}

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