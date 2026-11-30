import {z} from "zod";
import dayjs from "dayjs";
import {CONTEST_MODE, CONTEST_VISIBILITY} from "@constants/contestConstants.js";

export const buildContestSchema = (isEdit = false) => z.object({
    title: z.string()
        .trim()
        .min(1, "Tiêu đề không được để trống")
        .max(255, "Tiêu đề tối đa 255 ký tự"),
    slug: z.string()
        .trim()
        .min(1, "Slug không được để trống")
        .max(300, "Slug tối đa 300 ký tự")
        .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug chỉ chứa chữ thường, số và dấu gạch nối"),
    description: z.string()
        .trim()
        .optional()
        .or(z.literal("")),
    mode: z.enum([CONTEST_MODE.ICPC, CONTEST_MODE.IOI]),
    visibility: z.enum([CONTEST_VISIBILITY.PUBLIC, CONTEST_VISIBILITY.PRIVATE]),
    password: z.string()
        .optional()
        .or(z.literal("")),
    startTime: z.string()
        .min(1, "Thời gian bắt đầu là bắt buộc"),
    endTime: z.string()
        .min(1, "Thời gian kết thúc là bắt buộc"),
    freezeTime: z.string()
        .optional()
        .or(z.literal(""))
}).refine((data) => {
    if (!isEdit && data.visibility === CONTEST_VISIBILITY.PRIVATE) {
        return Boolean(data.password && data.password.trim().length > 0);
    }
    return true;
}, {
    message: "Kỳ thi kín bắt buộc phải có mật khẩu",
    path: ["password"]
}).refine((data) => {
    if (data.startTime && data.endTime) {
        return dayjs(data.endTime).isAfter(dayjs(data.startTime));
    }
    return true;
}, {
    message: "Thời gian kết thúc phải sau thời gian bắt đầu",
    path: ["endTime"]
});

export const createContestSchema = buildContestSchema(false);
