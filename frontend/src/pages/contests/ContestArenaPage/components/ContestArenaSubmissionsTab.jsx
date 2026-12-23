import {useMemo, useState} from "react";
import {useParams} from "react-router-dom";
import {useQuery} from "@tanstack/react-query";
import {Box, Typography} from "@mui/material";
import {ResponsiveTable} from "@ui/table/ResponsiveTable.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getVerdictTagProps} from "@utils/submission/submissionHelpers.js";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getContestSubmission} from "@services/contestService.js";
import {ContestSubmissionDetailDialog} from "./ContestSubmissionDetailDialog.jsx";

export const ContestArenaSubmissionsTab = ({submissions = []}) => {
    const {contestSlug: routeContestSlug, slug} = useParams();
    const contestSlug = routeContestSlug || slug;
    const [selectedSubmission, setSelectedSubmission] = useState(null);

    const {data: detailData, isLoading: isDetailLoading} = useQuery({
        queryKey: ["contestSubmissionDetail", contestSlug, selectedSubmission?.id],
        queryFn: () => getContestSubmission(contestSlug, selectedSubmission.id),
        enabled: Boolean(contestSlug && selectedSubmission?.id)
    });

    const submissionDetail = detailData?.data || detailData;
    const activeSub = submissionDetail?.id === selectedSubmission?.id ? {...selectedSubmission, ...submissionDetail} : selectedSubmission;
    const displaySql = activeSub?.sql || activeSub?.code;

    const columns = useMemo(() => [
        {
            id: "verdict",
            label: "Kết quả",
            sortable: false,
            render: (sub) => {
                const vProps = getVerdictTagProps(sub.verdict || sub.status);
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
            align: "center",
            sortable: false,
            render: (sub) => (sub.executionTimeMs != null ? `${sub.executionTimeMs} ms` : "")
        },
        {
            id: "submittedAt",
            label: "Thời điểm nộp",
            align: "right",
            sortable: false,
            render: (sub) => (
                <Typography variant="caption" sx={{color: "text.secondary"}}>
                    {formatDateTime(sub.submittedAt)}
                </Typography>
            )
        }
    ], []);

    return (
        <Box sx={{border: "1px solid", borderColor: "divider", borderRadius: 1, overflow: "hidden"}}>
            <ResponsiveTable
                columns={columns}
                data={submissions}
                keyExtractor={(sub) => sub.id}
                emptyMessage="Bạn chưa nộp lần nào cho bài thi này."
                tableMinWidth={360}
                onRowClick={(sub) => setSelectedSubmission(sub)}
            />
            <ContestSubmissionDetailDialog
                open={Boolean(selectedSubmission)}
                onClose={() => setSelectedSubmission(null)}
                activeSub={activeSub}
                isDetailLoading={isDetailLoading}
                displaySql={displaySql}
            />
        </Box>
    );
};
