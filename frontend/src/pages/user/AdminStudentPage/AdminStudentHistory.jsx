import {useState} from "react";
import {Alert, Box, LinearProgress, MenuItem, TablePagination, TextField} from "@mui/material";
import {useQuery} from "@tanstack/react-query";
import {getAdminStudentSubmissions} from "@services/userService.js";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {getVerdictTagProps} from "@utils/submission/submissionHelpers.js";
import {StudentSubmissionTable} from "./StudentSubmissionTable.jsx";

const VERDICTS = ["ACCEPTED", "WRONG_ANSWER", "RUNTIME_ERROR", "TIME_LIMIT_EXCEEDED", "OUTPUT_LIMIT_EXCEEDED"];
const EMPTY_FILTERS = {source: "", verdict: "", from: "", to: ""};

export const AdminStudentHistory = ({id, onSelect}) => {
    const [filters, setFilters] = useState(EMPTY_FILTERS);
    const [page, setPage] = useState(0);
    const [size, setSize] = useState(20);
    const {source, verdict, from, to} = filters;
    const invalidRange = Boolean(from && to && from > to);
    const history = useQuery({
        queryKey: ["admin-student", id, "submissions", filters, page, size],
        queryFn: () => getAdminStudentSubmissions(id, {
            source: source || undefined,
            verdict: verdict || undefined,
            from: from || undefined,
            to: to || undefined,
            page,
            size
        }),
        enabled: !invalidRange
    });

    const changeFilter = (event) => {
        const {name, value} = event.target;
        setFilters((current) => ({...current, [name]: value}));
        setPage(0);
    };

    return (
        <DashboardCard title="Lịch sử nộp bài">
            <Box sx={{display: "grid", gridTemplateColumns: {xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", lg: "repeat(4, minmax(0, 1fr))"}, gap: 1.5}}>
                <TextField select name="source" label="Nguồn" value={source} onChange={changeFilter} size="small">
                    <MenuItem value="">Tất cả nguồn</MenuItem>
                    <MenuItem value="PRACTICE">Luyện tập</MenuItem>
                    <MenuItem value="CONTEST">Kỳ thi</MenuItem>
                </TextField>
                <TextField select name="verdict" label="Kết quả" value={verdict} onChange={changeFilter} size="small">
                    <MenuItem value="">Tất cả kết quả</MenuItem>
                    {VERDICTS.map((value) => <MenuItem key={value} value={value}>{getVerdictTagProps(value).label}</MenuItem>)}
                </TextField>
                <TextField type="date" name="from" label="Từ ngày" value={from} onChange={changeFilter}
                    size="small" slotProps={{inputLabel: {shrink: true}}} />
                <TextField type="date" name="to" label="Đến ngày" value={to} onChange={changeFilter}
                    size="small" slotProps={{inputLabel: {shrink: true}}} />
            </Box>

            {invalidRange && <Alert severity="warning">Ngày kết thúc phải từ ngày bắt đầu trở đi.</Alert>}
            {!invalidRange && history.isPending && <LinearProgress aria-label="Đang tải lịch sử" />}
            {!invalidRange && history.isError && <Alert severity="error">Không tải được lịch sử nộp bài.</Alert>}
            {!invalidRange && history.data && (
                <>
                    <StudentSubmissionTable submissions={history.data.content} onSelect={onSelect}
                        emptyMessage={Object.values(filters).some(Boolean) ? "Không có lượt nộp khớp bộ lọc." : undefined} />
                    <TablePagination component="div" count={history.data.totalElements}
                        page={Math.min(page, Math.max(0, history.data.totalPages - 1))}
                        onPageChange={(_, value) => setPage(value)}
                        rowsPerPage={size}
                        onRowsPerPageChange={(event) => {
                            setSize(Number(event.target.value));
                            setPage(0);
                        }}
                        rowsPerPageOptions={[10, 20, 50]}
                        labelRowsPerPage="Số dòng"
                        labelDisplayedRows={({from, to, count}) => `${from}–${to} / ${count}`}
                        getItemAriaLabel={(type) => type === "next" ? "Trang sau" : "Trang trước"}
                        sx={{"& .MuiTablePagination-toolbar": {pl: 0}}}
                    />
                </>
            )}
        </DashboardCard>
    );
};
