import {lazy, Suspense, useMemo} from "react";
import {useLocation} from "react-router-dom";
import {Accordion, AccordionDetails, AccordionSummary, Box, Button, Card, Grid, Typography} from "@mui/material";
import {ArrowBack, ArrowForward, CloudUpload, KeyboardArrowDown} from "@mui/icons-material";
import {MarkdownEditorCard} from "@ui/editor/markdown/MarkdownEditorCard.jsx";
import {MonacoCodeEditor} from "@ui/editor/code/MonacoCodeEditor.jsx";
import {StepCardGroup} from "@ui/card/StepCardItem.jsx";
import {FormSelect} from "@ui/form/FormSelect.jsx";
import {FormInput} from "@ui/form/FormInput.jsx";
import {FormTagInput} from "@ui/form/FormTagInput.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {PROBLEM_STATUS} from "@constants/problemConstants.js";
import {getProblemDetailUrl, getProblemRoutePrefix} from "@utils/problem/problemHelpers.js";
import {
    PROBLEM_CREATION_STEPS,
    PROBLEM_DIFFICULTIES,
    PROBLEM_TOPICS,
    POPULAR_PROBLEM_TAGS
} from "@pages/sample/data/problem/mockProblemEditorConfig.js";
import {useProblemEditor} from "./useProblemEditor.js";
import {ProblemSchemaStep} from "./components/ProblemSchemaStep.jsx";
import {ProblemTestCaseStep} from "./components/ProblemTestCaseStep.jsx";
import {ProblemPreviewStep} from "./components/ProblemPreviewStep.jsx";

const CancelConfirmDialog = lazy(() => import("@ui/modal/CancelConfirmDialog.jsx"));
const FileUploadDialog = lazy(() => import("@ui/modal/FileUploadDialog.jsx"));

export const ProblemEditorPage = () => {
    const location = useLocation();
    const {
        id,
        isEditMode,
        activeStep,
        setActiveStep,
        cancelDialog,
        uploadDialog,
        formData,
        errors,
        updateField,
        handleDownloadTemplate,
        handleFileSelected,
        handleNextStep,
        handlePrevStep,
        handlePublish,
        handleSaveDraft,
        isLastStep
    } = useProblemEditor();

    const {
        title,
        topic,
        difficulty,
        timeLimit,
        memoryLimit,
        tags,
        markdownContent,
        starterSql,
        solutionSql,
        schemaSql,
        testcases,
        problemStatus
    } = formData;

    const cancelRedirectUrl = useMemo(() => {
        const prefix = getProblemRoutePrefix(location.pathname);
        return isEditMode ? getProblemDetailUrl(id, location.pathname) : `${prefix}/problems`;
    }, [id, isEditMode, location.pathname]);

    return (
        <Box sx={{pb: 6}}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", md: "row"},
                    justifyContent: "space-between",
                    alignItems: {xs: "stretch", md: "center"},
                    gap: 2,
                    mb: 3
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: {xs: "column", sm: "row"},
                        alignItems: {xs: "flex-start", sm: "center"},
                        gap: 2,
                        minWidth: 0
                    }}
                >
                    <TooltipButton
                        title="Quay lại danh sách bài tập"
                        variant="outlined"
                        size="small"
                        onClick={() => cancelDialog.openDialog()}
                        sx={{
                            minWidth: 40,
                            width: 40,
                            height: 40,
                            borderRadius: 1.5,
                            borderColor: "divider",
                            color: "text.primary",
                            flexShrink: 0
                        }}
                    >
                        <ArrowBack sx={{fontSize: 20}} />
                    </TooltipButton>
                    <Box sx={{minWidth: 0}}>
                        <Box sx={{display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap"}}>
                            <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                                {isEditMode ? (title.trim() || "Chỉnh sửa bài tập") : (title.trim() ? title : "Thêm bài tập mới")}
                            </Typography>
                            <TagBadge
                                color={problemStatus === PROBLEM_STATUS.PUBLISHED ? "success" : "default"}
                                size="small"
                            >
                                {problemStatus === PROBLEM_STATUS.PUBLISHED ? "ĐÃ XUẤT BẢN" : "BẢN NHÁP"}
                            </TagBadge>
                        </Box>
                        <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                            {isEditMode ? `Chỉnh sửa bài tập #${id} • ` : ""}Bước {activeStep}/4: {PROBLEM_CREATION_STEPS[activeStep - 1]?.label}
                        </Typography>
                    </Box>
                </Box>

                {activeStep === 1 && (
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: {xs: "column", sm: "row"},
                            alignItems: "stretch",
                            gap: 1.5,
                            flexShrink: 0
                        }}
                    >
                        <Button
                            variant="outlined"
                            startIcon={<CloudUpload />}
                            onClick={() => uploadDialog.openDialog()}
                            sx={{
                                borderRadius: 1.5,
                                textTransform: "none",
                                borderColor: "divider",
                                color: "text.primary",
                                whiteSpace: "nowrap",
                                px: 2,
                                py: 0.75,
                                "&:hover": {
                                    borderColor: "divider",
                                    backgroundColor: "action.hover"
                                }
                            }}
                        >
                            Nhập từ file Markdown (.md)
                        </Button>
                    </Box>
                )}
            </Box>

            <Box sx={{mb: 3}}>
                <StepCardGroup
                    steps={PROBLEM_CREATION_STEPS}
                    activeStep={activeStep}
                    onStepClick={(step) => setActiveStep(step)}
                />
            </Box>

            {activeStep === 1 && (
                <Box sx={{display: "flex", flexDirection: "column", gap: 2.5}}>
                    <Card
                        elevation={0}
                        sx={{
                            p: 3,
                            borderRadius: 2,
                            border: "1px solid",
                            borderColor: "divider",
                            backgroundColor: "background.paper"
                        }}
                    >
                        <Typography variant="subtitle1" sx={{fontWeight: 700, mb: 2}}>
                            1. Thông tin cơ bản
                        </Typography>

                        <Grid container spacing={2.5}>
                            <Grid size={{xs: 12}}>
                                <FormInput
                                    label="Tiêu đề bài tập"
                                    placeholder="Ví dụ: Tìm nhân viên có mức lương cao nhất theo phòng ban"
                                    required
                                    value={title}
                                    onChange={(e) => updateField("title", e.target.value)}
                                    error={Boolean(errors.title)}
                                    helperText={errors.title}
                                />
                            </Grid>

                            <Grid size={{xs: 12, sm: 6}}>
                                <FormSelect
                                    label="Chủ đề kiến thức"
                                    value={topic}
                                    onChange={(e) => updateField("topic", e.target.value)}
                                    options={PROBLEM_TOPICS}
                                    required
                                    error={Boolean(errors.topic)}
                                    helperText={errors.topic}
                                />
                            </Grid>

                            <Grid size={{xs: 12, sm: 6}}>
                                <FormSelect
                                    label="Độ khó bài tập"
                                    value={difficulty}
                                    onChange={(e) => updateField("difficulty", e.target.value)}
                                    options={PROBLEM_DIFFICULTIES}
                                    required
                                    error={Boolean(errors.difficulty)}
                                    helperText={errors.difficulty}
                                />
                            </Grid>

                            <Grid size={{xs: 12, sm: 6}}>
                                <FormInput
                                    label="Thời gian chạy tối đa (ms)"
                                    type="number"
                                    placeholder="1000"
                                    value={timeLimit}
                                    onChange={(e) => updateField("timeLimit", Number(e.target.value))}
                                    required
                                    error={Boolean(errors.timeLimit)}
                                    helperText={errors.timeLimit || "Thời gian tối đa hệ thống chấm cho phép một truy vấn thực thi"}
                                />
                            </Grid>

                            <Grid size={{xs: 12, sm: 6}}>
                                <FormInput
                                    label="Bộ nhớ tối đa (MB)"
                                    type="number"
                                    placeholder="256"
                                    value={memoryLimit}
                                    onChange={(e) => updateField("memoryLimit", Number(e.target.value))}
                                    required
                                    error={Boolean(errors.memoryLimit)}
                                    helperText={errors.memoryLimit || "Dung lượng RAM tối đa cấp phát cho phiên thực thi SQL"}
                                />
                            </Grid>

                            <Grid size={{xs: 12}}>
                                <FormTagInput
                                    label="Thẻ phân loại (Tags)"
                                    placeholder="Gõ tên thẻ và nhấn Enter hoặc dấu phẩy..."
                                    value={tags}
                                    onChange={(newVal) => updateField("tags", newVal)}
                                    popularTags={POPULAR_PROBLEM_TAGS}
                                    helperText="Gợi ý: SQL, Group By, Window Function, LeetCode, Joins"
                                />
                            </Grid>
                        </Grid>
                    </Card>

                    <MarkdownEditorCard
                        label="2. Nội dung mô tả đề bài (Markdown)"
                        placeholder="Nhập mô tả đề bài chi tiết, cấu trúc bảng minh họa, ví dụ đầu vào và đầu ra..."
                        value={markdownContent}
                        onChange={(newVal) => updateField("markdownContent", newVal)}
                        error={Boolean(errors.markdownContent)}
                        helperText={errors.markdownContent}
                    />
                </Box>
            )}

            {activeStep === 2 && (
                <Box sx={{display: "flex", flexDirection: "column", gap: 2.5}}>
                    <ProblemSchemaStep
                        schemaSql={schemaSql}
                        onSchemaSqlChange={(val) => updateField("schemaSql", val)}
                        error={errors.schemaSql}
                    />

                    <Accordion
                        defaultExpanded
                        elevation={0}
                        sx={{
                            border: "1px solid",
                            borderColor: "divider",
                            borderRadius: "8px !important",
                            backgroundColor: "background.paper",
                            "&:before": {display: "none"}
                        }}
                    >
                        <AccordionSummary expandIcon={<KeyboardArrowDown />}>
                            <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                                Mã khởi tạo & Truy vấn mẫu (Tùy chọn)
                            </Typography>
                        </AccordionSummary>
                        <AccordionDetails sx={{px: 3, pb: 3, pt: 0}}>
                            <Typography variant="body2" sx={{color: "text.secondary", mb: 2}}>
                                Cung cấp đoạn code SQL khung ban đầu cho học viên hoặc lời giải chuẩn để kiểm tra tính đúng đắn.
                            </Typography>
                            <Grid container spacing={2.5}>
                                <Grid size={{xs: 12, md: 6}}>
                                    <MonacoCodeEditor
                                        label="Đoạn mã gợi ý khởi đầu (Starter SQL)"
                                        value={starterSql}
                                        onChange={(val) => updateField("starterSql", val)}
                                        height="260px"
                                        placeholder="SELECT ... FROM ..."
                                    />
                                </Grid>
                                <Grid size={{xs: 12, md: 6}}>
                                    <MonacoCodeEditor
                                        label="Truy vấn lời giải chuẩn (Solution SQL)"
                                        value={solutionSql}
                                        onChange={(val) => updateField("solutionSql", val)}
                                        height="260px"
                                        placeholder="SELECT e.name, d.name FROM ..."
                                    />
                                </Grid>
                            </Grid>
                        </AccordionDetails>
                    </Accordion>
                </Box>
            )}

            {activeStep === 3 && (
                <ProblemTestCaseStep
                    testcases={testcases}
                    onTestcasesChange={(newCases) => updateField("testcases", newCases)}
                    error={errors.testcases}
                />
            )}

            {activeStep === 4 && (
                <ProblemPreviewStep formData={formData} />
            )}

            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", sm: "row"},
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 2,
                    mt: 3,
                    pt: 2.5,
                    borderTop: "1px solid",
                    borderColor: "divider"
                }}
            >
                <Button
                    variant="outlined"
                    onClick={handlePrevStep}
                    disabled={activeStep === 1}
                    startIcon={<ArrowBack />}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        borderColor: "divider",
                        color: "text.primary",
                        px: 2.5,
                        py: 1,
                        width: {xs: "100%", sm: "auto"}
                    }}
                >
                    Quay lại bước trước
                </Button>

                <Box
                    sx={{
                        display: "flex",
                        flexDirection: {xs: "column", sm: "row"},
                        gap: 1.5,
                        width: {xs: "100%", sm: "auto"}
                    }}
                >
                    {!isLastStep ? (
                        <Button
                            variant="contained"
                            onClick={handleNextStep}
                            endIcon={<ArrowForward />}
                            sx={{
                                borderRadius: 1.5,
                                textTransform: "none",
                                boxShadow: "none",
                                px: 3,
                                py: 1,
                                width: {xs: "100%", sm: "auto"}
                            }}
                        >
                            Tiếp tục bước tiếp theo
                        </Button>
                    ) : (
                        <>
                            <Button
                                variant="outlined"
                                onClick={handleSaveDraft}
                                sx={{
                                    borderRadius: 1.5,
                                    textTransform: "none",
                                    borderColor: "divider",
                                    color: "text.primary",
                                    px: 2.5,
                                    py: 1,
                                    width: {xs: "100%", sm: "auto"},
                                    "&:hover": {
                                        backgroundColor: "action.hover",
                                        borderColor: "divider"
                                    }
                                }}
                            >
                                Lưu bản nháp
                            </Button>

                            <Button
                                variant="contained"
                                color="primary"
                                onClick={handlePublish}
                                sx={{
                                    borderRadius: 1.5,
                                    textTransform: "none",
                                    boxShadow: "none",
                                    px: 3,
                                    py: 1,
                                    width: {xs: "100%", sm: "auto"}
                                }}
                            >
                                {isEditMode ? "Lưu thay đổi" : "Xuất bản bài tập"}
                            </Button>
                        </>
                    )}
                </Box>
            </Box>

            <Suspense fallback={null}>
                {cancelDialog.isOpen && (
                    <CancelConfirmDialog
                        open={cancelDialog.isOpen}
                        onClose={cancelDialog.closeDialog}
                        to={cancelRedirectUrl}
                        title={isEditMode ? "Xác nhận hủy chỉnh sửa?" : "Xác nhận hủy tạo bài tập?"}
                        description={isEditMode ? "Mọi thay đổi chưa lưu trên bài tập này sẽ bị hủy bỏ." : "Toàn bộ nội dung đề bài, cấu hình thuộc tính, cấu trúc bảng (Schema) và các testcase bạn vừa nhập sẽ không được lưu lại."}
                        warningNote="Hành động này không thể hoàn tác. Bạn có chắc chắn muốn quay về không?"
                    />
                )}
                {uploadDialog.isOpen && (
                    <FileUploadDialog
                        open={uploadDialog.isOpen}
                        onClose={uploadDialog.closeDialog}
                        onFileSelected={handleFileSelected}
                        title="Nhập bài tập từ file Markdown (.md)"
                        description="Tải lên file định dạng .md chứa đầy đủ tiêu đề, cấu hình, cấu trúc bảng và bộ test case để tự động điền vào form tạo bài."
                        accept=".md,.markdown,.txt"
                        acceptLabel="tệp tin .md, .markdown"
                        maxFiles={1}
                        confirmText="Tiến hành tạo bài"
                        templateButtonText="Tải file mẫu (.md) về máy"
                        onDownloadTemplate={handleDownloadTemplate}
                    />
                )}
            </Suspense>
        </Box>
    );
};