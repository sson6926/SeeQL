import {
    Box,
    Button,
    CircularProgress,
    Grid,
    Typography
} from "@mui/material";
import {ArrowBack} from "@mui/icons-material";
import {useContestParticipantsManage} from "./useContestParticipantsManage.js";
import {CandidateBankPanel} from "./components/CandidateBankPanel.jsx";
import {CurrentParticipantsPanel} from "./components/CurrentParticipantsPanel.jsx";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";

export const ContestParticipantsManagePage = () => {
    const {
        contest,
        contestSlug,
        prefix,
        navigate,
        isContestLoading,
        bankSearch,
        setBankSearch,
        candidatePage,
        setCandidatePage,
        totalCandidatePages,
        totalCandidateCount,
        currentSearch,
        setCurrentSearch,
        selectedUserIds,
        filteredAvailableStudents,
        filteredCurrentParticipants,
        isUsersLoading,
        isParticipantsLoading,
        addMutation,
        removeMutation,
        disqualifyMutation,
        restoreMutation,
        handleToggleUser,
        handleToggleAllAvailable,
        handleAddSelected
    } = useContestParticipantsManage();

    useDocumentTitle(contest?.title ? `Thí sinh kỳ thi ${contest.title}` : "Quản lý thí sinh");

    if (isContestLoading) {
        return (
            <Box sx={{display: "flex", justifyContent: "center", alignItems: "center", minHeight: "50vh"}}>
                <CircularProgress size={36} />
            </Box>
        );
    }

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
            <Box sx={{mb: 2, flexShrink: 0}}>
                <Button
                    variant="text"
                    color="inherit"
                    startIcon={<ArrowBack sx={{fontSize: 18}} />}
                    onClick={() => navigate(`${prefix}/contests/${contestSlug}`)}
                    sx={{
                        mb: 1,
                        px: 0.5,
                        py: 0.25,
                        minHeight: "auto",
                        textTransform: "none",
                        fontWeight: 600,
                        fontSize: "0.85rem",
                        color: "text.secondary",
                        "&:hover": {color: "text.primary", bgcolor: "transparent"}
                    }}
                >
                    Quay lại kỳ thi
                </Button>
                <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.2rem", sm: "1.35rem", md: "1.4rem"}, wordBreak: "break-word"}}>
                    Quản lý thí sinh: {contest?.title || contestSlug}
                </Typography>
                <Typography variant="caption" sx={{color: "text.secondary", display: "block", mt: 0.5}}>
                    Chỉ định học viên tham gia kỳ thi kín và quản lý trạng thái thi của từng cá nhân.
                </Typography>
            </Box>

            <Grid
                container
                spacing={2.5}
                sx={{
                    flex: 1,
                    minHeight: 0,
                    overflow: {xs: "visible", lg: "hidden"},
                    alignItems: "stretch"
                }}
            >
                <Grid size={{xs: 12, lg: 5}} sx={{height: {xs: 520, lg: "100%"}, minHeight: {xs: 420, lg: 0}, overflow: "hidden"}}>
                    <CandidateBankPanel
                        filteredAvailableStudents={filteredAvailableStudents}
                        selectedUserIds={selectedUserIds}
                        bankSearch={bankSearch}
                        setBankSearch={setBankSearch}
                        page={candidatePage}
                        totalPages={totalCandidatePages}
                        totalCount={totalCandidateCount}
                        onPageChange={setCandidatePage}
                        isUsersLoading={isUsersLoading}
                        isPending={addMutation.isPending}
                        onToggleAll={handleToggleAllAvailable}
                        onToggleUser={handleToggleUser}
                        onAddSelected={handleAddSelected}
                    />
                </Grid>

                <Grid size={{xs: 12, lg: 7}} sx={{height: {xs: 520, lg: "100%"}, minHeight: {xs: 420, lg: 0}, overflow: "hidden"}}>
                    <CurrentParticipantsPanel
                        filteredCurrentParticipants={filteredCurrentParticipants}
                        currentSearch={currentSearch}
                        setCurrentSearch={setCurrentSearch}
                        isParticipantsLoading={isParticipantsLoading}
                        disqualifyMutation={disqualifyMutation}
                        restoreMutation={restoreMutation}
                        removeMutation={removeMutation}
                    />
                </Grid>
            </Grid>
        </Box>
    );
};
