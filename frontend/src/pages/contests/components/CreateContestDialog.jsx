import {useEffect, useRef} from "react";
import {Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Stack} from "@mui/material";
import {EmojiEventsOutlined} from "@mui/icons-material";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {useSnackbar} from "notistack";
import dayjs from "dayjs";
import {FormInput} from "@ui/form/FormInput.jsx";
import {CONTEST_MODE, CONTEST_VISIBILITY} from "@constants/contestConstants.js";
import {toSlug} from "@utils/string/stringHelpers.js";
import {getDefaultContestTimeRange} from "@utils/date/dateHelpers.js";
import {createContest} from "@services/contestService.js";
import {createContestSchema} from "./createContestSchema.js";

export const CreateContestDialog = ({open = false, onClose, onSuccess}) => {
    const {enqueueSnackbar} = useSnackbar();
    const queryClient = useQueryClient();
    const isSlugManuallyEdited = useRef(false);

    const defaultRange = getDefaultContestTimeRange();

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: {errors}
    } = useForm({
        resolver: zodResolver(createContestSchema),
        defaultValues: {
            title: "",
            slug: "",
            description: "",
            mode: CONTEST_MODE.ICPC,
            visibility: CONTEST_VISIBILITY.PUBLIC,
            password: "",
            startTime: defaultRange.startTime,
            endTime: defaultRange.endTime,
            freezeTime: ""
        }
    });

    const visibility = watch("visibility");

    useEffect(() => {
        if (open) {
            isSlugManuallyEdited.current = false;
            const range = getDefaultContestTimeRange();
            reset({
                title: "",
                slug: "",
                description: "",
                mode: CONTEST_MODE.ICPC,
                visibility: CONTEST_VISIBILITY.PUBLIC,
                password: "",
                startTime: range.startTime,
                endTime: range.endTime,
                freezeTime: ""
            });
        }
    }, [open, reset]);

    const mutation = useMutation({
        mutationFn: createContest,
        onSuccess: (res) => {
            enqueueSnackbar("Tạo kỳ thi thành công!", {variant: "success"});
            queryClient.invalidateQueries({queryKey: ["contests"]});
            onSuccess?.(res?.data);
            onClose?.();
        },
        onError: (err) => {
            const msg = err?.response?.data?.message || "Không thể tạo kỳ thi. Vui lòng thử lại.";
            enqueueSnackbar(msg, {variant: "error"});
        }
    });

    const handleFormSubmit = (data) => {
        mutation.mutate({
            title: data.title.trim(),
            slug: data.slug.trim(),
            description: data.description?.trim() || null,
            mode: data.mode,
            visibility: data.visibility,
            password: data.visibility === CONTEST_VISIBILITY.PRIVATE ? data.password.trim() : null,
            startTime: dayjs(data.startTime).toISOString(),
            endTime: dayjs(data.endTime).toISOString(),
            freezeTime: data.freezeTime ? dayjs(data.freezeTime).toISOString() : null
        });
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            aria-labelledby="create-contest-dialog-title"
            slotProps={{
                paper: {
                    component: "form",
                    onSubmit: handleSubmit(handleFormSubmit),
                    sx: {
                        borderRadius: 2.5,
                        maxWidth: 540,
                        width: "100%",
                        p: 3,
                        backgroundColor: "background.paper",
                        backgroundImage: "none",
                        border: "1px solid",
                        borderColor: "divider",
                        maxHeight: "calc(100vh - 64px)",
                        overflowY: "auto"
                    }
                }
            }}
        >
            <DialogTitle
                id="create-contest-dialog-title"
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.25,
                    fontWeight: 700,
                    fontSize: "1.125rem",
                    p: 0,
                    mb: 2.5,
                    color: "text.primary"
                }}
            >
                <EmojiEventsOutlined sx={{color: "primary.main", fontSize: 24}} />
                Tạo kỳ thi mới
            </DialogTitle>

            <DialogContent sx={{p: 0, mb: 3, overflowY: "visible"}}>
                <Stack spacing={2.5}>
                    <FormInput
                        label="Tiêu đề kỳ thi"
                        required
                        {...register("title", {
                            onChange: (e) => {
                                if (!isSlugManuallyEdited.current) {
                                    setValue("slug", toSlug(e.target.value), {shouldValidate: true});
                                }
                            }
                        })}
                        error={Boolean(errors.title)}
                        helperText={errors.title?.message}
                        placeholder="Ví dụ: Đấu trường SQL Cuối học phần"
                    />

                    <FormInput
                        label="Đường dẫn định danh (Slug)"
                        required
                        {...register("slug", {
                            onChange: (e) => {
                                isSlugManuallyEdited.current = Boolean(e.target.value.trim());
                            }
                        })}
                        error={Boolean(errors.slug)}
                        helperText={errors.slug?.message}
                        placeholder="dau-truong-sql-cuoi-hoc-phan"
                    />

                    <FormInput
                        label="Mô tả kỳ thi"
                        multiline
                        rows={2}
                        {...register("description")}
                        error={Boolean(errors.description)}
                        helperText={errors.description?.message}
                        placeholder="Mô tả tóm tắt nội dung và mục tiêu kỳ thi..."
                    />

                    <Box sx={{display: "flex", gap: 2}}>
                        <FormInput
                            select
                            label="Thể thức"
                            defaultValue={CONTEST_MODE.ICPC}
                            {...register("mode")}
                            error={Boolean(errors.mode)}
                            helperText={errors.mode?.message}
                        >
                            <MenuItem value={CONTEST_MODE.ICPC}>ICPC</MenuItem>
                            <MenuItem value={CONTEST_MODE.IOI}>Cuối học phần</MenuItem>
                        </FormInput>

                        <FormInput
                            select
                            label="Hình thức"
                            defaultValue={CONTEST_VISIBILITY.PUBLIC}
                            {...register("visibility")}
                            error={Boolean(errors.visibility)}
                            helperText={errors.visibility?.message}
                        >
                            <MenuItem value={CONTEST_VISIBILITY.PUBLIC}>Công khai</MenuItem>
                            <MenuItem value={CONTEST_VISIBILITY.PRIVATE}>Kín</MenuItem>
                        </FormInput>
                    </Box>

                    {visibility === CONTEST_VISIBILITY.PRIVATE && (
                        <FormInput
                            label="Mật khẩu kỳ thi"
                            type="password"
                            required
                            {...register("password")}
                            error={Boolean(errors.password)}
                            helperText={errors.password?.message}
                            placeholder="Nhập mật khẩu để thí sinh vào phòng thi"
                        />
                    )}

                    <Box sx={{display: "flex", gap: 2}}>
                        <FormInput
                            label="Bắt đầu"
                            type="datetime-local"
                            required
                            {...register("startTime")}
                            error={Boolean(errors.startTime)}
                            helperText={errors.startTime?.message}
                            slotProps={{inputLabel: {shrink: true}}}
                        />

                        <FormInput
                            label="Kết thúc"
                            type="datetime-local"
                            required
                            {...register("endTime")}
                            error={Boolean(errors.endTime)}
                            helperText={errors.endTime?.message}
                            slotProps={{inputLabel: {shrink: true}}}
                        />
                    </Box>

                    <FormInput
                        label="Thời điểm đóng băng bảng điểm (Tùy chọn)"
                        type="datetime-local"
                        {...register("freezeTime")}
                        error={Boolean(errors.freezeTime)}
                        helperText={errors.freezeTime?.message}
                        slotProps={{inputLabel: {shrink: true}}}
                    />
                </Stack>
            </DialogContent>

            <DialogActions sx={{p: 0, gap: 1.5, justifyContent: "flex-end"}}>
                <Button
                    onClick={onClose}
                    variant="outlined"
                    color="inherit"
                    sx={{px: 2.5, py: 0.8, textTransform: "none", fontWeight: 600, borderColor: "divider"}}
                >
                    Hủy
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    disabled={mutation.isPending}
                    sx={{px: 3, py: 0.8, textTransform: "none", fontWeight: 700}}
                >
                    {mutation.isPending ? "Đang tạo..." : "Tạo kỳ thi"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};
