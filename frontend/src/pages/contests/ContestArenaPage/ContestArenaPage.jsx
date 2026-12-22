import {Alert, Box, CircularProgress, Grid} from "@mui/material";
import {SqlCodeEditorCard} from "@ui/editor/code/SqlCodeEditorCard.jsx";
import {ProblemConsoleAccordion} from "@pages/problems/ProblemDetailPage/components/ProblemConsoleAccordion.jsx";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useContestProctoring} from "@hooks/contest/useContestProctoring.js";
import {ContestProctoringGuard} from "@pages/contests/components/ContestProctoringGuard.jsx";
import {ContestTimedAlert} from "@pages/contests/components/ContestTimedAlert.jsx";
import {ContestArenaHeader} from "./components/ContestArenaHeader.jsx";
import {ContestArenaLeftPanel} from "./components/ContestArenaLeftPanel.jsx";
import {useContestArena} from "./useContestArena.js";

export const ContestArenaPage = () => {
    const {
        contest,
        problem,
        problemList,
        problemLabel,
        formattedTime,
        mySubmissions,
        sampleTestCases,
        userSql,
        setUserSql,
        executionResult,
        isConsoleExpanded,
        setIsConsoleExpanded,
        consoleTab,
        setConsoleTab,
        isRunning,
        isSubmitting,
        isLoading,
        isDisqualified,
        isContestEnded,
        isContestCancelled,
        restoredCount,
        isReadOnly,
        points,
        dialect,
        setDialect,
        supportedDialects,
        handleRun,
        handleSubmit,
        handleResetCode,
        handleSwitchProblem,
        handleBack
    } = useContestArena();

    const {showWarning} = useAppSnackbar();
    const isExamActive = Boolean(contest && !isContestEnded && !isDisqualified);
    const {isFullscreen, tabSwitchCount, enterFullscreen, exitFullscreen} = useContestProctoring({
        enabled: isExamActive,
        contestId: contest?.id,
        onViolation: showWarning
    });

    const handleExitExam = () => {
        exitFullscreen();
        handleBack();
    };

    if (isLoading) {
        return (
            <Box sx={{display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh"}}>
                <CircularProgress color="primary" />
            </Box>
        );
    }

    return (
        <Box
            sx={{
                height: {xs: "auto", lg: "calc(100vh - 110px)"},
                display: "flex",
                flexDirection: "column",
                overflow: {xs: "visible", lg: "hidden"},
                gap: 2,
                pb: {xs: 4, lg: 1}
            }}
        >
            <ContestArenaHeader
                contest={contest}
                problemList={problemList}
                problemLabel={problemLabel}
                onSwitchProblem={handleSwitchProblem}
                formattedTime={formattedTime}
                onBack={handleBack}
            />

            {isDisqualified && (
                <Alert severity="error" sx={{borderRadius: 1.5}}>
                    Bạn đã mất quyền thi trong kỳ thi này. Bạn không thể thực hiện chạy thử hoặc nộp bài.
                </Alert>
            )}

            {!isDisqualified && (
                <ContestTimedAlert triggerKey={restoredCount} severity="success">
                    Bạn đã được khôi phục quyền thi. Bạn có thể tiếp tục làm bài và nộp bài.
                </ContestTimedAlert>
            )}

            {!isDisqualified && isContestCancelled && (
                <Alert severity="warning" sx={{borderRadius: 1.5}}>
                    Kỳ thi đã bị hủy. Bạn không thể chạy thử hoặc nộp bài, dữ liệu bài làm trước đó vẫn được giữ lại.
                </Alert>
            )}

            {!isDisqualified && isContestEnded && !isContestCancelled && (
                <Alert severity="info" sx={{borderRadius: 1.5}}>
                    Kỳ thi đã kết thúc. Bạn chỉ có thể xem lại đề bài và lịch sử nộp bài, không thể chạy thử hoặc nộp bài mới.
                </Alert>
            )}

            <ContestProctoringGuard
                enabled={isExamActive}
                isFullscreen={isFullscreen}
                tabSwitchCount={tabSwitchCount}
                onEnterFullscreen={enterFullscreen}
                onExitExam={handleExitExam}
            />

            <Grid container spacing={2.5} sx={{flex: 1, minHeight: 0, height: {xs: "auto", lg: "100%"}, alignItems: "stretch"}}>
                <Grid size={{xs: 12, lg: 6}} sx={{display: "flex", flexDirection: "column", minHeight: 0, height: {xs: "auto", lg: "100%"}}}>
                    <ContestArenaLeftPanel
                        problem={problem}
                        problemLabel={problemLabel}
                        points={points}
                        submissions={mySubmissions}
                        sx={{flex: 1, minHeight: 0, height: "100%"}}
                    />
                </Grid>

                <Grid size={{xs: 12, lg: 6}} sx={{display: "flex", flexDirection: "column", minHeight: 0, height: {xs: "auto", lg: "100%"}, gap: 1.5}}>
                    <SqlCodeEditorCard
                        title="Trình soạn mã"
                        value={userSql}
                        onChange={setUserSql}
                        dialect={dialect}
                        onDialectChange={setDialect}
                        supportedDialects={supportedDialects}
                        onRun={handleRun}
                        onSubmit={handleSubmit}
                        onReset={handleResetCode}
                        readOnly={isReadOnly}
                        height="100%"
                        sx={{flex: 1, minHeight: 180}}
                    />

                    <ProblemConsoleAccordion
                        expanded={isConsoleExpanded}
                        onToggle={() => setIsConsoleExpanded((prev) => !prev)}
                        activeTab={consoleTab}
                        onTabChange={setConsoleTab}
                        testcases={sampleTestCases}
                        result={executionResult}
                        isLoading={isRunning || isSubmitting}
                    />
                </Grid>
            </Grid>
        </Box>
    );
};
