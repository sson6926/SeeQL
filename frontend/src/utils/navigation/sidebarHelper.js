import {NAVIGATION_FEATURES} from "@configs/navigation/navigationFeatures.jsx";
import {ROLE_BASE_PATHS} from "@constants/userRoles.js";

export const buildSidebarSection = (roleOrPrefix, sectionTitle, featureKeys = []) => {
    const rawKey = String(roleOrPrefix || "").replace(/^\//, "");
    const basePrefix = ROLE_BASE_PATHS[rawKey]
        || ROLE_BASE_PATHS[roleOrPrefix]
        || (roleOrPrefix?.startsWith?.("/") ? roleOrPrefix : `/${roleOrPrefix}`);

    return {
        title: sectionTitle,
        items: featureKeys.map((key) => {
            const feature = typeof key === "string" ? NAVIGATION_FEATURES[key] : key;
            return {
                text: feature.label,
                icon: feature.icon,
                path: feature.path ?? `${basePrefix}${feature.subPath}`,
                exact: Boolean(feature.exact)
            };
        })
    };
};