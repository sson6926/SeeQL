import {useMemo} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {Box, CircularProgress, Grid} from "@mui/material";
import {useQuery} from "@tanstack/react-query";
import {getProblemRoutePrefix} from "@utils/problem/problemHelpers.js";
import {getAdminProblems} from "@services/problemService.js";
import {getContestBySlug, getAdminContestProblems} from "@services/contestService.js";
import {useContestProblemsManage} from "./useContestProblemsManage.js";
import {ContestBuilderHeader} from "./components/ContestBuilderHeader.jsx";
import {ProblemBankPanel} from "./components/ProblemBankPanel.jsx";
import {ContestProblemsCanvas} from "./components/ContestProblemsCanvas.jsx";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";

const ContestProblemsManageContent = ({
    contest,
    contestId,
    contestSlug,
    prefix,
    navigate,
    initialProblems = [],
    allBankProblems = []
}) => {
    const {
        rows,
        selectedProblemIdSet,
        bankSearch,
        setBankSearch,
        difficultyFilter,
        setDifficultyFilter,
        bankPage,
        setBankPage,
        totalBankPages,
        pagedBankProblems,
        totalBankCount,
        totalPoints,
        hasChanges,
        isSaving,
        handleAddProblem,
        handleRemoveRow,
        handleUpdateRow,
        handleMoveRow,
        handleReorder,
        handleApplyLabelMacro,
        handleEqualizePoints,
        handleSaveAll
    } = useContestProblemsManage({
        contest,
        contestId,
        contestSlug,
        initialProblems,
        allBankProblems
    });

    return (
        <Box
            sx={{
                minHeight: {xs: "auto", lg: "calc(100vh - 112px)"},
                height: {xs: "auto", lg: "calc(100vh - 112px)"},
                display: "flex",
                flexDirection: "column",
                overflow: {xs: "visible", lg: "hidden"},
                boxSizing: "border-box",
                pb: {xs: 4, lg: 0}
            }}
        >
            <ContestBuilderHeader
                contest={contest}
                problemCount={rows.length}
                totalPoints={totalPoints}
                hasChanges={hasChanges}
                isSaving={isSaving}
                onBack={() => navigate(`${prefix}/contests/${contestSlug}`)}
                onSave={handleSaveAll}
            />

            <Grid container spacing={2.5} sx={{flex: 1, minHeight: 0, overflow: {xs: "visible", lg: "hidden"}, alignItems: "stretch"}}>
                <Grid size={{xs: 12, lg: 5}} sx={{height: {xs: 520, lg: "100%"}, minHeight: {xs: 420, lg: 0}, overflow: "hidden"}}>
                    <ProblemBankPanel
                        bankProblems={pagedBankProblems}
                        selectedProblemIdSet={selectedProblemIdSet}
                        searchTerm={bankSearch}
                        onSearchChange={setBankSearch}
                        difficultyFilter={difficultyFilter}
                        onDifficultyChange={setDifficultyFilter}
                        page={bankPage}
                        totalPages={totalBankPages}
                        totalCount={totalBankCount}
                        onPageChange={setBankPage}
                        onAddProblem={handleAddProblem}
                    />
                </Grid>

                <Grid size={{xs: 12, lg: 7}} sx={{height: {xs: 520, lg: "100%"}, minHeight: {xs: 420, lg: 0}, overflow: "hidden"}}>
                    <ContestProblemsCanvas
                        rows={rows}
                        onUpdateRow={handleUpdateRow}
                        onRemoveRow={handleRemoveRow}
                        onMoveRow={handleMoveRow}
                        onReorder={handleReorder}
                        onApplyLabelMacro={handleApplyLabelMacro}
                        onEqualizePoints={handleEqualizePoints}
                    />
                </Grid>
            </Grid>
        </Box>
    );
};

export const ContestProblemsManagePage = () => {
    const params = useParams();
    const contestParam = params.id || params.slug;
    const location = useLocation();
    const navigate = useNavigate();
    const prefix = getProblemRoutePrefix(location.pathname);

    const {data: contestData, isLoading: isContestLoading} = useQuery({
        queryKey: ["contest", contestParam],
        queryFn: () => getContestBySlug(contestParam),
        enabled: Boolean(contestParam)
    });

    const contest = contestData?.data || contestData;
    const actualSlug = contest?.slug || contestParam;
    const contestId = contest?.id || (Number(contestParam) && !isNaN(Number(contestParam)) ? Number(contestParam) : null);

    useDocumentTitle(contest?.title ? `Đề thi ${contest.title}` : "Quản lý đề thi");

    const {data: problemsData, isLoading: isProblemsLoading} = useQuery({
        queryKey: ["adminContestProblems", contestId],
        queryFn: () => getAdminContestProblems(contestId),
        enabled: Boolean(contestId)
    });

    const {data: bankData, isLoading: isBankLoading} = useQuery({
        queryKey: ["adminProblemsBank"],
        queryFn: () => getAdminProblems({size: 500})
    });

    const allBankProblems = useMemo(() => {
        if (Array.isArray(bankData)) return bankData;
        if (Array.isArray(bankData?.data)) return bankData.data;
        if (Array.isArray(bankData?.data?.content)) return bankData.data.content;
        if (Array.isArray(bankData?.content)) return bankData.content;
        if (Array.isArray(bankData?.problems)) return bankData.problems;
        if (Array.isArray(bankData?.data?.problems)) return bankData.data.problems;
        return [];
    }, [bankData]);

    const initialProblems = useMemo(() => {
        const raw = Array.isArray(problemsData?.data) ? problemsData.data : Array.isArray(problemsData) ? problemsData : [];
        return raw.map((p) => {
            const matched = allBankProblems.find((b) => Number(b.id) === Number(p.problemId));
            return {
                id: p.problemId,
                problemId: p.problemId,
                contestProblemId: p.id,
                label: p.label,
                point: p.point ?? 100,
                title: p.title || matched?.title || `Bài tập ${p.label}`,
                difficulty: p.difficulty || matched?.difficulty || "MEDIUM",
                questionType: p.questionType || matched?.questionType || "QUERY",
                topics: matched?.topics || []
            };
        });
    }, [problemsData, allBankProblems]);

    const isLoading = isContestLoading || isProblemsLoading || isBankLoading;

    if (isLoading) {
        return (
            <Box sx={{display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh"}}>
                <CircularProgress color="primary" />
            </Box>
        );
    }

    return (
        <ContestProblemsManageContent
            key={`${actualSlug}-${contestId}-${initialProblems.map((p) => `${p.contestProblemId}-${p.label}-${p.point}`).join(",")}`}
            contest={contest}
            contestId={contestId}
            contestSlug={actualSlug}
            prefix={prefix}
            navigate={navigate}
            initialProblems={initialProblems}
            allBankProblems={allBankProblems}
        />
    );
};
