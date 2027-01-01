import {Suspense, useMemo, useState} from "react";
import {useLocation} from "react-router-dom";
import {Alert, Box} from "@mui/material";
import {PROBLEM_CREATION_STEPS} from "@constants/problemConstants.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {StepCardGroup} from "@ui/card/StepCardItem.jsx";
import {getProblemDetailUrl, getProblemRoutePrefix} from "@utils/problem/problemHelpers.js";
import {buildSyncedDialectState, updateDialectMapState} from "./problemSyncHelper.js";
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
    const {showSuccess} = useAppSnackbar();
    const {form, stepper, dialogs, actions} = useProblemEditor();
    const {id, isEditMode, isPublished, willDemoteToDraft, formData, setFormData, errors, updateField} = form;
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

    const [syncSignal, setSyncSignal] = useState(0);

    const handleSyncAllFromSourceDialect = () => {
        setFormData((prev) => buildSyncedDialectState(prev, supportedDialects, primaryDialect));
        setSyncSignal((prev) => prev + 1);

        if (supportedDialects.length > 1) {
            showSuccess("Đã đồng bộ cấu hình bài tập và các phương ngữ");
        } else {
            showSuccess("Đã đồng bộ dữ liệu giữa bảng trực quan và trình soạn mã SQL!");
        }
    };

    const handleDialectFieldChange = (mapKey, singleKey) => (val, dialect) => {
        const target = dialect || primaryDialect;
        setFormData((prev) => updateDialectMapState(prev, mapKey, singleKey, primaryDialect, target, val));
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
                        onChange={handleDialectFieldChange("schemasByDialect", "schemaSql")}
                        onStarterSqlChange={handleDialectFieldChange("startersByDialect", "starterSql")}
                        onSolutionSqlChange={handleDialectFieldChange("solutionsByDialect", "solutionSql")}
                    />
                )}

                {activeStep === 3 && (
                    <ProblemTestCaseStep
                        testcases={formData.testcases}
                        supportedDialects={formData.supportedDialects}
                        testcasesByDialect={formData.testcasesByDialect}
                        savedTestcasesByDialect={form.savedTestcasesByDialect}
                        schemaSql={formData.schemaSql}
                        schemasByDialect={formData.schemasByDialect}
                        syncSignal={syncSignal}
                        onChange={handleDialectFieldChange("testcasesByDialect", "testcases")}
                    />
                )}

                {activeStep === 4 && (
                    <Box sx={{flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 1.5}}>
                        {!isEditMode && (
                            <Alert severity="info" sx={{borderRadius: 1.5, flexShrink: 0}}>
                                Bài tập mới sẽ được lưu mặc định ở trạng thái <strong>Bản nháp</strong>. Sau khi lưu, hãy bấm <strong>Xuất bản bài tập</strong> ở trang chi tiết để hệ thống chạy kiểm thử qua worker và sinh hash đáp án.
                            </Alert>
                        )}
                        {willDemoteToDraft && (
                            <Alert severity="warning" sx={{borderRadius: 1.5, flexShrink: 0}}>
                                Bạn đã thay đổi cấu hình chấm (lược đồ, đáp án, bộ kiểm thử, phương ngữ hoặc giới hạn thời gian). Sau khi lưu, bài tập sẽ chuyển về <strong>Bản nháp</strong> và xóa hash cũ để bạn xuất bản lại.
                            </Alert>
                        )}
                        <Box sx={{flex: 1, minHeight: 0, display: "flex", flexDirection: "column"}}>
                            <ProblemPreviewStep
                                formData={formData}
                                topicOptions={form.topicOptions}
                            />
                        </Box>
                    </Box>
                )}
            </Box>

            <ProblemEditorFooter
                activeStep={activeStep}
                isLastStep={isLastStep}
                isEditMode={isEditMode}
                isPublished={isPublished}
                willDemoteToDraft={willDemoteToDraft}
                onCancel={() => dialogs.cancelDialog.openDialog()}
                onPrevStep={onPrevStep}
                onNextStep={onNextStep}
                onSave={actions.handleSave}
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