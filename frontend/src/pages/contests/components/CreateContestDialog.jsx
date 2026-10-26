import {useEffect, useRef} from "react";
import {Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Stack} from "@mui/material";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {Controller, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {useSnackbar} from "notistack";
import dayjs from "dayjs";
import {LocalizationProvider} from "@mui/x-date-pickers/LocalizationProvider";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs";
import {DateTimePicker} from "@mui/x-date-pickers/DateTimePicker";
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
        control,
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
            startTime: dayjs(data.startTime).format("YYYY-MM-DDTHH:mm:ss"),
            endTime: dayjs(data.endTime).format("YYYY-MM-DDTHH:mm:ss"),
            freezeTime: data.freezeTime ? dayjs(data.freezeTime).format("YYYY-MM-DDTHH:mm:ss") : null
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
                    fontWeight: 700,
                    fontSize: "1.125rem",
                    p: 0,
                    mb: 2.5,
                    color: "text.primary"
                }}
            >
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

                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <Box sx={{display: "flex", flexDirection: {xs: "column", sm: "row"}, gap: 2}}>
                            <Controller
                                name="startTime"
                                control={control}
                                render={({field}) => (
                                    <DateTimePicker
                                        label="Bắt đầu"
                                        value={field.value ? dayjs(field.value) : null}
                                        onChange={(val) => field.onChange(val && val.isValid() ? val.format("YYYY-MM-DDTHH:mm") : "")}
                                        format="DD/MM/YYYY HH:mm"
                                        slotProps={{
                                            textField: {
                                                required: true,
                                                fullWidth: true,
                                                error: Boolean(errors.startTime),
                                                helperText: errors.startTime?.message
                                            }
                                        }}
                                    />
                                )}
                            />

                            <Controller
                                name="endTime"
                                control={control}
                                render={({field}) => (
                                    <DateTimePicker
                                        label="Kết thúc"
                                        value={field.value ? dayjs(field.value) : null}
                                        onChange={(val) => field.onChange(val && val.isValid() ? val.format("YYYY-MM-DDTHH:mm") : "")}
                                        format="DD/MM/YYYY HH:mm"
                                        slotProps={{
                                            textField: {
                                                required: true,
                                                fullWidth: true,
                                                error: Boolean(errors.endTime),
                                                helperText: errors.endTime?.message
                                            }
                                        }}
                                    />
                                )}
                            />
                        </Box>

                        <Controller
                            name="freezeTime"
                            control={control}
                            render={({field}) => (
                                <DateTimePicker
                                    label="Thời điểm đóng băng bảng điểm (Tùy chọn)"
                                    value={field.value ? dayjs(field.value) : null}
                                    onChange={(val) => field.onChange(val && val.isValid() ? val.format("YYYY-MM-DDTHH:mm") : "")}
                                    format="DD/MM/YYYY HH:mm"
                                    slotProps={{
                                        textField: {
                                            fullWidth: true,
                                            error: Boolean(errors.freezeTime),
                                            helperText: errors.freezeTime?.message
                                        }
                                    }}
                                />
                            )}
                        />
                    </LocalizationProvider>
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
