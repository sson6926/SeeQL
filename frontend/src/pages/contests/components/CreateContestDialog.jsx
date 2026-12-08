import {useEffect, useRef} from "react";
import {Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Stack} from "@mui/material";
import {EmojiEventsOutlined} from "@mui/icons-material";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {Controller, useForm, useWatch} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {useSnackbar} from "notistack";
import dayjs from "dayjs";
import {LocalizationProvider} from "@mui/x-date-pickers/LocalizationProvider";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs";
import {DateTimePicker} from "@mui/x-date-pickers/DateTimePicker";
import {FormInput} from "@ui/form/FormInput.jsx";
import {CONTEST_MODE, CONTEST_STATUS, CONTEST_VISIBILITY} from "@constants/contestConstants.js";
import {toSlug} from "@utils/string/stringHelpers.js";
import {getDefaultContestTimeRange} from "@utils/date/dateHelpers.js";
import {createContest, updateContest} from "@services/contestService.js";
import {buildContestSchema} from "./createContestSchema.js";

export const CreateContestDialog = ({open = false, contest = null, onClose, onSuccess}) => {
    const {enqueueSnackbar} = useSnackbar();
    const queryClient = useQueryClient();
    const isSlugManuallyEdited = useRef(false);
    const isEdit = Boolean(contest?.id);
    const rawStatus = contest?.rawStatus || contest?.status;
    const isEnded = isEdit && (
        rawStatus === CONTEST_STATUS.ENDED ||
        rawStatus === CONTEST_STATUS.CANCELLED ||
        (contest?.endTime && dayjs().isAfter(dayjs(contest.endTime)))
    );
    const isStarted = isEdit && (
        isEnded ||
        rawStatus === CONTEST_STATUS.ONGOING ||
        (contest?.startTime && !dayjs().isBefore(dayjs(contest.startTime)))
    );

    const defaultRange = getDefaultContestTimeRange();

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        control,
        formState: {errors}
    } = useForm({
        resolver: zodResolver(buildContestSchema(isEdit)),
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

    const visibility = useWatch({control, name: "visibility"});

    const titleField = register("title");
    const slugField = register("slug");

    useEffect(() => {
        if (open) {
            if (contest) {
                isSlugManuallyEdited.current = true;
                reset({
                    title: contest.title || "",
                    slug: contest.slug || "",
                    description: contest.description || "",
                    mode: contest.mode || CONTEST_MODE.ICPC,
                    visibility: contest.visibility || CONTEST_VISIBILITY.PUBLIC,
                    password: "",
                    startTime: contest.startTime ? dayjs(contest.startTime).format("YYYY-MM-DDTHH:mm") : "",
                    endTime: contest.endTime ? dayjs(contest.endTime).format("YYYY-MM-DDTHH:mm") : "",
                    freezeTime: contest.freezeTime ? dayjs(contest.freezeTime).format("YYYY-MM-DDTHH:mm") : ""
                });
            } else {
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
        }
    }, [open, contest, reset]);

    const mutation = useMutation({
        mutationFn: (payload) => (isEdit ? updateContest(contest.id, payload) : createContest(payload)),
        onSuccess: (res) => {
            enqueueSnackbar(isEdit ? "Cập nhật kỳ thi thành công!" : "Tạo kỳ thi thành công!", {variant: "success"});
            queryClient.invalidateQueries({queryKey: ["contests"]});
            queryClient.invalidateQueries({queryKey: ["contest"]});
            onSuccess?.(res?.data);
            onClose?.();
        },
        onError: (err) => {
            const msg = err?.response?.data?.message || (isEdit ? "Không thể cập nhật kỳ thi. Vui lòng thử lại." : "Không thể tạo kỳ thi. Vui lòng thử lại.");
            enqueueSnackbar(msg, {variant: "error"});
        }
    });

    const handleFormSubmit = (data) => {
        const basePayload = {
            title: data.title.trim(),
            slug: data.slug.trim(),
            description: data.description?.trim() || null,
            mode: data.mode,
            visibility: data.visibility,
            password: data.visibility === CONTEST_VISIBILITY.PRIVATE ? (data.password?.trim() || null) : null,
            startTime: (isStarted && contest?.startTime)
                ? dayjs(contest.startTime).format("YYYY-MM-DDTHH:mm:ss")
                : dayjs(data.startTime).format("YYYY-MM-DDTHH:mm:ss"),
            endTime: (isEnded && contest?.endTime)
                ? dayjs(contest.endTime).format("YYYY-MM-DDTHH:mm:ss")
                : dayjs(data.endTime).format("YYYY-MM-DDTHH:mm:ss"),
            freezeTime: (isEnded && contest?.freezeTime)
                ? dayjs(contest.freezeTime).format("YYYY-MM-DDTHH:mm:ss")
                : (data.freezeTime ? dayjs(data.freezeTime).format("YYYY-MM-DDTHH:mm:ss") : null)
        };
        if (isEdit) {
            basePayload.status = contest.rawStatus || contest.status;
        }
        mutation.mutate(basePayload);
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
                {isEdit ? "Cập nhật kỳ thi" : "Tạo kỳ thi mới"}
            </DialogTitle>

            <DialogContent sx={{p: 0, mb: 3, overflowY: "visible"}}>
                <Stack spacing={2.5}>
                    <FormInput
                        label="Tiêu đề kỳ thi"
                        required
                        {...titleField}
                        onChange={(e) => {
                            titleField.onChange(e);
                            if (!isSlugManuallyEdited.current) {
                                setValue("slug", toSlug(e.target.value), {shouldValidate: true});
                            }
                        }}
                        error={Boolean(errors.title)}
                        helperText={errors.title?.message}
                        placeholder="Ví dụ: Đấu trường SQL Cuối học phần"
                    />

                    <FormInput
                        label="Đường dẫn định danh (Slug)"
                        required
                        {...slugField}
                        onChange={(e) => {
                            slugField.onChange(e);
                            isSlugManuallyEdited.current = Boolean(e.target.value.trim());
                        }}
                        slotProps={{inputLabel: {shrink: true}}}
                        error={Boolean(errors.slug)}
                        helperText={errors.slug?.message}
                        placeholder="dau-truong-sql-cuoi-hoc-phan"
                    />

                    <FormInput
                        label="Mô tả kỳ thi"
                        multiline
                        rows={1}
                        {...register("description")}
                        error={Boolean(errors.description)}
                        helperText={errors.description?.message}
                        placeholder="Mô tả tóm tắt nội dung và mục tiêu kỳ thi..."
                    />

                    <Box sx={{display: "flex", gap: 2}}>
                        <Controller
                            name="mode"
                            control={control}
                            render={({field}) => (
                                <FormInput
                                    select
                                    label="Thể thức"
                                    value={field.value}
                                    onChange={field.onChange}
                                    error={Boolean(errors.mode)}
                                    helperText={errors.mode?.message}
                                >
                                    <MenuItem value={CONTEST_MODE.ICPC}>ICPC</MenuItem>
                                    <MenuItem value={CONTEST_MODE.IOI}>Thông thường</MenuItem>
                                </FormInput>
                            )}
                        />

                        <Controller
                            name="visibility"
                            control={control}
                            render={({field}) => (
                                <FormInput
                                    select
                                    label="Hình thức"
                                    value={field.value}
                                    onChange={field.onChange}
                                    error={Boolean(errors.visibility)}
                                    helperText={errors.visibility?.message}
                                >
                                    <MenuItem value={CONTEST_VISIBILITY.PUBLIC}>Công khai</MenuItem>
                                    <MenuItem value={CONTEST_VISIBILITY.PRIVATE}>Nội bộ</MenuItem>
                                </FormInput>
                            )}
                        />
                    </Box>

                    {visibility === CONTEST_VISIBILITY.PRIVATE && (
                        <FormInput
                            label="Mật khẩu kỳ thi"
                            type="password"
                            required={!isEdit}
                            {...register("password")}
                            error={Boolean(errors.password)}
                            helperText={errors.password?.message}
                            placeholder={isEdit ? "Để trống nếu giữ nguyên mật khẩu hiện tại" : "Nhập mật khẩu để thí sinh vào phòng thi"}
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
                                        disabled={isStarted}
                                        value={field.value ? dayjs(field.value) : null}
                                        onChange={(val) => field.onChange(val && val.isValid() ? val.format("YYYY-MM-DDTHH:mm") : "")}
                                        format="DD/MM/YYYY HH:mm"
                                        slotProps={{
                                            textField: {
                                                variant: "standard",
                                                size: "small",
                                                required: true,
                                                fullWidth: true,
                                                error: Boolean(errors.startTime),
                                                helperText: errors.startTime?.message,
                                                sx: {"& .MuiInputBase-input, & .MuiPickersSectionList-root": {fontSize: "0.875rem"}}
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
                                        disabled={isEnded}
                                        value={field.value ? dayjs(field.value) : null}
                                        onChange={(val) => field.onChange(val && val.isValid() ? val.format("YYYY-MM-DDTHH:mm") : "")}
                                        format="DD/MM/YYYY HH:mm"
                                        slotProps={{
                                            textField: {
                                                variant: "standard",
                                                size: "small",
                                                required: true,
                                                fullWidth: true,
                                                error: Boolean(errors.endTime),
                                                helperText: errors.endTime?.message,
                                                sx: {"& .MuiInputBase-input, & .MuiPickersSectionList-root": {fontSize: "0.875rem"}}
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
                                    label="Thời điểm đóng băng bảng điểm (tùy chọn)"
                                    disabled={isEnded}
                                    value={field.value ? dayjs(field.value) : null}
                                    onChange={(val) => field.onChange(val && val.isValid() ? val.format("YYYY-MM-DDTHH:mm") : "")}
                                    format="DD/MM/YYYY HH:mm"
                                    slotProps={{
                                        textField: {
                                            variant: "standard",
                                            size: "small",
                                            fullWidth: true,
                                            error: Boolean(errors.freezeTime),
                                            helperText: errors.freezeTime?.message,
                                            sx: {"& .MuiInputBase-input, & .MuiPickersSectionList-root": {fontSize: "0.875rem"}}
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
                    {mutation.isPending ? "Đang lưu..." : (isEdit ? "Lưu thay đổi" : "Tạo kỳ thi")}
                </Button>
            </DialogActions>
        </Dialog>
    );
};
