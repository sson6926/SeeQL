import {ADMIN_SIDEBAR_SECTIONS} from "@configs/sidebar/AdminSidebarConfig.jsx";
import {STUDENT_SIDEBAR_SECTIONS} from "@configs/sidebar/StudentSidebarConfig.jsx";
import {TEACHER_SIDEBAR_SECTIONS} from "@configs/sidebar/TeacherSidebarConfig.jsx";

export const resolvePlaygroundSidebarSections = (activeRole) => {
    const cleanRole = activeRole ? String(activeRole).toLowerCase().replace(/^role_/, "") : "";
    if (cleanRole === "admin") return ADMIN_SIDEBAR_SECTIONS;
    if (cleanRole === "teacher") return TEACHER_SIDEBAR_SECTIONS;
    return STUDENT_SIDEBAR_SECTIONS;
};

export const formatSecondsDuration = (seconds) => {
    const safe = Math.max(0, Math.floor(Number(seconds) || 0));
    const hours = Math.floor(safe / 3600);
    const minutes = Math.floor((safe % 3600) / 60);
    if (hours > 0 && minutes > 0) return `${hours} giờ ${minutes} phút`;
    if (hours > 0) return `${hours} giờ`;
    if (minutes > 0) return `${minutes} phút`;
    return `${safe} giây`;
};

export const formatCompactDuration = (seconds) => {
    const safe = Math.max(0, Math.floor(Number(seconds) || 0));
    const hours = Math.floor(safe / 3600);
    const minutes = Math.floor((safe % 3600) / 60);
    if (hours > 0 && minutes > 0) return `${hours}g ${minutes}p`;
    if (hours > 0) return `${hours}g`;
    if (minutes > 0) return `${minutes}p`;
    return `${safe}s`;
};

export const formatPeriodLabel = (periodYm) => {
    if (!periodYm || !periodYm.includes("-")) return periodYm || "—";
    const [year, month] = periodYm.split("-");
    return `T${Number(month)}/${year.slice(-2)}`;
};
