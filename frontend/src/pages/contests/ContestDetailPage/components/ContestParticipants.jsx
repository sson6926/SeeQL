import {Avatar, Box, Button, Card, Chip, InputAdornment, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography} from "@mui/material";
import {Add, CheckCircleOutlined, HowToRegOutlined, PeopleOutlined, RemoveCircleOutlineOutlined, Search} from "@mui/icons-material";
import dayjs from "dayjs";
import {ServerPagination} from "@ui/pagination/ServerPagination.jsx";

export const ContestParticipants = ({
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
    const resolvedTotalCount = totalCount ?? participants.length;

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
                                {canManage && canEditContest && (
                                    <TableCell sx={{fontWeight: 700, width: 140, textAlign: "right"}}>Thao tác</TableCell>
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {participants.map((item, index) => {
                                const isDisqualified = item.status === "DISQUALIFIED";
                                const formattedDate = item.registeredAt ? dayjs(item.registeredAt).format("DD/MM/YYYY HH:mm") : "—";
                                const participantId = item.id || item.participantId;

                                return (
                                    <TableRow
                                        key={item.id || item.userId || index}
                                        hover
                                        sx={{"&:last-child td, &:last-child th": {border: 0}}}
                                    >
                                        <TableCell sx={{textAlign: "center"}}>
                                            <Typography variant="body2" sx={{fontWeight: 700, color: "text.secondary"}}>
                                                #{page * pageSize + index + 1}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                                                <Avatar sx={{width: 32, height: 32, fontSize: 13, bgcolor: "divider", color: "text.primary"}}>
                                                    {item.name ? item.name.charAt(0).toUpperCase() : "U"}
                                                </Avatar>
                                                <Typography variant="body2" sx={{fontWeight: 700}}>
                                                    {item.name || "Thí sinh ẩn danh"}
                                                </Typography>
                                            </Box>
                                        </TableCell>
                                        <TableCell sx={{textAlign: "center"}}>
                                            <Chip
                                                icon={isDisqualified ? <RemoveCircleOutlineOutlined sx={{fontSize: 14}} /> : <CheckCircleOutlined sx={{fontSize: 14}} />}
                                                label={isDisqualified ? "Mất quyền thi" : "Đã đăng ký"}
                                                color={isDisqualified ? "error" : "success"}
                                                size="small"
                                                variant="outlined"
                                                sx={{borderRadius: 1, fontWeight: 700, fontSize: "0.75rem"}}
                                            />
                                        </TableCell>
                                        <TableCell sx={{textAlign: "right"}}>
                                            <Typography variant="body2" sx={{color: "text.secondary"}}>
                                                {formattedDate}
                                            </Typography>
                                        </TableCell>
                                        {canManage && canEditContest && (
                                            <TableCell sx={{textAlign: "right"}}>
                                                {isDisqualified ? (
                                                    <Button
                                                        size="small"
                                                        variant="outlined"
                                                        color="success"
                                                        startIcon={<CheckCircleOutlined sx={{fontSize: 16}} />}
                                                        onClick={() => onRestore?.(participantId)}
                                                        sx={{borderRadius: 1, textTransform: "none", fontWeight: 600, fontSize: "0.75rem", px: 1.5, py: 0.5, whiteSpace: "nowrap"}}
                                                    >
                                                        Khôi phục quyền
                                                    </Button>
                                                ) : (
                                                    <Button
                                                        size="small"
                                                        variant="outlined"
                                                        color="error"
                                                        startIcon={<RemoveCircleOutlineOutlined sx={{fontSize: 16}} />}
                                                        onClick={() => onDisqualify?.(participantId)}
                                                        sx={{borderRadius: 1, textTransform: "none", fontWeight: 600, fontSize: "0.75rem", px: 1.5, py: 0.5, whiteSpace: "nowrap"}}
                                                    >
                                                        Hủy quyền thi
                                                    </Button>
                                                )}
                                            </TableCell>
                                        )}
                                    </TableRow>
                                );
                            })}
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
        </Card>
    );
};
