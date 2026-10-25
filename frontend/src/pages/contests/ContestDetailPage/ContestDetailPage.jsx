import {useState} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import {Box, Button, Card, CircularProgress, Tab, Tabs, Typography} from "@mui/material";
import {AssignmentOutlined, EmojiEventsOutlined, InfoOutlined, PeopleOutlined} from "@mui/icons-material";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {getProblemRoutePrefix} from "@utils/problem/problemHelpers.js";
import {useContestDetail} from "./useContestDetail.js";
import {ContestHeader} from "./components/ContestHeader.jsx";
import {ContestProblemList} from "./components/ContestProblemList.jsx";
import {ContestLeaderboard} from "./components/ContestLeaderboard.jsx";
import {ContestParticipants} from "./components/ContestParticipants.jsx";
import {ContestRules} from "./components/ContestRules.jsx";
import {AddContestParticipantsDialog} from "../components/AddContestParticipantsDialog.jsx";
import {deleteContestProblem, disqualifyParticipant, restoreParticipant} from "@services/contestService.js";

export const ContestDetailPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();
    const {contest, isLoading, problems, leaderboard, participants, state, actions} = useContestDetail();
    const {activeTab, canViewProblems, canManage, formattedTime, progressPercent, searchTerm} = state;
    const {setActiveTab, setSearchTerm, handleProblemClick, handleBackToContests} = actions;

    const prefix = getProblemRoutePrefix(location.pathname);
    const [addParticipantsOpen, setAddParticipantsOpen] = useState(false);

    const deleteProblemMutation = useMutation({
        mutationFn: (contestProblemId) => deleteContestProblem(contest.id, contestProblemId),
        onSuccess: () => {
            showSuccess("Đã gỡ bài tập khỏi kỳ thi!");
            queryClient.invalidateQueries({queryKey: ["adminContestProblems", contest?.id]});
            queryClient.invalidateQueries({queryKey: ["contestProblems", contest?.slug]});
            queryClient.invalidateQueries({queryKey: ["contest", contest?.slug]});
        },
        onError: (err) => {
            showError(err?.response?.data?.message || "Không thể gỡ bài tập đã có lượt nộp!");
        }
    });

    const disqualifyMutation = useMutation({
        mutationFn: (participantId) => disqualifyParticipant(contest.id, participantId),
        onSuccess: () => {
            showSuccess("Đã loại thí sinh khỏi kỳ thi!");
            queryClient.invalidateQueries({queryKey: ["contestParticipants", contest?.slug]});
            queryClient.invalidateQueries({queryKey: ["contest", contest?.slug]});
        },
        onError: (err) => {
            showError(err?.response?.data?.message || "Có lỗi xảy ra khi loại thí sinh!");
        }
    });

    const restoreMutation = useMutation({
        mutationFn: (participantId) => restoreParticipant(contest.id, participantId),
        onSuccess: () => {
            showSuccess("Đã khôi phục quyền thi cho thí sinh!");
            queryClient.invalidateQueries({queryKey: ["contestParticipants", contest?.slug]});
            queryClient.invalidateQueries({queryKey: ["contest", contest?.slug]});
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

    const isUpcoming = contest.status === "UPCOMING";

    return (
        <Box sx={{pb: 6}}>
            <ContestHeader
                contest={contest}
                formattedTime={formattedTime}
                progressPercent={progressPercent}
                onBackClick={handleBackToContests}
            />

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
                            label={`Danh sách bài thi (${problems.length})`}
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
                        label={`Danh sách thí sinh (${participants.length})`}
                    />
                    <Tab
                        value="rules"
                        icon={<InfoOutlined sx={{fontSize: 18}} />}
                        iconPosition="start"
                        label="Thể lệ & Quy định"
                    />
                </Tabs>
            </Card>

            {activeTab === "problems" && canViewProblems && (
                <ContestProblemList
                    problems={problems}
                    onProblemClick={handleProblemClick}
                    isUpcoming={isUpcoming}
                    canManage={canManage}
                    onAddProblemClick={() => navigate(`${prefix}/contests/${contest?.slug || contest?.id}/problems/manage`)}
                    onDeleteProblem={(p) => deleteProblemMutation.mutate(p.contestProblemId || p.id)}
                />
            )}

            {activeTab === "leaderboard" && (
                <ContestLeaderboard
                    leaderboard={leaderboard}
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                    isUpcoming={isUpcoming}
                />
            )}

            {activeTab === "participants" && (
                <ContestParticipants
                    participants={participants}
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                    canManage={canManage}
                    onAddParticipantsClick={() => setAddParticipantsOpen(true)}
                    onDisqualify={(participantId) => disqualifyMutation.mutate(participantId)}
                    onRestore={(participantId) => restoreMutation.mutate(participantId)}
                    isPrivateContest={contest.visibility === "PRIVATE"}
                />
            )}

            {activeTab === "rules" && <ContestRules contest={contest} />}

            <AddContestParticipantsDialog
                open={addParticipantsOpen}
                contestId={contest.id}
                contestSlug={contest.slug}
                existingParticipants={participants}
                onClose={() => setAddParticipantsOpen(false)}
            />
        </Box>
    );
};
