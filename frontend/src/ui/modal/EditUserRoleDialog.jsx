import {useEffect, useState} from "react";
import {Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography} from "@mui/material";
import {AdminPanelSettingsOutlined} from "@mui/icons-material";
import {RoleCheckboxList} from "@ui/form/RoleCheckboxList.jsx";

export const EditUserRoleDialog = ({
    open = false,
    onClose,
    onConfirm,
    user = null,
    availableRoles = [],
    loading = false
}) => {
    const [selectedRoleIds, setSelectedRoleIds] = useState([]);

    useEffect(() => {
        if (user) {
            const roleList = Array.isArray(availableRoles) ? availableRoles : [];
            if (user.roleIds && Array.isArray(user.roleIds) && user.roleIds.length > 0) {
                setSelectedRoleIds(user.roleIds);
            } else if (user.roles && Array.isArray(user.roles) && user.roles.length > 0) {
                const matchedIds = roleList
                    .filter((r) => user.roles.includes(r.name))
                    .map((r) => r.id);
                setSelectedRoleIds(matchedIds);
            } else {
                setSelectedRoleIds([]);
            }
        }
    }, [user, availableRoles, open]);

    const handleConfirm = () => {
        if (onConfirm && user) {
            onConfirm(user.id, selectedRoleIds);
        }
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            aria-labelledby="edit-role-dialog-title"
            slotProps={{
                paper: {
                    component: "form",
                    onSubmit: (e) => {
                        e.preventDefault();
                        handleConfirm();
                    },
                    sx: {
                        borderRadius: 2.5,
                        maxWidth: 560,
                        width: "100%",
                        p: 3,
                        backgroundColor: "background.paper",
                        backgroundImage: "none",
                        border: "1px solid",
                        borderColor: "divider"
                    }
                }
            }}
        >
            <DialogTitle
                id="edit-role-dialog-title"
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.25,
                    fontWeight: 700,
                    fontSize: "1.125rem",
                    p: 0,
                    mb: 2,
                    color: "text.primary"
                }}
            >
                <AdminPanelSettingsOutlined sx={{color: "primary.main", fontSize: 24}} />
                Phân vai trò người dùng
            </DialogTitle>

            <DialogContent sx={{p: 0, mb: 3}}>
                {user && (
                    <Typography
                        variant="body2"
                        sx={{
                            fontWeight: 600,
                            color: "text.primary",
                            p: 1.5,
                            borderRadius: 1.5,
                            backgroundColor: "action.hover",
                            mb: 2
                        }}
                    >
                        Người dùng: {user.name || user.email} ({user.email})
                    </Typography>
                )}

                <Typography variant="body2" sx={{color: "text.secondary", mb: 1.5}}>
                    Chọn các vai trò áp dụng cho người dùng này:
                </Typography>

                <RoleCheckboxList
                    availableRoles={availableRoles}
                    selectedRoleIds={selectedRoleIds}
                    onChange={setSelectedRoleIds}
                    maxHeight={220}
                />
            </DialogContent>

            <DialogActions sx={{p: 0, justifyContent: "flex-end", gap: 1.25}}>
                <Button
                    onClick={onClose}
                    variant="text"
                    type="button"
                    disabled={loading}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        color: "text.secondary"
                    }}
                >
                    Hủy
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    disabled={loading}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        boxShadow: "none",
                        px: 2.5
                    }}
                >
                    {loading ? "Đang lưu..." : "Lưu thay đổi"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default EditUserRoleDialog;
