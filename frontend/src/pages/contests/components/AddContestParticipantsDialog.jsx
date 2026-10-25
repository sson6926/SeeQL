import {useMemo, useState} from "react";
import {
    Autocomplete,
    Box,
    Button,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Stack,
    TextField,
    Typography
} from "@mui/material";
import {GroupAddOutlined} from "@mui/icons-material";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {getUsers} from "@services/userService.js";
import {addContestParticipants} from "@services/contestService.js";

export const AddContestParticipantsDialog = ({open = false, contestId, contestSlug, existingParticipants = [], onClose}) => {
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();

    const [selectedUsers, setSelectedUsers] = useState([]);
    const [error, setError] = useState("");

    const {data: usersData, isLoading: isLoadingUsers} = useQuery({
        queryKey: ["users"],
        queryFn: () => getUsers(),
        enabled: open
    });

    const existingUserIds = useMemo(() => {
        return new Set(existingParticipants.map((p) => String(p.userId || p.id)));
    }, [existingParticipants]);

    const availableStudents = useMemo(() => {
        const raw = Array.isArray(usersData?.data?.content)
            ? usersData.data.content
            : (Array.isArray(usersData?.data) ? usersData.data : []);

        return raw.filter((u) => !existingUserIds.has(String(u.id)));
    }, [existingUserIds, usersData]);

    const handleOpenReset = () => {
        setSelectedUsers([]);
        setError("");
    };

    const mutation = useMutation({
        mutationFn: (userIds) => addContestParticipants(contestId, userIds),
        onSuccess: () => {
            showSuccess(`Đã thêm ${selectedUsers.length} thí sinh vào kỳ thi thành công!`);
            queryClient.invalidateQueries({queryKey: ["contestParticipants", contestSlug]});
            queryClient.invalidateQueries({queryKey: ["contest", contestSlug]});
            onClose?.();
        },
        onError: (err) => {
            const msg = err?.response?.data?.message || "Có lỗi xảy ra khi thêm thí sinh vào kỳ thi!";
            setError(msg);
            showError(msg);
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (selectedUsers.length === 0) {
            setError("Vui lòng chọn ít nhất một học viên để thêm vào kỳ thi");
            return;
        }

        const userIds = selectedUsers.map((u) => Number(u.id));
        mutation.mutate(userIds);
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            TransitionProps={{
                onEnter: handleOpenReset
            }}
            slotProps={{
                paper: {
                    component: "form",
                    onSubmit: handleSubmit,
                    sx: {
                        borderRadius: 2.5,
                        maxWidth: 520,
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
                <GroupAddOutlined sx={{color: "primary.main", fontSize: 24}} />
                Thêm thí sinh vào kỳ thi
            </DialogTitle>

            <DialogContent sx={{p: 0, mb: 3}}>
                <Typography variant="body2" sx={{color: "text.secondary", mb: 2.5}}>
                    Chỉ định học viên được quyền tham gia kỳ thi kín. Những người được thêm có thể vào thi trực tiếp mà không cần nhập mật khẩu.
                </Typography>

                <Stack spacing={2}>
                    <Autocomplete
                        multiple
                        options={availableStudents}
                        value={selectedUsers}
                        onChange={(_e, newValue) => {
                            setSelectedUsers(newValue);
                            if (error) setError("");
                        }}
                        getOptionLabel={(option) => `${option.name || "Chưa đặt tên"} (${option.email})`}
                        isOptionEqualToValue={(option, value) => String(option.id) === String(value.id)}
                        loading={isLoadingUsers}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                size="small"
                                label="Chọn học viên *"
                                placeholder={selectedUsers.length === 0 ? "Tìm kiếm theo tên hoặc email..." : ""}
                                error={Boolean(error)}
                                helperText={error || `Đã chọn: ${selectedUsers.length} học viên`}
                            />
                        )}
                        renderTags={(value, getTagProps) =>
                            value.map((option, index) => {
                                const {key, ...tagProps} = getTagProps({index});
                                return (
                                    <Chip
                                        key={key}
                                        label={option.name || option.email}
                                        size="small"
                                        {...tagProps}
                                        sx={{borderRadius: 1}}
                                    />
                                );
                            })
                        }
                    />

                    {selectedUsers.length > 0 && (
                        <Box sx={{p: 1.5, bgcolor: "action.hover", borderRadius: 1.5}}>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                Danh sách sẽ thêm ({selectedUsers.length}):
                            </Typography>
                            <Typography variant="body2" sx={{fontWeight: 600, mt: 0.5}}>
                                {selectedUsers.map((u) => u.name || u.email).join(", ")}
                            </Typography>
                        </Box>
                    )}
                </Stack>
            </DialogContent>

            <DialogActions sx={{p: 0, justifyContent: "flex-end", gap: 1.25}}>
                <Button
                    onClick={onClose}
                    variant="text"
                    type="button"
                    disabled={mutation.isPending}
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
                    disabled={mutation.isPending || selectedUsers.length === 0}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        boxShadow: "none",
                        px: 2.5
                    }}
                >
                    {mutation.isPending ? "Đang thêm..." : `Thêm (${selectedUsers.length}) thí sinh`}
                </Button>
            </DialogActions>
        </Dialog>
    );
};
