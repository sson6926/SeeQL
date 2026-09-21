export const USER_ROLES = {
    ADMIN: "admin",
    TEACHER: "teacher",
    STUDENT: "student",
};

export const ROLE_CONFIG_MAP = {
    ADMIN: {
        label: "Quản trị viên",
        color: "error"
    },
    TEACHER: {
        label: "Giáo viên",
        color: "warning"
    },
    STUDENT: {
        label: "Sinh viên",
        color: "info"
    },
    USER: {
        label: "Sinh viên",
        color: "info"
    }
};

export const USER_ROLE_OPTIONS = [
    {value: "", label: "Tất cả vai trò"},
    {value: "ADMIN", label: "Quản trị viên (ADMIN)"},
    {value: "TEACHER", label: "Giáo viên (TEACHER)"},
    {value: "STUDENT", label: "Sinh viên (STUDENT)"}
];

export const ROLE_LIST = Object.values(USER_ROLES);

export const ROLE_HIERARCHY = [
    USER_ROLES.ADMIN,
    USER_ROLES.TEACHER,
    USER_ROLES.STUDENT,
];