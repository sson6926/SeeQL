export const ROLE_DEFINITIONS = {
    ADMIN: {
        value: "admin",
        label: "Quản trị viên",
        color: "error"
    },
    TEACHER: {
        value: "teacher",
        label: "Giáo viên",
        color: "warning"
    },
    MODERATOR: {
        value: "moderator",
        label: "Điều phối viên",
        color: "success"
    },
    USER: {
        value: "user",
        label: "Học viên",
        color: "info"
    }
};

export const USER_ROLES = Object.fromEntries(
    Object.entries(ROLE_DEFINITIONS).map(([key, def]) => [key, def.value])
);

export const ROLE_CONFIG_MAP = Object.fromEntries(
    Object.entries(ROLE_DEFINITIONS).map(([key, def]) => [key, {label: def.label, color: def.color}])
);

export const USER_ROLE_OPTIONS = [
    {value: "", label: "Tất cả vai trò"},
    ...Object.entries(ROLE_DEFINITIONS).map(([key, def]) => ({
        value: key,
        label: def.label
    }))
];

export const ROLE_LIST = Object.values(USER_ROLES);

export const ROLE_HIERARCHY = [
    USER_ROLES.ADMIN,
    USER_ROLES.TEACHER,
    USER_ROLES.MODERATOR,
    USER_ROLES.USER
];