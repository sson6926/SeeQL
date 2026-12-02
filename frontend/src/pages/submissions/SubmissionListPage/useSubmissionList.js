import {useCallback, useMemo, useState} from "react";
import {useQuery} from "@tanstack/react-query";
import {getSubmissions} from "@services/submissionService.js";
import {getProblems} from "@services/problemService.js";

export const useSubmissionList = () => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(20);
    const [selectedProblemId, setSelectedProblemId] = useState("");
    const [selectedSubmission, setSelectedSubmission] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    const {data: problemsData} = useQuery({
        queryKey: ["problems", "submission-filter"],
        queryFn: () => getProblems({page: 0, size: 100})
    });

    const problemsList = useMemo(() => {
        const raw = problemsData?.data?.content || problemsData?.content || problemsData?.data || [];
        return Array.isArray(raw) ? raw : [];
    }, [problemsData]);

    const problemsMap = useMemo(() => {
        const map = new Map();
        problemsList.forEach((p) => {
            if (p.id != null) {
                map.set(Number(p.id), p.title || p.slug);
                map.set(String(p.id), p.title || p.slug);
            }
        });
        return map;
    }, [problemsList]);

    const queryParams = useMemo(() => {
        const params = {
            page,
            size: rowsPerPage,
            sort: "id,desc"
        };
        if (selectedProblemId) {
            params.problemId = Number(selectedProblemId);
        }
        return params;
    }, [page, rowsPerPage, selectedProblemId]);

    const {data: submissionsData, isLoading, refetch} = useQuery({
        queryKey: ["submissions", queryParams],
        queryFn: () => getSubmissions(queryParams)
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

    const handleProblemChange = useCallback((id) => {
        setSelectedProblemId(id);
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
        filters: {
            selectedProblemId,
            onProblemChange: handleProblemChange,
            problemsList
        },
        problemsMap,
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
