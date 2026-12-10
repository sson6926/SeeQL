import {useState} from "react";
import {Box, Button, Card, InputAdornment, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography} from "@mui/material";
import {Add, HowToRegOutlined, PeopleOutlined, Search} from "@mui/icons-material";
import {ServerPagination} from "@ui/pagination/ServerPagination.jsx";
import {ContestParticipantRow} from "./ContestParticipantRow.jsx";
import {ContestParticipantLogsDialog} from "./ContestParticipantLogsDialog.jsx";

export const ContestParticipants = ({
    contestId,
    participants = [],
    totalCount,
    page = 0,
    pageSize = 20,
    onPageChange,
    onPageSizeChange,
    searchTerm = "",
    onSearchChange,
    canManage = false,
    canEditContest = false,
    onAddParticipantsClick,
    onDisqualify,
    onRestore,
    isPrivateContest = false
}) => {
    const [logTarget, setLogTarget] = useState(null);
    const resolvedTotalCount = totalCount ?? participants.length;
    const canModerate = canManage && canEditContest;

    return (
        <Card
            elevation={0}
            sx={{
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                overflow: "hidden"
            }}
        >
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
                <TextField
                    size="small"
                    placeholder="Tìm kiếm theo tên thí sinh..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search sx={{fontSize: 20, color: "text.secondary"}} />
                                </InputAdornment>
                            )
                        }
                    }}
                    sx={{maxWidth: 360, width: "100%"}}
                />

                <Box sx={{display: "flex", alignItems: "center", gap: 2}}>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                        <PeopleOutlined sx={{fontSize: 20, color: "text.secondary"}} />
                        <Typography variant="body2" sx={{fontWeight: 700}}>
                            Tổng cộng: {resolvedTotalCount} thí sinh
                        </Typography>
                    </Box>

                    {canManage && canEditContest && isPrivateContest && (
                        <Button
                            variant="contained"
                            size="small"
                            startIcon={<Add />}
                            onClick={onAddParticipantsClick}
                            sx={{borderRadius: 1.5, textTransform: "none", fontWeight: 700, boxShadow: "none"}}
                        >
                            Thêm thí sinh
                        </Button>
                    )}
                </Box>
            </Box>

            {participants.length === 0 ? (
                <Box sx={{p: 6, textAlign: "center"}}>
                    <HowToRegOutlined sx={{fontSize: 48, color: "text.disabled", mb: 1.5}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700, mb: 0.5}}>
                        Chưa có thí sinh tham gia
                    </Typography>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Danh sách sẽ cập nhật khi có học viên đăng ký hoặc được chỉ định vào kỳ thi.
                    </Typography>
                </Box>
            ) : (
                <TableContainer>
                    <Table sx={{minWidth: 550}}>
                        <TableHead>
                            <TableRow sx={{backgroundColor: "action.hover"}}>
                                <TableCell sx={{fontWeight: 700, width: 80, textAlign: "center"}}>STT</TableCell>
                                <TableCell sx={{fontWeight: 700}}>Họ và tên</TableCell>
                                <TableCell sx={{fontWeight: 700, textAlign: "center"}}>Trạng thái</TableCell>
                                <TableCell sx={{fontWeight: 700, textAlign: "right"}}>Thời gian đăng ký</TableCell>
                                {canModerate && (
                                    <TableCell sx={{fontWeight: 700, width: 140, textAlign: "right"}}>Thao tác</TableCell>
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {participants.map((item, index) => (
                                <ContestParticipantRow
                                    key={item.id || item.userId || index}
                                    item={item}
                                    order={page * pageSize + index + 1}
                                    canModerate={canModerate}
                                    onOpenLogs={setLogTarget}
                                    onDisqualify={onDisqualify}
                                    onRestore={onRestore}
                                />
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {resolvedTotalCount > 0 && (
                <Box sx={{px: 2, pb: 2}}>
                    <ServerPagination
                        page={page}
                        pageSize={pageSize}
                        rowCount={resolvedTotalCount}
                        onPageChange={onPageChange}
                        onPageSizeChange={onPageSizeChange}
                        pageSizeOptions={[20, 50, 100]}
                    />
                </Box>
            )}

            <ContestParticipantLogsDialog contestId={contestId} participant={logTarget} onClose={() => setLogTarget(null)} />
        </Card>
    );
};
