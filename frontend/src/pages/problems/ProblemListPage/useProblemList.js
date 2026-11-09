import {useMemo} from "react";
import {useQuery} from "@tanstack/react-query";
import {getAdminProblems, getProblems} from "@services/problemService.js";
import {useProblemPermission} from "@pages/problems/hooks/useProblemPermission.js";
import {useProblemListFilters} from "./hooks/useProblemListFilters.js";
import {useProblemListActions} from "./hooks/useProblemListActions.js";

export const useProblemList = () => {
    const {canCreate, canEdit, canDelete, canViewDraft, canViewInternalDetails} = useProblemPermission();

    const {apiParams, filters, pagination, sorting} = useProblemListFilters({canViewInternalDetails});

    const {data: problemsData, isLoading} = useQuery({
        queryKey: ["problems", Boolean(canViewInternalDetails), apiParams],
        queryFn: () => (canViewInternalDetails ? getAdminProblems(apiParams) : getProblems(apiParams))
    });

    const problems = useMemo(() => {
        const pagData = problemsData?.data || problemsData || {};
        const content = pagData?.content || pagData?.data || pagData?.problems;
        if (Array.isArray(content)) return content;
        if (Array.isArray(pagData)) return pagData;
        return [];
    }, [problemsData]);

    const totalCount = problemsData?.data?.totalElements ?? problemsData?.totalElements ?? problems.length;

    const {menus, dialogs, actions, isDeleting} = useProblemListActions({canEdit, canDelete});

    return {
        data: {
            problems,
            totalCount,
            isLoading,
            isDeleting
        },
        filters,
        pagination: {
            ...pagination,
            totalCount
        },
        sorting,
        menus,
        dialogs,
        permissions: {
            canCreate,
            canEdit,
            canDelete,
            canViewInternalDetails,
            canViewDraft
        },
        actions
    };
};