import {useMemo} from "react";
import {
    Box,
    Button,
    Chip,
    CircularProgress,
    InputAdornment,
    Pagination,
    Paper,
    Stack,
    TextField,
    Typography
} from "@mui/material";
import {Add, Check, MenuBookOutlined, Search} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {FormSelect} from "@ui/form/FormSelect.jsx";
import {ResponsiveTable} from "@ui/table/ResponsiveTable.jsx";
import {getDifficultyTagProps, getProblemTopicDisplay} from "@utils/problem/problemHelpers.js";

const DIFFICULTIES = [
    {key: "ALL", label: "Tất cả"},
    {key: "EASY", label: "Dễ"},
    {key: "MEDIUM", label: "Trung bình"},
    {key: "HARD", label: "Khó"}
];

export const ProblemBankPanel = ({
    bankProblems = [],
    selectedProblemIdSet = new Set(),
    searchTerm = "",
    onSearchChange = () => {},
    difficultyFilter = "ALL",
    onDifficultyChange = () => {},
    topicFilter = "ALL",
    onTopicChange = () => {},
    topicOptions = [{value: "ALL", label: "Tất cả chủ đề"}],
    page = 1,
    totalPages = 1,
    totalCount = 0,
    isLoading = false,
    onPageChange = () => {},
    onAddProblem = () => {}
}) => {
    const columns = useMemo(() => [
        {
            id: "title",
            label: "Bài tập",
            sortable: false,
            minWidth: 180,
            render: (prob) => {
                const topicDisplay = getProblemTopicDisplay(prob);
                return (
                    <>
                        <Typography variant="body2" sx={{fontWeight: 600, lineHeight: 1.35, wordBreak: "break-word"}}>
                            {prob.title}
                        </Typography>
                        <Typography
                            variant="caption"
                            noWrap
                            title={topicDisplay}
                            sx={{color: "text.secondary", display: "block", mt: 0.25, maxWidth: 240}}
                        >
                            {topicDisplay || "Chưa gắn chủ đề"}
                            {prob.visibility === "PRIVATE" ? " · Nội bộ" : ""}
                        </Typography>
                    </>
                );
            }
        },
        {
            id: "difficulty",
            label: "Độ khó",
            sortable: false,
            minWidth: 96,
            whiteSpace: "nowrap",
            render: (prob) => {
                const tagProps = getDifficultyTagProps(prob.difficulty);
                return (
                    <TagBadge color={tagProps.color} size="small">
                        {tagProps.label}
                    </TagBadge>
                );
            }
        },
        {
            id: "action",
            label: "Thao tác",
            align: "right",
            sortable: false,
            minWidth: 92,
            whiteSpace: "nowrap",
            render: (prob) => {
                const isAdded = selectedProblemIdSet.has(String(prob.id));
                return (
                    <Button
                        size="small"
                        variant={isAdded ? "text" : "outlined"}
                        disabled={isAdded}
                        startIcon={isAdded ? <Check sx={{fontSize: 15}} /> : <Add sx={{fontSize: 15}} />}
                        onClick={() => onAddProblem(prob)}
                        sx={{
                            borderRadius: 1,
                            textTransform: "none",
                            fontWeight: 600,
                            fontSize: "0.75rem",
                            px: 1,
                            py: 0.35,
                            whiteSpace: "nowrap"
                        }}
                    >
                        {isAdded ? "Đã thêm" : "Thêm"}
                    </Button>
                );
            }
        }
    ], [onAddProblem, selectedProblemIdSet]);

    return (
        <Paper
            elevation={0}
            sx={{
                p: 2,
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden"
            }}
        >
            <Box sx={{display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.5, flexShrink: 0}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                    <MenuBookOutlined sx={{color: "primary.main", fontSize: 20}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        Ngân hàng bài tập
                    </Typography>
                </Box>
                <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 600}}>
                    {totalCount} bài tập khả dụng
                </Typography>
            </Box>

            <Box sx={{display: "flex", gap: 1, mb: 1.25, flexShrink: 0, flexWrap: {xs: "wrap", sm: "nowrap"}}}>
                <TextField
                    size="small"
                    fullWidth
                    placeholder="Tìm kiếm bài tập theo tên..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search sx={{color: "text.secondary", fontSize: 18}} />
                                </InputAdornment>
                            )
                        }
                    }}
                    sx={{
                        flex: 1,
                        "& .MuiOutlinedInput-root": {borderRadius: 1.5, bgcolor: "action.hover"}
                    }}
                />
                <Box sx={{width: {xs: "100%", sm: 170}, flexShrink: 0}}>
                    <FormSelect
                        value={topicFilter}
                        onChange={(e) => onTopicChange(e.target.value)}
                        options={topicOptions}
                    />
                </Box>
            </Box>

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 1.5,
                    gap: 1,
                    flexShrink: 0,
                    flexWrap: "wrap"
                }}
            >
                <Stack direction="row" spacing={0.75} sx={{flexWrap: "wrap", gap: 0.5}}>
                    {DIFFICULTIES.map((diff) => (
                        <Chip
                            key={diff.key}
                            label={diff.label}
                            size="small"
                            clickable
                            onClick={() => onDifficultyChange(diff.key)}
                            color={difficultyFilter === diff.key ? "primary" : "default"}
                            variant={difficultyFilter === diff.key ? "filled" : "outlined"}
                            sx={{fontWeight: 600, fontSize: "0.75rem", height: 24, borderRadius: 1}}
                        />
                    ))}
                </Stack>

                {totalPages > 1 && (
                    <Pagination
                        count={totalPages}
                        page={page}
                        onChange={(_, val) => onPageChange(val)}
                        size="small"
                        color="primary"
                        sx={{
                            "& .MuiPaginationItem-root": {minWidth: 26, height: 26, fontSize: "0.75rem"}
                        }}
                    />
                )}
            </Box>

            {isLoading ? (
                <Box sx={{py: 6, textAlign: "center", my: "auto"}}>
                    <CircularProgress size={26} />
                </Box>
            ) : (
                <Box
                    sx={{
                        flex: 1,
                        minHeight: 0,
                        overflowY: "auto",
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 1.5,
                        "&::-webkit-scrollbar": {width: 5},
                        "&::-webkit-scrollbar-thumb": {bgcolor: "divider", borderRadius: 3}
                    }}
                >
                    <ResponsiveTable
                        columns={columns}
                        data={bankProblems}
                        keyExtractor={(prob) => prob.id}
                        emptyMessage="Không tìm thấy bài tập phù hợp."
                        tableMinWidth={400}
                    />
                </Box>
            )}
        </Paper>
    );
};
