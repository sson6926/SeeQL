import {NAVIGATION_FEATURES} from "@configs/navigation/navigationFeatures.jsx";

export const buildSidebarSection = (rolePrefix, sectionTitle, featureKeys = []) => {
    const basePrefix = rolePrefix.startsWith("/") ? rolePrefix : `/${rolePrefix}`;

    return {
        title: sectionTitle,
        items: featureKeys.map((key) => {
            const feature = typeof key === "string" ? NAVIGATION_FEATURES[key] : key;
            return {
                text: feature.label,
                icon: feature.icon,
                path: `${basePrefix}${feature.subPath}`
            };
        })
    };
};
