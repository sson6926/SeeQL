import {useMemo, useState} from "react";
import {useQuery} from "@tanstack/react-query";
import {Avatar, Box, Button, Chip, CircularProgress, InputAdornment, MenuItem, Select, TextField, Typography} from "@mui/material";
import {CodeOutlined, RefreshOutlined, SearchOutlined} from "@mui/icons-material";
import {ResponsiveTable} from "@ui/table/ResponsiveTable.jsx";
import {ViewModeToggle} from "@ui/table/ViewModeToggle.jsx";
import {ServerPagination} from "@ui/pagination/ServerPagination.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getVerdictTagProps} from "@utils/submission/submissionHelpers.js";
import {getContestSubmission, getContestSubmissions} from "@services/contestService.js";
import {getEffectiveContestStatus} from "@hooks/contest/useContestTimer.js";
import {CONTEST_LIVE_POLL_MS, CONTEST_STATUS} from "@constants/contestConstants.js";
import {ContestSubmissionDetailDialog} from "@pages/contests/ContestArenaPage/components/ContestSubmissionDetailDialog.jsx";

export const ContestAllSubmissions = ({contest = {}, canViewSourceCode = true, isStudent = false}) => {
    const contestSlug = contest.slug || contest.id;
    const [viewMode, setViewMode] = useState("table");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedLabel, setSelectedLabel] = useState("ALL");
    const [selectedSubmissionId, setSelectedSubmissionId] = useState(null);
    const [page, setPage] = useState(0);
    const [pageSize, setPageSize] = useState(20);

    const {
        data: submissionsData,
        isLoading,
        isFetching,
        refetch
    } = useQuery({
        queryKey: ["contestAllSubmissions", contestSlug, isStudent ? "me" : "all"],
        queryFn: () => getContestSubmissions(contestSlug, {page: 0, size: 500, me: isStudent}),
        enabled: Boolean(contestSlug),
        refetchInterval: getEffectiveContestStatus(contest) === CONTEST_STATUS.ONGOING ? CONTEST_LIVE_POLL_MS : false
    });

    const {data: detailData, isLoading: isDetailLoading} = useQuery({
        queryKey: ["contestSubmissionDetail", contestSlug, selectedSubmissionId],
        queryFn: () => getContestSubmission(contestSlug, selectedSubmissionId),
        enabled: Boolean(contestSlug && selectedSubmissionId)
    });

    const activeSub = detailData?.data || detailData;
    const displaySql = activeSub?.sql || activeSub?.code;

    const allSubmissions = useMemo(() => {
        const raw = submissionsData?.data?.content || submissionsData?.data || submissionsData?.content || [];
        return Array.isArray(raw) ? raw : [];
    }, [submissionsData]);

    const problemLabels = useMemo(() => {
        const labels = new Set();
        allSubmissions.forEach((s) => {
            if (s.label) labels.add(String(s.label));
        });
        return Array.from(labels).sort();
    }, [allSubmissions]);

    const filteredSubmissions = useMemo(() => {
        let result = allSubmissions;
        if (selectedLabel !== "ALL") {
            result = result.filter((s) => String(s.label || "") === selectedLabel);
        }
        if (searchTerm.trim()) {
            const q = searchTerm.trim().toLowerCase();
            result = result.filter((s) => {
                const displayName = s.username || s.name || s.fullName || s.user?.username || s.user?.name || s.user?.fullName || "";
                return displayName.toLowerCase().includes(q);
            });
        }
        return result;
    }, [allSubmissions, selectedLabel, searchTerm]);

    const paginatedSubmissions = useMemo(() => {
        const start = page * pageSize;
        return filteredSubmissions.slice(start, start + pageSize);
    }, [filteredSubmissions, page, pageSize]);

    const handleSearchChange = (value) => {
        setSearchTerm(value);
        setPage(0);
    };

    const handleLabelChange = (value) => {
        setSelectedLabel(value);
        setPage(0);
    };

    const columns = useMemo(() => [
        ...(!isStudent ? [{
            id: "username",
            label: "Thí sinh",
            sortable: false,
            minWidth: 150,
            render: (sub) => (
                <Typography variant="body2" sx={{fontWeight: 600}}>
                    {sub.username || sub.name || sub.fullName || sub.user?.username || sub.user?.name || sub.user?.fullName || "Thí sinh"}
                </Typography>
            )
        }] : []),
        {
            id: "label",
            label: "Bài thi",
            align: "center",
            sortable: false,
            minWidth: 100,
            render: (sub) => (
                <Typography variant="body2" sx={{fontWeight: 600, textAlign: "center"}}>
                    {sub.label ?? "—"}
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
            id: "executionTimeMs",
            label: "Thời gian",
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
                    onClick={() => setSelectedSubmissionId(sub.id)}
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
    ], [canViewSourceCode, isStudent]);

    return (
        <Box>
            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1.5, mb: 2.5}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap", flex: 1}}>
                    {!isStudent && (
                        <TextField
                            size="small"
                            placeholder="Tìm theo tên thí sinh..."
                            value={searchTerm}
                            onChange={(e) => handleSearchChange(e.target.value)}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <SearchOutlined sx={{fontSize: 18, color: "text.secondary"}} />
                                        </InputAdornment>
                                    )
                                }
                            }}
                            sx={{maxWidth: 320, width: "100%"}}
                        />
                    )}

                    <Select
                        size="small"
                        value={selectedLabel}
                        onChange={(e) => handleLabelChange(e.target.value)}
                        sx={{minWidth: 150, height: 40}}
                    >
                        <MenuItem value="ALL">Tất cả bài thi</MenuItem>
                        {problemLabels.map((lbl) => (
                            <MenuItem key={lbl} value={lbl}>{lbl}</MenuItem>
                        ))}
                    </Select>
                </Box>

                <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                    <Button
                        size="small"
                        variant="outlined"
                        startIcon={<RefreshOutlined sx={{fontSize: 18}} />}
                        onClick={() => refetch()}
                        disabled={isFetching}
                        sx={{
                            borderRadius: 1.5,
                            textTransform: "none",
                            fontWeight: 600,
                            whiteSpace: "nowrap"
                        }}
                    >
                        Làm mới
                    </Button>

                    <ViewModeToggle viewMode={viewMode} onChange={setViewMode} sx={{display: "inline-flex"}} />
                </Box>
            </Box>

            {isLoading ? (
                <Box sx={{py: 6, textAlign: "center"}}><CircularProgress size={32} /></Box>
            ) : viewMode === "table" ? (
                <Box sx={{border: "1px solid", borderColor: "divider", borderRadius: 1.5, overflow: "hidden"}}>
                    <ResponsiveTable
                        columns={columns}
                        data={paginatedSubmissions}
                        keyExtractor={(sub) => sub.id}
                        emptyMessage="Chưa có lượt nộp bài nào trong kỳ thi."
                        tableMinWidth={800}
                    />
                </Box>
            ) : filteredSubmissions.length === 0 ? (
                <Box sx={{p: 6, textAlign: "center", border: "1px solid", borderColor: "divider", borderRadius: 1.5}}>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Chưa có lượt nộp bài nào trong kỳ thi.
                    </Typography>
                </Box>
            ) : (
                <Box sx={{display: "flex", flexDirection: "column", gap: 1.5}}>
                    {paginatedSubmissions.map((sub) => {
                        const vProps = getVerdictTagProps(sub.verdict, sub.status);
                        return (
                            <Box
                                key={sub.id}
                                sx={{
                                    p: 2,
                                    borderRadius: 1.5,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    backgroundColor: "background.paper",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    flexWrap: "wrap",
                                    gap: 2
                                }}
                            >
                                <Box sx={{display: "flex", alignItems: "center", gap: 1.5, minWidth: 160}}>
                                    <Avatar
                                        src={sub.userAvatarUrl || sub.avatarUrl || undefined}
                                        alt={sub.username || sub.name || "Thí sinh"}
                                        sx={{width: 32, height: 32, fontSize: 13, bgcolor: "divider", color: "text.primary"}}
                                    >
                                        {(sub.username || sub.name || "U").charAt(0).toUpperCase()}
                                    </Avatar>
                                    <Box>
                                        <Typography variant="body2" sx={{fontWeight: 700}}>
                                            {sub.username || sub.name || sub.fullName || sub.user?.username || sub.user?.name || sub.user?.fullName || "Thí sinh"}
                                        </Typography>
                                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                                            {formatDateTime(sub.submittedAt)}
                                        </Typography>
                                    </Box>
                                </Box>

                                <Chip
                                    label={sub.label}
                                    size="small"
                                    color="primary"
                                    variant="outlined"
                                    sx={{fontWeight: 700, borderRadius: 1}}
                                />

                                <TagBadge color={vProps.color} size="small">
                                    {vProps.label}
                                </TagBadge>

                                <Box sx={{textAlign: "center", minWidth: 70}}>
                                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Thời gian</Typography>
                                    <Typography variant="body2" sx={{fontWeight: 600}}>
                                        {sub.executionTimeMs != null ? `${sub.executionTimeMs} ms` : "—"}
                                    </Typography>
                                </Box>

                                {canViewSourceCode && (
                                    <Button
                                        size="small"
                                        variant="outlined"
                                        startIcon={<CodeOutlined sx={{fontSize: 16}} />}
                                        onClick={() => setSelectedSubmissionId(sub.id)}
                                        sx={{
                                            borderRadius: 1,
                                            textTransform: "none",
                                            fontSize: "0.75rem",
                                            fontWeight: 600,
                                            py: 0.5,
                                            px: 1.5,
                                            whiteSpace: "nowrap"
                                        }}
                                    >
                                        Xem mã nguồn
                                    </Button>
                                )}
                            </Box>
                        );
                    })}
                </Box>
            )}

            <ServerPagination
                page={page}
                pageSize={pageSize}
                rowCount={filteredSubmissions.length}
                onPageChange={setPage}
                onPageSizeChange={(newSize) => {
                    setPageSize(newSize);
                    setPage(0);
                }}
                pageSizeOptions={[20, 50, 100]}
            />

            <ContestSubmissionDetailDialog
                open={Boolean(selectedSubmissionId)}
                onClose={() => setSelectedSubmissionId(null)}
                activeSub={activeSub}
                isDetailLoading={isDetailLoading}
                displaySql={displaySql}
            />
        </Box>
    );
};
