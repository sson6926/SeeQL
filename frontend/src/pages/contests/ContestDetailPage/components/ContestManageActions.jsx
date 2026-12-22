import {useState} from "react";
import {MoreVert} from "@mui/icons-material";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {DeleteConfirmDialog} from "@ui/modal/DeleteConfirmDialog.jsx";
import {useContestManageMutations} from "@hooks/contest/useContestManageMutations.js";
import {ContestActionMenu} from "@pages/contests/ContestListPage/components/ContestActionMenu.jsx";

export const ContestManageActions = ({contest, onEdit, onDeleted}) => {
    const [anchorEl, setAnchorEl] = useState(null);
    const [pendingAction, setPendingAction] = useState(null);
    const {cancelMutation, deleteMutation} = useContestManageMutations({onDeleted});

    const handleConfirm = () => {
        if (pendingAction === "cancel") cancelMutation.mutate(contest);
        if (pendingAction === "delete") deleteMutation.mutate(contest.id);
    };

    return (
        <>
            <TooltipButton
                title="Thao tác"
                variant="outlined"
                size="small"
                onClick={(e) => setAnchorEl(e.currentTarget)}
                sx={{minWidth: 36, width: 36, height: 36, borderRadius: 1.5, borderColor: "divider", color: "text.primary"}}
            >
                <MoreVert sx={{fontSize: 20}} />
            </TooltipButton>

            <ContestActionMenu
                anchorEl={anchorEl}
                contest={contest}
                onClose={() => setAnchorEl(null)}
                onEdit={onEdit}
                onCancelContest={() => setPendingAction("cancel")}
                onDelete={() => setPendingAction("delete")}
                showViewDetail={false}
            />

            <DeleteConfirmDialog
                open={pendingAction === "cancel"}
                onClose={() => setPendingAction(null)}
                onConfirm={handleConfirm}
                title="Xác nhận hủy kỳ thi?"
                itemName={contest.title}
                description="Kỳ thi sẽ chuyển sang trạng thái Đã hủy và thí sinh không thể tiếp tục tham gia."
                confirmText="Hủy kỳ thi"
                cancelText="Đóng"
            />

            <DeleteConfirmDialog
                open={pendingAction === "delete"}
                onClose={() => setPendingAction(null)}
                onConfirm={handleConfirm}
                entityLabel="kỳ thi"
                itemName={contest.title}
            />
        </>
    );
};