import {ResponsiveDataTable} from "@ui/table/ResponsiveDataTable.jsx";
import {useProblemTableColumns} from "@pages/problems/ProblemListPage/hooks/useProblemTableColumns.jsx";
import {ProblemCardItem} from "@pages/problems/ProblemListPage/components/ProblemCardItem.jsx";

export const ProblemDataTable = ({
    pathname,
    problems = [],
    pagination,
    sorting,
    emptyMessage = "Không tìm thấy bài tập nào phù hợp.",
    viewMode = "table",
    onViewModeChange,
    currentUserId = null,
    canViewInternalDetails = false,
    hideStatusColumn = false,
    hideStatusBadge = false,
    hideTopicColumn = false,
    hideAuthorColumn = false,
    hideUpdatedAtColumn = false,
    hasActions = false,
    onActionClick,
    cardConfigOverrides
}) => {
    const columns = useProblemTableColumns(pathname, {
        currentUserId,
        canViewInternalDetails,
        hideStatusColumn,
        hideTopicColumn,
        hideAuthorColumn,
        hideUpdatedAtColumn
    });

    return (
        <ResponsiveDataTable
            columns={columns}
            data={problems}
            keyExtractor={(item) => item.id}
            pagination={pagination}
            sorting={sorting}
            emptyMessage={emptyMessage}
            actions={{
                hasActions,
                onActionClick
            }}
            cardConfig={{
                mobileBreakpoint: "md",
                cardBorderRadius: 1,
                showViewToggle: false,
                viewMode,
                onViewModeChange,
                ...cardConfigOverrides,
                renderMobileCard: (problem, _idx, onAction) => (
                    <ProblemCardItem
                        problem={problem}
                        pathname={pathname}
                        onAction={onAction}
                        currentUserId={currentUserId}
                        canViewInternalDetails={canViewInternalDetails}
                        hideStatusBadge={hideStatusBadge}
                        hideTopic={hideTopicColumn}
                    />
                )
            }}
        />
    );
};
