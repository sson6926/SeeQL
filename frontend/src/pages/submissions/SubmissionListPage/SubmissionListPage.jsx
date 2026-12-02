import {useCallback, useMemo, useState} from "react";
import {useLocation} from "react-router-dom";
import {Box, Chip, Typography} from "@mui/material";
import {ResponsiveDataTable} from "@ui/table/ResponsiveDataTable.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getVerdictTagProps} from "@utils/submission/submissionHelpers.js";
import {useSubmissionList} from "./useSubmissionList.js";
import {SubmissionCardItem} from "./components/SubmissionCardItem.jsx";
import {SubmissionDetailModal} from "./components/SubmissionDetailModal.jsx";
import {SubmissionActionMenu} from "./components/SubmissionActionMenu.jsx";
import {useAuth} from "@hooks/auth/useAuth.js";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {getDialectLabel} from "@constants/problemConstants.js";

export const SubmissionListPage = () => {
    useDocumentTitle("Lịch sử nộp bài");

    const location = useLocation();
    const isStudent = location.pathname.startsWith("/student");
    const {data, problemsMap, pagination, detailModal} = useSubmissionList();
    const {user} = useAuth();

    const [actionMenuAnchor, setActionMenuAnchor] = useState(null);
    const [selectedMenuSubmission, setSelectedMenuSubmission] = useState(null);

    const handleActionMenuOpen = useCallback((event, sub) => {
        setActionMenuAnchor(event.currentTarget);
        setSelectedMenuSubmission(sub);
    }, []);

    const handleActionMenuClose = useCallback(() => {
        setActionMenuAnchor(null);
        setSelectedMenuSubmission(null);
    }, []);

    const columns = useMemo(() => {
        const cols = [
            {
                id: "id",
                label: "Mã nộp",
                minWidth: 90,
                whiteSpace: "nowrap",
                render: (sub) => (
                    <Typography variant="body2" sx={{fontWeight: 700, color: "text.primary"}}>
                        #{sub.id}
                    </Typography>
                )
            },
            {
                id: "problem",
                label: "Bài tập",
                minWidth: 200,
                render: (sub) => (
                    <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary"}}>
                        {problemsMap.get(sub.problemId) || `Bài tập #${sub.problemId || ""}`}
                    </Typography>
                )
            }
        ];

        if (!isStudent) {
            cols.push({
                id: "userName",
                label: "Người nộp",
                minWidth: 140,
                render: (sub) => (
                    <Typography variant="body2" sx={{color: "text.primary"}}>
                        {sub.userName || (sub.userId ? `Học viên #${sub.userId}` : "Học viên")}
                    </Typography>
                )
            });
        }

        cols.push(
            {
                id: "dialect",
                label: "Ngôn ngữ",
                minWidth: 100,
                whiteSpace: "nowrap",
                render: (sub) => (
                    <Chip
                        label={getDialectLabel(sub.dialect)}
                        size="small"
                        variant="outlined"
                        sx={{fontWeight: 700, fontSize: "0.75rem", height: 24, borderRadius: 1, borderColor: "divider", backgroundColor: "action.hover"}}
                    />
                )
            },
            {
                id: "verdict",
                label: "Kết quả",
                minWidth: 130,
                whiteSpace: "nowrap",
                render: (sub) => {
                    const badge = getVerdictTagProps(sub.verdict, sub.status);
                    return <TagBadge color={badge.color} size="small">{badge.label}</TagBadge>;
                }
            },
            {
                id: "passedCount",
                label: "Bộ kiểm thử",
                minWidth: 100,
                whiteSpace: "nowrap",
                cellSx: {color: "text.secondary"},
                render: (sub) => (sub.totalCount != null ? `${sub.passedCount ?? 0}/${sub.totalCount}` : "Chưa có")
            },
            {
                id: "submittedAt",
                label: "Thời gian nộp",
                minWidth: 160,
                whiteSpace: "nowrap",
                cellSx: {color: "text.secondary"},
                render: (sub) => formatDateTime(sub.submittedAt)
            }
        );

        return cols;
    }, [isStudent, problemsMap]);

    return (
        <Box sx={{pb: 6}}>
            <Box sx={{mb: 3}}>
                <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                    {isStudent ? "Lịch sử nộp bài" : "Danh sách bài nộp"}
                </Typography>
                <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                    {isStudent
                        ? "Theo dõi và xem lại lịch sử làm bài tập của bạn."
                        : "Theo dõi và kiểm tra lịch sử nộp bài tập của học viên."}
                </Typography>
            </Box>

            <ResponsiveDataTable
                columns={columns}
                data={data.submissions}
                keyExtractor={(item) => item.id}
                pagination={pagination}
                emptyMessage={data.isLoading ? "Đang tải dữ liệu..." : (isStudent ? "Bạn chưa có bài nộp nào." : "Chưa có bài nộp nào.")}
                onRowClick={(sub) => detailModal.openModal(sub)}
                actions={{
                    hasActions: true,
                    onActionClick: handleActionMenuOpen
                }}
                cardConfig={{
                    mobileBreakpoint: "md",
                    cardBorderRadius: 1.5,
                    showViewToggle: true,
                    defaultViewMode: "table",
                    cardGridProps: {xs: 12},
                    renderMobileCard: (sub) => (
                        <SubmissionCardItem
                            submission={sub}
                            isStudent={isStudent}
                            problemTitle={problemsMap.get(sub.problemId)}
                            onViewCode={detailModal.openModal}
                            currentUser={user}
                        />
                    )
                }}
            />

            <SubmissionActionMenu
                anchorEl={actionMenuAnchor}
                selectedSubmission={selectedMenuSubmission}
                onClose={handleActionMenuClose}
                onViewCode={detailModal.openModal}
                pathname={location.pathname}
            />

            <SubmissionDetailModal
                open={detailModal.isOpen}
                submission={detailModal.data}
                problemTitle={problemsMap.get(detailModal.data?.problemId)}
                isStudent={isStudent}
                onClose={detailModal.closeModal}
            />
        </Box>
    );
};
