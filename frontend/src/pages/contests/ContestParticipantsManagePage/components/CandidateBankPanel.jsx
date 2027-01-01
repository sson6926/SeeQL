import {
    Avatar,
    Box,
    Button,
    Card,
    Checkbox,
    CircularProgress,
    InputAdornment,
    Pagination,
    TextField,
    Typography
} from "@mui/material";
import {Add, PersonAddOutlined, Search} from "@mui/icons-material";

export const CandidateBankPanel = ({
    filteredAvailableStudents = [],
    selectedUserIds = new Set(),
    bankSearch = "",
    setBankSearch,
    page = 1,
    totalPages = 1,
    totalCount,
    onPageChange,
    isUsersLoading = false,
    isPending = false,
    onToggleAll,
    onToggleUser,
    onAddSelected
}) => {
    const selectedOnPageCount = filteredAvailableStudents.filter((u) => selectedUserIds.has(u.id)).length;
    const allOnPageSelected = filteredAvailableStudents.length > 0 && selectedOnPageCount === filteredAvailableStudents.length;
    const someOnPageSelected = selectedOnPageCount > 0 && selectedOnPageCount < filteredAvailableStudents.length;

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
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1,
                    mb: 2
                }}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 1, minWidth: 0}}>
                    <PersonAddOutlined sx={{fontSize: 22, color: "primary.main", flexShrink: 0}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        Học viên có thể thêm ({totalCount ?? filteredAvailableStudents.length})
                    </Typography>
                </Box>
                {selectedUserIds.size > 0 && (
                    <Button
                        variant="contained"
                        size="small"
                        startIcon={<Add sx={{fontSize: 18}} />}
                        disabled={isPending}
                        onClick={onAddSelected}
                        sx={{
                            textTransform: "none",
                            fontWeight: 700,
                            borderRadius: 1.5,
                            whiteSpace: "nowrap",
                            flexShrink: 0,
                            px: 1.75,
                            height: 32,
                            boxShadow: "none"
                        }}
                    >
                        Thêm ({selectedUserIds.size})
                    </Button>
                )}
            </Box>

            <TextField
                size="small"
                placeholder="Tìm kiếm theo tên hoặc email..."
                value={bankSearch}
                onChange={(e) => setBankSearch(e.target.value)}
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

            {isUsersLoading ? (
                <Box sx={{py: 6, textAlign: "center"}}><CircularProgress size={28} /></Box>
            ) : filteredAvailableStudents.length === 0 ? (
                <Box sx={{py: 6, textAlign: "center"}}>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Không còn học viên nào khả dụng để thêm.
                    </Typography>
                </Box>
            ) : (
                <Box sx={{flex: 1, minHeight: 0, overflowY: "auto"}}>
                    <Box sx={{display: "flex", alignItems: "center", px: 1, py: 0.5, borderBottom: "1px solid", borderColor: "divider"}}>
                        <Checkbox
                            size="small"
                            checked={allOnPageSelected}
                            indeterminate={someOnPageSelected}
                            onChange={onToggleAll}
                        />
                        <Typography variant="caption" sx={{fontWeight: 700, color: "text.secondary"}}>
                            Chọn tất cả ({filteredAvailableStudents.length})
                        </Typography>
                    </Box>
                    {filteredAvailableStudents.map((u) => {
                        const isChecked = selectedUserIds.has(u.id);
                        return (
                            <Box
                                key={u.id}
                                onClick={() => onToggleUser(u.id)}
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1.5,
                                    px: 1,
                                    py: 1,
                                    borderRadius: 1,
                                    cursor: "pointer",
                                    "&:hover": {bgcolor: "action.hover"}
                                }}
                            >
                                <Checkbox size="small" checked={isChecked} />
                                <Avatar
                                    src={u.avatarUrl || undefined}
                                    alt={u.name || u.username || "Thí sinh"}
                                    sx={{width: 32, height: 32, fontSize: 13, bgcolor: "primary.main"}}
                                >
                                    {u.name?.charAt(0) || "U"}
                                </Avatar>
                                <Box sx={{minWidth: 0, flex: 1}}>
                                    <Typography variant="body2" sx={{fontWeight: 600}} noWrap>
                                        {u.name || u.username}
                                    </Typography>
                                    <Typography variant="caption" sx={{color: "text.secondary"}} noWrap>
                                        {u.email || `@${u.username}`}
                                    </Typography>
                                </Box>
                            </Box>
                        );
                    })}
                </Box>
            )}

            {totalPages > 1 && (
                <Box sx={{pt: 1.5, mt: 1, borderTop: "1px solid", borderColor: "divider", display: "flex", justifyContent: "center"}}>
                    <Pagination
                        size="small"
                        color="primary"
                        page={page}
                        count={totalPages}
                        onChange={(_e, val) => onPageChange?.(val)}
                    />
                </Box>
            )}
        </Card>
    );
};
