import {useMemo} from "react";
import {
    Avatar,
    Box,
    Button,
    Card,
    Chip,
    CircularProgress,
    IconButton,
    InputAdornment,
    TextField,
    Typography
} from "@mui/material";
import {
    CheckCircleOutlined,
    DeleteOutlined,
    HowToRegOutlined,
    PeopleOutlined,
    RemoveCircleOutlineOutlined,
    Search
} from "@mui/icons-material";
import {ResponsiveTable} from "@ui/table/ResponsiveTable.jsx";

export const CurrentParticipantsPanel = ({
    filteredCurrentParticipants = [],
    currentSearch = "",
    setCurrentSearch,
    isParticipantsLoading = false,
    disqualifyMutation,
    restoreMutation,
    removeMutation
}) => {
    const columns = useMemo(() => [
        {
            id: "name",
            label: "Thí sinh",
            sortable: false,
            minWidth: 160,
            render: (item) => {
                const isDisqualified = item.status === "DISQUALIFIED";
                return (
                    <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                        <Avatar
                            src={item.avatarUrl || undefined}
                            alt={item.name || "Thí sinh"}
                            sx={{width: 30, height: 30, fontSize: 12, bgcolor: isDisqualified ? "error.main" : "primary.main", flexShrink: 0}}
                        >
                            {item.name?.charAt(0) || "U"}
                        </Avatar>
                        <Box sx={{minWidth: 0}}>
                            <Typography variant="body2" sx={{fontWeight: 600}}>
                                {item.name || "Thí sinh"}
                            </Typography>
                            <Typography variant="caption" sx={{color: "text.secondary"}}>
                                {item.email || "—"}
                            </Typography>
                        </Box>
                    </Box>
                );
            }
        },
        {
            id: "status",
            label: "Trạng thái",
            sortable: false,
            minWidth: 120,
            render: (item) => {
                const isDisqualified = item.status === "DISQUALIFIED";
                return (
                    <Chip
                        size="small"
                        color={isDisqualified ? "error" : "success"}
                        variant="outlined"
                        label={isDisqualified ? "Mất quyền thi" : "Hợp lệ"}
                        sx={{fontWeight: 700, fontSize: "0.75rem", borderRadius: 1}}
                    />
                );
            }
        },
        {
            id: "action",
            label: "Thao tác",
            align: "right",
            sortable: false,
            minWidth: 160,
            render: (item) => {
                const isDisqualified = item.status === "DISQUALIFIED";
                const participantId = item.id || item.participantId;
                const userId = item.userId || item.id;

                return (
                    <Box sx={{display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 0.5}}>
                        {isDisqualified ? (
                            <Button
                                variant="outlined"
                                color="success"
                                size="small"
                                startIcon={<CheckCircleOutlined sx={{fontSize: 16}} />}
                                disabled={restoreMutation.isPending}
                                onClick={() => restoreMutation.mutate(participantId)}
                                sx={{borderRadius: 1, textTransform: "none", fontWeight: 600, fontSize: "0.75rem", px: 1.25, py: 0.35, whiteSpace: "nowrap"}}
                            >
                                Khôi phục quyền
                            </Button>
                        ) : (
                            <Button
                                variant="outlined"
                                color="error"
                                size="small"
                                startIcon={<RemoveCircleOutlineOutlined sx={{fontSize: 16}} />}
                                disabled={disqualifyMutation.isPending}
                                onClick={() => disqualifyMutation.mutate(participantId)}
                                sx={{borderRadius: 1, textTransform: "none", fontWeight: 600, fontSize: "0.75rem", px: 1.25, py: 0.35, whiteSpace: "nowrap"}}
                            >
                                Hủy quyền thi
                            </Button>
                        )}
                        <IconButton
                            size="small"
                            color="error"
                            disabled={removeMutation.isPending}
                            onClick={() => removeMutation.mutate([Number(userId)])}
                            title="Gỡ khỏi kỳ thi"
                        >
                            <DeleteOutlined sx={{fontSize: 18}} />
                        </IconButton>
                    </Box>
                );
            }
        }
    ], [disqualifyMutation, removeMutation, restoreMutation]);

    return (
        <Card
            elevation={0}
            sx={{
                p: 2.5,
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                height: "100%",
                display: "flex",
                flexDirection: "column"
            }}
        >
            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                    <PeopleOutlined sx={{fontSize: 22, color: "success.main"}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        Danh sách thí sinh trong kỳ thi ({filteredCurrentParticipants.length})
                    </Typography>
                </Box>
            </Box>

            <TextField
                size="small"
                placeholder="Tìm kiếm trong danh sách kỳ thi..."
                value={currentSearch}
                onChange={(e) => setCurrentSearch(e.target.value)}
                slotProps={{
                    input: {
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search sx={{fontSize: 20, color: "text.secondary"}} />
                            </InputAdornment>
                        )
                    }
                }}
                sx={{mb: 2, width: "100%"}}
            />

            {isParticipantsLoading ? (
                <Box sx={{py: 6, textAlign: "center"}}><CircularProgress size={28} /></Box>
            ) : filteredCurrentParticipants.length === 0 ? (
                <Box sx={{py: 6, textAlign: "center"}}>
                    <HowToRegOutlined sx={{fontSize: 44, color: "text.disabled", mb: 1}} />
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Chưa có thí sinh nào trong kỳ thi này.
                    </Typography>
                </Box>
            ) : (
                <Box sx={{flex: 1, minHeight: 0, overflowY: "auto"}}>
                    <ResponsiveTable
                        columns={columns}
                        data={filteredCurrentParticipants}
                        keyExtractor={(item) => item.id || item.userId}
                        tableMinWidth={460}
                    />
                </Box>
            )}
        </Card>
    );
};
