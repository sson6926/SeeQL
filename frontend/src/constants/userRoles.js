export const USER_ROLES = {
    ADMIN: "admin",
    TEACHER: "teacher",
    STUDENT: "student",
};

export const ROLE_LIST = Object.values(USER_ROLES);

export const ROLE_HIERARCHY = [
    USER_ROLES.ADMIN,
    USER_ROLES.TEACHER,
    USER_ROLES.STUDENT
];
