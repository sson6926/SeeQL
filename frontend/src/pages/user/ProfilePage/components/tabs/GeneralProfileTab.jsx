import {useState} from "react";
import {Box, Button, Card, Grid, Stack, Typography} from "@mui/material";
import {BadgeOutlined} from "@mui/icons-material";
import {z} from "zod";
import {FormInput} from "@ui/form/FormInput.jsx";
import {ProfileHeader} from "../ProfileHeader.jsx";
import {ProfileActivityCard} from "../ProfileActivityCard.jsx";

const basicInfoSchema = z.object({
    name: z.string().trim().min(1, "Họ và tên không được để trống"),
    email: z.string().trim().min(1, "Email không được để trống").email("Email không hợp lệ")
});

export const GeneralProfileTab = ({
    userProfile,
    isUpdating = false,
    isUploadingAvatar = false,
    isDeletingAvatar = false,
    onSaveProfile,
    onUploadAvatar,
    onDeleteAvatar
}) => {
    const [draft, setDraft] = useState(null);
    const [errors, setErrors] = useState({});

    const name = draft?.name ?? (userProfile?.name || "");
    const email = draft?.email ?? (userProfile?.email || "");

    const normalizedName = name.trim();
    const normalizedEmail = email.trim();
    const isDirty = normalizedName !== (userProfile?.name || "").trim()
        || normalizedEmail !== (userProfile?.email || "").trim();

    const handleReset = () => {
        setDraft(null);
        setErrors({});
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!isDirty || isUpdating) return;

        const parsed = basicInfoSchema.safeParse({name, email});
        if (!parsed.success) {
            const fieldErrors = {};
            parsed.error.issues.forEach((issue) => {
                const field = issue.path[0];
                if (!fieldErrors[field]) fieldErrors[field] = issue.message;
            });
            setErrors(fieldErrors);
            return;
        }

        setErrors({});
        try {
            await onSaveProfile?.(userProfile?.id, {
                name: parsed.data.name,
                email: parsed.data.email
            });
            setDraft(null);
        } catch {
            // Handled by mutation snackbar
        }
    };

    return (
        <Stack spacing={2.5}>
            <Card
                elevation={0}
                sx={{
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper",
                    overflow: "hidden"
                }}
            >
                <ProfileHeader
                    user={userProfile}
                    onUploadAvatar={onUploadAvatar}
                    onDeleteAvatar={onDeleteAvatar}
                    isUploadingAvatar={isUploadingAvatar}
                    isDeletingAvatar={isDeletingAvatar}
                />
            </Card>

            <Card
                elevation={0}
                component="form"
                onSubmit={handleSubmit}
                sx={{
                    p: {xs: 2.5, sm: 3},
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper"
                }}
            >
                <Box sx={{mb: 2.5}}>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                        <BadgeOutlined sx={{color: "primary.main", fontSize: 22}} />
                        <Typography variant="subtitle1" sx={{fontWeight: 700, color: "text.primary"}}>
                            Thông tin cơ bản
                        </Typography>
                    </Box>
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                        Cập nhật tên hiển thị và địa chỉ email liên kết với tài khoản của bạn.
                    </Typography>
                </Box>

                <Grid container spacing={2.5}>
                    <Grid size={{xs: 12, sm: 6}}>
                        <FormInput
                            label="Họ và tên"
                            required
                            placeholder="Nhập họ và tên..."
                            value={name}
                            onChange={(e) => {
                                setDraft((prev) => ({
                                    name: e.target.value,
                                    email: prev?.email ?? (userProfile?.email || "")
                                }));
                                if (errors.name) setErrors((prev) => ({...prev, name: null}));
                            }}
                            error={Boolean(errors.name)}
                            helperText={errors.name}
                            disabled={isUpdating}
                        />
                    </Grid>
                    <Grid size={{xs: 12, sm: 6}}>
                        <FormInput
                            label="Địa chỉ email"
                            required
                            type="email"
                            placeholder="example@domain.com"
                            value={email}
                            onChange={(e) => {
                                setDraft((prev) => ({
                                    name: prev?.name ?? (userProfile?.name || ""),
                                    email: e.target.value
                                }));
                                if (errors.email) setErrors((prev) => ({...prev, email: null}));
                            }}
                            error={Boolean(errors.email)}
                            helperText={errors.email}
                            disabled={isUpdating}
                        />
                    </Grid>
                </Grid>

                <Box sx={{display: "flex", justifyContent: "flex-end", gap: 1.25, mt: 2.5}}>
                    <Button
                        type="button"
                        variant="text"
                        disabled={!isDirty || isUpdating}
                        onClick={handleReset}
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
                        disabled={!isDirty || isUpdating}
                        sx={{
                            borderRadius: 1.5,
                            textTransform: "none",
                            fontWeight: 600,
                            boxShadow: "none",
                            px: 2.5
                        }}
                    >
                        {isUpdating ? "Đang lưu..." : "Lưu thay đổi"}
                    </Button>
                </Box>
            </Card>

            <ProfileActivityCard user={userProfile} />
        </Stack>
    );
};
