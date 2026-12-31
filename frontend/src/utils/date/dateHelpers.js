import dayjs from "dayjs";

export const formatDateTime = (dateString) => {
    if (!dateString) return "—";
    try {
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return dateString;
        const hours = String(date.getHours()).padStart(2, "0");
        const minutes = String(date.getMinutes()).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = date.getFullYear();
        return `${day}/${month}/${year} - ${hours}:${minutes}`;
    } catch {
        return dateString;
    }
};

export const formatDuration = (minutes) => {
    const totalMinutes = Number(minutes) || 0;
    if (totalMinutes <= 0) return "0 phút";
    const days = Math.floor(totalMinutes / 1440);
    const hours = Math.floor((totalMinutes % 1440) / 60);
    const mins = totalMinutes % 60;
    if (days > 0) {
        const parts = [`${days} ngày`];
        if (hours > 0) parts.push(`${hours} giờ`);
        if (mins > 0) parts.push(`${mins} phút`);
        return parts.join(" ");
    }
    if (hours > 0) {
        return mins > 0 ? `${hours} giờ ${mins} phút` : `${hours} giờ`;
    }
    return `${mins} phút`;
};

export const formatCountdown = (totalSeconds) => {
    const seconds = Math.max(0, Math.floor(Number(totalSeconds) || 0));
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;
    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedSeconds = String(remainingSeconds).padStart(2, "0");
    if (days > 0) {
        return `${days} ngày ${hours} giờ ${formattedMinutes} phút ${formattedSeconds} giây`;
    }
    return `${hours} giờ ${formattedMinutes} phút ${formattedSeconds} giây`;
};

export const formatDatetimeLocal = (date = new Date()) => {
    return dayjs(date).format("YYYY-MM-DDTHH:mm");
};

export const formatTime = (value) => {
    if (!value) return "—";
    const parsed = dayjs(value);
    return parsed.isValid() ? parsed.format("HH:mm:ss") : String(value);
};

export const formatUnixDateTime = (seconds) => {
    if (!seconds) return "—";
    return formatDateTime(seconds * 1000);
};

export const formatUnixTime = (seconds) => {
    if (!seconds) return "—";
    return formatTime(seconds * 1000);
};

export const getDefaultContestTimeRange = () => {
    const now = dayjs();
    return {
        startTime: now.add(1, "hour").format("YYYY-MM-DDTHH:mm"),
        endTime: now.add(3, "hour").format("YYYY-MM-DDTHH:mm")
    };
};
