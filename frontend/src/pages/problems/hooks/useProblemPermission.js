import {useAuth} from "@hooks/auth/useAuth.js";
import {USER_ROLES} from "@constants/userRoles.js";

export const useProblemPermission = () => {
    const {user, activeRole, hasRole, hasAnyRole} = useAuth();

    const isAdmin = hasRole(USER_ROLES.ADMIN);
    const isTeacher = hasRole(USER_ROLES.TEACHER);
    const isTeacherOrAdmin = hasAnyRole([USER_ROLES.ADMIN, USER_ROLES.TEACHER]);

    const canCreate = isTeacherOrAdmin;
    const canViewInternalDetails = isTeacherOrAdmin;
    const canViewTestCases = isTeacherOrAdmin;
    const canViewSchemaSql = isTeacherOrAdmin;
    const canViewSolutionSql = isTeacherOrAdmin;

    const isOwner = (problem) => {
        if (!user?.id || !problem) return false;
        const authorId = problem.created_by ?? problem.createdBy ?? problem.authorId;
        if (authorId === undefined || authorId === null) return true;
        return String(authorId) === String(user.id);
    };

    const canEdit = (problem) => {
        if (isAdmin) return true;
        if (isTeacher) return isOwner(problem);
        return false;
    };

    const canDelete = (problem) => canEdit(problem);

    const canViewDraft = (problem) => {
        if (isAdmin) return true;
        if (isTeacher) return isOwner(problem);
        return false;
    };

    return {
        user,
        role: activeRole,
        canCreate,
        canViewInternalDetails,
        canViewTestCases,
        canViewSchemaSql,
        canViewSolutionSql,
        isOwner,
        canEdit,
        canDelete,
        canViewDraft
    };
};
