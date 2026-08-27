export function buildNavbarFromItems(items) {
    const config = {
        left: [],
        center: [],
        right: [],
        drawer: []
    };

    items.forEach(item => {
        if (!item.position) return;

        const positions = Array.isArray(item.position) ? item.position : [item.position];

        positions.forEach(pos => {
            if (config[pos])  config[pos].push({ ...item, __order: item.order?.[pos] ?? 999 });
            else console.warn(`Position "${pos}" is invalid. Item is passed:`, item);
        });
    });

    Object.keys(config).forEach(pos => {
        config[pos] = config[pos].sort((a, b) => a.__order - b.__order) .map(({ ...rest}) => rest);
    });

    return config;
}

const DEFAULT_ITEMS = [
    {type: "menu", position: "left"},
    {type: "logo", position: "left"},
    {type: "themeToggle", position: "right"},
    {type: "userLabel", position: "drawer", order: {drawer: 0}},
];

export const DEFAULT_NAV_CONFIG = buildNavbarFromItems(DEFAULT_ITEMS);
