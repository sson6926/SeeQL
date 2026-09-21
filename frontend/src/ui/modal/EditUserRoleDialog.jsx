import {useEffect, useState} from "react";
import {
    Button,
    Checkbox,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControlLabel,
    FormGroup,
    Typography
} from "@mui/material";
import {AdminPanelSettingsOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getRoleTagProps} from "@utils/user/userHelpers.js";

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
            if (user.roleIds && Array.isArray(user.roleIds) && user.roleIds.length > 0) {
                setSelectedRoleIds(user.roleIds);
            } else if (user.roles && Array.isArray(user.roles) && user.roles.length > 0) {
                const matchedIds = availableRoles
                    .filter((r) => user.roles.includes(r.name))
                    .map((r) => r.id);
                setSelectedRoleIds(matchedIds);
            } else {
                setSelectedRoleIds([]);
            }
        }
    }, [user, availableRoles, open]);

    const handleToggleRole = (roleId) => {
        setSelectedRoleIds((prev) =>
            prev.includes(roleId) ? prev.filter((id) => id !== roleId) : [...prev, roleId]
        );
    };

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
                    sx: {
                        borderRadius: 2.5,
                        maxWidth: 480,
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

                <FormGroup sx={{gap: 0.5}}>
                    {availableRoles.map((role) => {
                        const tagProps = getRoleTagProps(role.name);
                        const isChecked = selectedRoleIds.includes(role.id);

                        return (
                            <FormControlLabel
                                key={role.id}
                                control={
                                    <Checkbox
                                        checked={isChecked}
                                        onChange={() => handleToggleRole(role.id)}
                                        size="small"
                                    />
                                }
                                label={
                                    <TagBadge color={tagProps.color} size="small">
                                        {tagProps.label} ({role.name})
                                    </TagBadge>
                                }
                                sx={{
                                    m: 0,
                                    px: 1,
                                    py: 0.5,
                                    borderRadius: 1,
                                    "&:hover": {
                                        backgroundColor: "action.hover"
                                    }
                                }}
                            />
                        );
                    })}
                </FormGroup>
            </DialogContent>

            <DialogActions sx={{p: 0, justifyContent: "flex-end", gap: 1.25}}>
                <Button
                    onClick={onClose}
                    variant="text"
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
                    onClick={handleConfirm}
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
