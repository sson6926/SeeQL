import {ROOT_PATH} from "@constants/routePaths.js";
import {ROLE_LIST} from "@constants/userRoles.js";
import {
    ACTION_BREADCRUMB_LABELS,
    RESOURCE_BREADCRUMB_LABELS,
    STATIC_BREADCRUMB_MAP
} from "@constants/breadcrumbMap.js";

const resolveBreadcrumbLabel = (accumulatedPath, segment, prevSegment) => {
    if (STATIC_BREADCRUMB_MAP[accumulatedPath]) {
        return STATIC_BREADCRUMB_MAP[accumulatedPath];
    }

    if (ACTION_BREADCRUMB_LABELS[segment]) {
        return ACTION_BREADCRUMB_LABELS[segment];
    }

    if (RESOURCE_BREADCRUMB_LABELS[prevSegment]) {
        return RESOURCE_BREADCRUMB_LABELS[prevSegment];
    }

    return segment.charAt(0).toUpperCase() + segment.slice(1);
};

export const getBreadcrumbsByPath = (pathname) => {
    if (!pathname || pathname === ROOT_PATH) {
        return [{text: "Tổng quan", path: ROOT_PATH}];
    }

    const segments = pathname.split("/").filter(Boolean);
    const isRolePrefix = ROLE_LIST.includes(segments[0]);

    const crumbs = [];
    let accumulatedPath = "";

    segments.forEach((segment, idx) => {
        accumulatedPath += `/${segment}`;

        if (isRolePrefix && idx === 0) {
            return;
        }

        const prevSegment = idx > 0 ? segments[idx - 1] : "";
        const label = resolveBreadcrumbLabel(accumulatedPath, segment, prevSegment);

        crumbs.push({
            text: label,
            path: accumulatedPath
        });
    });

    return crumbs;
};
