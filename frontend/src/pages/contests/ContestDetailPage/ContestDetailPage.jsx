import {useState} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import {Box, Button, Card, CircularProgress, Tab, Tabs, Typography} from "@mui/material";
import {AssignmentOutlined, BlockOutlined, EmojiEventsOutlined, HistoryOutlined, InfoOutlined, PeopleOutlined} from "@mui/icons-material";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useContestProctoring} from "@hooks/contest/useContestProctoring.js";
import {ContestProctoringGuard} from "@pages/contests/components/ContestProctoringGuard.jsx";
import {ContestTimedAlert} from "@pages/contests/components/ContestTimedAlert.jsx";
import {getProblemRoutePrefix} from "@utils/problem/problemHelpers.js";
import {useContestDetail} from "./useContestDetail.js";
import {ContestHeader} from "./components/ContestHeader.jsx";
import {ContestManageActions} from "./components/ContestManageActions.jsx";
import {ContestProblemList} from "./components/ContestProblemList.jsx";
import {ContestLeaderboard} from "./components/ContestLeaderboard.jsx";
import {ContestParticipants} from "./components/ContestParticipants.jsx";
import {ContestAllSubmissions} from "./components/ContestAllSubmissions.jsx";
import {ContestRules} from "./components/ContestRules.jsx";
import {CreateContestDialog} from "@pages/contests/components/CreateContestDialog.jsx";
import {deleteContestProblem, disqualifyParticipant, freezeContest, getAdminContestById, restoreParticipant} from "@services/contestService.js";

export const ContestDetailPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryClient = useQueryClient();
    const {showSuccess, showError, showWarning} = useAppSnackbar();
    const {contest, isLoading, problems, leaderboard, participants, state, actions} = useContestDetail();
    const {activeTab, canViewProblems, canManage, canEditContest, isStudent, isDisqualified, restoredCount, effectiveStatus, formattedTime, progressPercent, searchTerm, participantPage, participantPageSize, showUnfrozenLeaderboard} = state;
    const {setActiveTab, setSearchTerm, setParticipantPage, setParticipantPageSize, setShowUnfrozenLeaderboard, handleProblemClick, handleBackToContests} = actions;

    const currentStatus = effectiveStatus || contest?.status;
    const isExamActive = Boolean(
        isStudent &&
        !isLoading &&
        contest &&
        currentStatus === "ONGOING" &&
        contest.isRegistered &&
        !isDisqualified
    );
    const {isFullscreen, tabSwitchCount, enterFullscreen, exitFullscreen} = useContestProctoring({
        enabled: isExamActive,
        contestId: contest?.id,
        onViolation: showWarning
    });

    const [editTarget, setEditTarget] = useState(null);

    const freezeMutation = useMutation({
        mutationFn: (frozen) => freezeContest(contest.id, frozen),
        onSuccess: (_res, frozen) => {
            showSuccess(frozen ? "Đã đóng băng bảng xếp hạng!" : "Đã mở đóng băng bảng xếp hạng!");
            queryClient.invalidateQueries({queryKey: ["contest"]});
            queryClient.invalidateQueries({queryKey: ["adminContest"]});
            queryClient.invalidateQueries({queryKey: ["contestLeaderboard"]});
        },
        onError: (err) => {
            showError(err?.response?.data?.message || "Không thể cập nhật trạng thái đóng băng!");
        }
    });

    const handleOpenEdit = async () => {
        try {
            const res = await getAdminContestById(contest.id);
            setEditTarget(res?.data || contest);
        } catch {
            setEditTarget(contest);
        }
    };

    const handleExitContest = () => {
        exitFullscreen();
        handleBackToContests();
    };

    const prefix = getProblemRoutePrefix(location.pathname);

    const deleteProblemMutation = useMutation({
        mutationFn: (contestProblemId) => deleteContestProblem(contest.id, contestProblemId),
        onSuccess: () => {
            showSuccess("Đã gỡ bài tập khỏi kỳ thi!");
            queryClient.invalidateQueries({queryKey: ["adminContestProblems"]});
            queryClient.invalidateQueries({queryKey: ["contestProblems"]});
            queryClient.invalidateQueries({queryKey: ["contest"]});
        },
        onError: (err) => {
            showError(err?.response?.data?.message || "Không thể gỡ bài tập đã có lượt nộp!");
        }
    });

    const disqualifyMutation = useMutation({
        mutationFn: (participantId) => disqualifyParticipant(contest.id, participantId),
        onSuccess: () => {
            showSuccess("Đã loại thí sinh khỏi kỳ thi!");
            queryClient.invalidateQueries({queryKey: ["contestParticipants"]});
            queryClient.invalidateQueries({queryKey: ["contestLeaderboard"]});
            queryClient.invalidateQueries({queryKey: ["contest"]});
        },
        onError: (err) => {
            showError(err?.response?.data?.message || "Có lỗi xảy ra khi loại thí sinh!");
        }
    });

    const restoreMutation = useMutation({
        mutationFn: (participantId) => restoreParticipant(contest.id, participantId),
        onSuccess: () => {
            showSuccess("Đã khôi phục quyền thi cho thí sinh!");
            queryClient.invalidateQueries({queryKey: ["contestParticipants"]});
            queryClient.invalidateQueries({queryKey: ["contestLeaderboard"]});
            queryClient.invalidateQueries({queryKey: ["contest"]});
        },
        onError: (err) => {
            showError(err?.response?.data?.message || "Có lỗi xảy ra khi khôi phục quyền thí sinh!");
        }
    });

    if (isLoading) {
        return (
            <Box sx={{display: "flex", justifyContent: "center", alignItems: "center", minHeight: "50vh"}}>
                <CircularProgress size={36} />
            </Box>
        );
    }

    if (!contest) {
        return (
            <Box sx={{py: 8, textAlign: "center"}}>
                <Typography variant="h6" sx={{fontWeight: 700, mb: 1}}>
                    Không tìm thấy thông tin kỳ thi
                </Typography>
                <Typography variant="body2" sx={{color: "text.secondary", mb: 2.5}}>
                    Kỳ thi này không tồn tại hoặc đã bị gỡ khỏi hệ thống.
                </Typography>
                <Button variant="outlined" onClick={handleBackToContests} sx={{textTransform: "none", fontWeight: 700}}>
                    Quay lại danh sách kỳ thi
                </Button>
            </Box>
        );
    }

    const isUpcoming = currentStatus === "UPCOMING";
    const isEnded = currentStatus === "ENDED" || currentStatus === "CANCELLED";

    const hasStudentDisqualified = Boolean(isStudent && isDisqualified);

    return (
        <Box sx={{pb: 6}}>
            <ContestHeader
                contest={contest}
                formattedTime={formattedTime}
                progressPercent={progressPercent}
                isDisqualified={hasStudentDisqualified}
                actions={canManage && canEditContest
                    ? <ContestManageActions contest={contest} onEdit={handleOpenEdit} onDeleted={handleBackToContests} />
                    : null}
                onBackClick={handleExitContest}
            />

            <ContestProctoringGuard
                enabled={isExamActive}
                isFullscreen={isFullscreen}
                tabSwitchCount={tabSwitchCount}
                onEnterFullscreen={enterFullscreen}
                onExitExam={handleExitContest}
                sx={{mb: 2}}
            />

            {isStudent && !isDisqualified && (
                <ContestTimedAlert triggerKey={restoredCount} severity="success" sx={{mb: 2}}>
                    Bạn đã được khôi phục quyền thi. Bạn có thể tiếp tục làm bài và nộp bài.
                </ContestTimedAlert>
            )}

            {hasStudentDisqualified && (
                <Card
                    elevation={0}
                    sx={{
                        p: 2,
                        mb: 3,
                        borderRadius: 1.5,
                        border: "1px solid",
                        borderColor: "error.main",
                        bgcolor: "action.hover",
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5
                    }}
                >
                    <BlockOutlined sx={{color: "error.main", fontSize: 24, flexShrink: 0}} />
                    <Box sx={{flex: 1}}>
                        <Typography variant="subtitle2" sx={{fontWeight: 700, color: "error.main"}}>
                            Tài khoản đã mất quyền thi
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary", fontSize: "0.8125rem"}}>
                            Ban tổ chức hoặc giảng viên đã hủy quyền tham gia kỳ thi này của bạn. Bạn không thể tiếp tục làm bài thi hoặc nộp bài.
                        </Typography>
                    </Box>
                </Card>
            )}

            <Card
                elevation={0}
                sx={{
                    mb: 3,
                    borderRadius: 1.5,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper"
                }}
            >
                <Tabs
                    value={activeTab}
                    onChange={(_e, val) => {
                        setSearchTerm("");
                        setActiveTab(val);
                    }}
                    variant="scrollable"
                    allowScrollButtonsMobile
                    sx={{
                        borderBottom: "1px solid",
                        borderColor: "divider",
                        px: 2,
                        "& .MuiTab-root": {
                            textTransform: "none",
                            fontWeight: 700,
                            minHeight: 48,
                            fontSize: "0.875rem"
                        }
                    }}
                >
                    {canViewProblems && (
                        <Tab
                            value="problems"
                            icon={<AssignmentOutlined sx={{fontSize: 18}} />}
                            iconPosition="start"
                            label={isStudent && isUpcoming && !canManage ? "Danh sách bài thi" : `Danh sách bài thi (${problems.length})`}
                        />
                    )}
                    <Tab
                        value="leaderboard"
                        icon={<EmojiEventsOutlined sx={{fontSize: 18}} />}
                        iconPosition="start"
                        label="Bảng xếp hạng"
                    />
                    <Tab
                        value="participants"
                        icon={<PeopleOutlined sx={{fontSize: 18}} />}
                        iconPosition="start"
                        label={`Danh sách thí sinh (${contest.totalParticipants ?? participants.length})`}
                    />
                    {(canManage || (isStudent && contest?.isRegistered)) && (
                        <Tab
                            value="submissions"
                            icon={<HistoryOutlined sx={{fontSize: 18}} />}
                            iconPosition="start"
                            label="Lịch sử nộp bài"
                        />
                    )}
                    <Tab
                        value="rules"
                        icon={<InfoOutlined sx={{fontSize: 18}} />}
                        iconPosition="start"
                        label="Thể lệ và quy định"
                    />
                </Tabs>
            </Card>

            {activeTab === "problems" && canViewProblems && (
                <ContestProblemList
                    problems={problems}
                    onProblemClick={handleProblemClick}
                    isUpcoming={isUpcoming}
                    isEnded={isEnded}
                    canManage={canManage}
                    canSeeOriginalTitle={canManage && canEditContest}
                    canEditContest={canEditContest}
                    isStudent={isStudent}
                    isDisqualified={hasStudentDisqualified}
                    onAddProblemClick={() => navigate(`${prefix}/contests/${contest?.slug || contest?.id}/problems/manage`)}
                    onDeleteProblem={(p) => deleteProblemMutation.mutate(p.contestProblemId || p.id)}
                />
            )}

            {activeTab === "leaderboard" && (
                <ContestLeaderboard
                    contest={contest}
                    leaderboard={leaderboard}
                    disqualifiedList={participants.filter((p) => p.status === "DISQUALIFIED")}
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                    isUpcoming={isUpcoming}
                    isEnded={isEnded}
                    canManage={canManage && canEditContest}
                    showUnfrozen={showUnfrozenLeaderboard}
                    onChangeUnfrozen={setShowUnfrozenLeaderboard}
                    onToggleFreeze={(frozen) => freezeMutation.mutate(frozen)}
                    isTogglingFreeze={freezeMutation.isPending}
                />
            )}

            {activeTab === "participants" && (
                <ContestParticipants
                    participants={participants}
                    totalCount={contest.totalParticipants ?? participants.length}
                    page={participantPage}
                    pageSize={participantPageSize}
                    onPageChange={setParticipantPage}
                    onPageSizeChange={setParticipantPageSize}
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                    canManage={canManage}
                    canEditContest={canEditContest}
                    onAddParticipantsClick={() => navigate(`${prefix}/contests/${contest?.slug || contest?.id}/participants/manage`)}
                    onOpenLogs={(item) => navigate(`${prefix}/contests/${contest?.slug || contest?.id}/participants/${item.id || item.participantId}/logs`)}
                    onDisqualify={(participantId) => disqualifyMutation.mutate(participantId)}
                    onRestore={(participantId) => restoreMutation.mutate(participantId)}
                    isPrivateContest={contest.visibility === "PRIVATE"}
                />
            )}

            {activeTab === "submissions" && (canManage || (isStudent && contest?.isRegistered)) && (
                <ContestAllSubmissions
                    contest={contest}
                    canViewSourceCode={isStudent || canEditContest}
                    isStudent={isStudent}
                />
            )}

            {activeTab === "rules" && <ContestRules contest={contest} />}

            <CreateContestDialog
                open={Boolean(editTarget)}
                contest={editTarget}
                onClose={() => setEditTarget(null)}
                onSuccess={(updated) => {
                    const nextSlug = updated?.slug;
                    if (nextSlug && nextSlug !== contest.slug) {
                        navigate(`${prefix}/contests/${nextSlug}`, {replace: true});
                    }
                }}
            />
        </Box>
    );
};
