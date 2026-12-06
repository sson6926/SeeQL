import {useMemo, useState} from "react";
import {Box, Button, InputAdornment, TextField, Typography} from "@mui/material";
import {CodeOutlined, SearchOutlined} from "@mui/icons-material";
import {ResponsiveTable} from "@ui/table/ResponsiveTable.jsx";
import {ViewModeToggle} from "@ui/table/ViewModeToggle.jsx";
import {ServerPagination} from "@ui/pagination/ServerPagination.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getVerdictTagProps} from "@utils/submission/submissionHelpers.js";
import {ContestSubmissionCard} from "./ContestSubmissionCard.jsx";

export const ContestProblemAdminSubmissionsTab = ({
    submissions = [],
    searchTerm = "",
    onSearchChange,
    onViewCode,
    canViewSourceCode = true
}) => {
    const [viewMode, setViewMode] = useState("table");
    const [page, setPage] = useState(0);
    const [pageSize, setPageSize] = useState(20);

    const paginatedSubmissions = useMemo(() => {
        const start = page * pageSize;
        return submissions.slice(start, start + pageSize);
    }, [submissions, page, pageSize]);

    const columns = useMemo(() => [
        {
            id: "name",
            label: "Thí sinh",
            sortable: false,
            minWidth: 140,
            render: (sub) => (
                <Typography variant="body2" sx={{fontWeight: 600}}>
                    {sub.name || sub.username || "Thí sinh"}
                </Typography>
            )
        },
        {
            id: "status",
            label: "Trạng thái",
            sortable: false,
            minWidth: 120,
            render: (sub) => {
                const vProps = getVerdictTagProps(sub.verdict, sub.status);
                return (
                    <TagBadge color={vProps.color} size="small">
                        {vProps.label}
                    </TagBadge>
                );
            }
        },
        {
            id: "score",
            label: "Điểm",
            align: "center",
            sortable: false,
            minWidth: 90,
            render: (sub) => (
                <Typography variant="body2" sx={{fontWeight: 700, color: "primary.main"}}>
                    {sub.score ?? "—"}
                </Typography>
            )
        },
        {
            id: "testCases",
            label: "Bộ kiểm thử",
            align: "center",
            sortable: false,
            minWidth: 120,
            render: (sub) => (
                <Typography variant="body2" sx={{color: "text.secondary"}}>
                    {sub.passedCount !== undefined && sub.totalCount !== undefined
                        ? `${sub.passedCount}/${sub.totalCount}`
                        : "—"}
                </Typography>
            )
        },
        {
            id: "executionTimeMs",
            label: "Thời gian",
            align: "center",
            sortable: false,
            minWidth: 110,
            render: (sub) => (
                <Typography variant="body2" sx={{color: "text.secondary"}}>
                    {sub.executionTimeMs != null ? `${sub.executionTimeMs} ms` : "—"}
                </Typography>
            )
        },
        {
            id: "submittedAt",
            label: "Thời điểm nộp",
            align: "center",
            sortable: false,
            minWidth: 160,
            render: (sub) => (
                <Typography variant="body2" sx={{color: "text.secondary", whiteSpace: "nowrap"}}>
                    {formatDateTime(sub.submittedAt)}
                </Typography>
            )
        },
        ...(canViewSourceCode ? [{
            id: "action",
            label: "Thao tác",
            align: "right",
            sortable: false,
            minWidth: 150,
            render: (sub) => (
                <Button
                    size="small"
                    variant="outlined"
                    startIcon={<CodeOutlined sx={{fontSize: 16}} />}
                    onClick={() => onViewCode(sub.id)}
                    sx={{
                        borderRadius: 1,
                        textTransform: "none",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        py: 0.25,
                        px: 1.25,
                        whiteSpace: "nowrap"
                    }}
                >
                    Xem mã nguồn
                </Button>
            )
        }] : [])
    ], [canViewSourceCode, onViewCode]);

    return (
        <Box sx={{p: {xs: 2, md: 3}}}>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1.5,
                    mb: 2.5
                }}
            >
                <TextField
                    size="small"
                    placeholder="Tìm theo tên thí sinh..."
                    value={searchTerm}
                    onChange={(e) => {
                        onSearchChange(e.target.value);
                        setPage(0);
                    }}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchOutlined sx={{fontSize: 18, color: "text.secondary"}} />
                                </InputAdornment>
                            )
                        }
                    }}
                    sx={{maxWidth: 360, width: "100%"}}
                />

                <ViewModeToggle
                    viewMode={viewMode}
                    onChange={setViewMode}
                    sx={{display: "inline-flex"}}
                />
            </Box>

            {viewMode === "table" ? (
                <Box sx={{border: "1px solid", borderColor: "divider", borderRadius: 1.5, overflow: "hidden"}}>
                    <ResponsiveTable
                        columns={columns}
                        data={paginatedSubmissions}
                        keyExtractor={(sub) => sub.id}
                        emptyMessage="Chưa có lượt nộp nào cho bài thi này."
                        tableMinWidth={800}
                    />
                </Box>
            ) : submissions.length === 0 ? (
                <Box sx={{p: 6, textAlign: "center", border: "1px solid", borderColor: "divider", borderRadius: 1.5}}>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Chưa có lượt nộp nào cho bài thi này.
                    </Typography>
                </Box>
            ) : (
                <Box sx={{display: "flex", flexDirection: "column", gap: 1.5}}>
                    {paginatedSubmissions.map((sub) => (
                        <ContestSubmissionCard
                            key={sub.id}
                            sub={sub}
                            onViewCode={onViewCode}
                            canViewSourceCode={canViewSourceCode}
                        />
                    ))}
                </Box>
            )}

            <ServerPagination
                page={page}
                pageSize={pageSize}
                rowCount={submissions.length}
                onPageChange={setPage}
                onPageSizeChange={(newSize) => {
                    setPageSize(newSize);
                    setPage(0);
                }}
                pageSizeOptions={[20, 50, 100]}
            />
        </Box>
    );
};
