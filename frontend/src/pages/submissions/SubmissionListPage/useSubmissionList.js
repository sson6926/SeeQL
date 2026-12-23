import {useCallback, useMemo, useState} from "react";
import {useQuery} from "@tanstack/react-query";
import {getSubmissions} from "@services/submissionService.js";

export const useSubmissionList = () => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(20);
    const [selectedSubmission, setSelectedSubmission] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    const queryParams = useMemo(() => ({
        page,
        size: rowsPerPage,
        sort: "id,desc"
    }), [page, rowsPerPage]);

    const {data: submissionsData, isLoading, refetch} = useQuery({
        queryKey: ["submissions", queryParams],
        queryFn: () => getSubmissions(queryParams),
        refetchInterval: 10000
    });

    const paginationData = submissionsData?.data || submissionsData || {};
    const submissions = Array.isArray(paginationData?.content)
        ? paginationData.content
        : (Array.isArray(paginationData) ? paginationData : []);
    const totalCount = paginationData?.totalElements ?? submissions.length;

    const handleChangePage = useCallback((eventOrNewPage, maybeNewPage) => {
        const next = typeof maybeNewPage === "number"
            ? maybeNewPage
            : (typeof eventOrNewPage === "number" ? eventOrNewPage : 0);
        setPage(next);
    }, []);

    const handleChangeRowsPerPage = useCallback((eventOrValue) => {
        const val = typeof eventOrValue === "object"
            ? eventOrValue?.target?.value
            : eventOrValue;
        setRowsPerPage(parseInt(val, 10) || 20);
        setPage(0);
    }, []);

    const handleOpenDetail = useCallback((sub) => {
        setSelectedSubmission(sub);
        setIsDetailOpen(true);
    }, []);

    const handleCloseDetail = useCallback(() => {
        setIsDetailOpen(false);
        setSelectedSubmission(null);
    }, []);

    return {
        data: {
            submissions,
            isLoading,
            refetch
        },
        pagination: {
            page,
            rowsPerPage,
            totalCount,
            onPageChange: handleChangePage,
            onRowsPerPageChange: handleChangeRowsPerPage
        },
        detailModal: {
            isOpen: isDetailOpen,
            data: selectedSubmission,
            openModal: handleOpenDetail,
            closeModal: handleCloseDetail
        }
    };
};
