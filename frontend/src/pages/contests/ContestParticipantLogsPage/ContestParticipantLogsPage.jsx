import {Box, Button, Card, CircularProgress} from "@mui/material";
import {ArrowBack} from "@mui/icons-material";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {DeleteConfirmDialog} from "@ui/modal/DeleteConfirmDialog.jsx";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {useContestParticipantLogs} from "./useContestParticipantLogs.js";
import {ParticipantLogsHeader} from "./components/ParticipantLogsHeader.jsx";
import {ParticipantLogTypeFilter} from "./components/ParticipantLogTypeFilter.jsx";
import {ParticipantLogTable} from "./components/ParticipantLogTable.jsx";

const cardSx = {borderRadius: 1.5, border: "1px solid", borderColor: "divider", backgroundColor: "background.paper", overflow: "hidden"};

export const ContestParticipantLogsPage = () => {
    const {data, filter, moderation, actions} = useContestParticipantLogs();
    const {contest, participant, logs, allLogs, isLoading, isLogsLoading, isLogsError} = data;
    const {activeType, setActiveType} = filter;
    const {isDisqualified, isPending, isConfirmOpen, openConfirm, closeConfirm, confirmDisqualify, restore} = moderation;

    useDocumentTitle(participant?.name ? `Nhật ký giám sát ${participant.name}` : "Nhật ký giám sát");

    if (isLoading) {
        return (
            <Box sx={{display: "flex", justifyContent: "center", alignItems: "center", minHeight: "50vh"}}>
                <CircularProgress size={36} />
            </Box>
        );
    }

    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 2, pb: 4}}>
            <Box>
                <Button
                    variant="text"
                    color="inherit"
                    startIcon={<ArrowBack sx={{fontSize: 18}} />}
                    onClick={actions.goBack}
                    sx={{
                        px: 0.5,
                        py: 0.25,
                        textTransform: "none",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        color: "text.secondary",
                        "&:hover": {color: "text.primary", bgcolor: "transparent"}
                    }}
                >
                    Quay lại kỳ thi{contest?.title ? `: ${contest.title}` : ""}
                </Button>
            </Box>

            {participant ? (
                <>
                    <ParticipantLogsHeader
                        participant={participant}
                        isDisqualified={isDisqualified}
                        isPending={isPending}
                        onDisqualify={openConfirm}
                        onRestore={restore}
                    />

                    <Card elevation={0} sx={cardSx}>
                        <Box
                            sx={{
                                p: 2,
                                borderBottom: "1px solid",
                                borderColor: "divider",
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                flexWrap: "wrap",
                                gap: 1.5
                            }}
                        >
                            <ParticipantLogTypeFilter logs={allLogs} activeType={activeType} onTypeChange={setActiveType} />
                        </Box>
                        <ParticipantLogTable logs={logs} isLoading={isLogsLoading} isError={isLogsError} />
                    </Card>

                    <DeleteConfirmDialog
                        open={isConfirmOpen}
                        onClose={closeConfirm}
                        onConfirm={confirmDisqualify}
                        title="Xác nhận hủy quyền thi?"
                        itemName={participant.name}
                        description="Thí sinh sẽ không thể tiếp tục nộp bài và bị loại khỏi bảng xếp hạng. Bạn có thể khôi phục quyền thi sau."
                        confirmText="Hủy quyền thi"
                        cancelText="Đóng"
                    />
                </>
            ) : (
                <Card elevation={0} sx={cardSx}>
                    <CardEmptyState message="Không tìm thấy thí sinh trong kỳ thi này" />
                </Card>
            )}
        </Box>
    );
};