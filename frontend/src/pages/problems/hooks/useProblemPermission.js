import {useCallback} from "react";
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

    const isOwner = useCallback((problem) => {
        if (!user?.id || !problem) return false;
        const authorId = problem.author?.id ?? problem.created_by ?? problem.createdBy ?? problem.authorId;
        if (authorId === undefined || authorId === null) return false;
        return String(authorId) === String(user.id);
    }, [user?.id]);

    const canEdit = useCallback((problem) => {
        if (isAdmin) return true;
        if (isTeacher) return isOwner(problem);
        return false;
    }, [isAdmin, isOwner, isTeacher]);

    const canDelete = useCallback((problem) => canEdit(problem), [canEdit]);

    const canViewDraft = useCallback(() => isTeacherOrAdmin, [isTeacherOrAdmin]);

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
