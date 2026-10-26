import {buildNavbarFromItems} from "@configs/navbar/defaultNavbar.js";

export const PUBLIC_NAV_LINKS = [
    {label: "Trang chủ", href: "/"},
];

const PUBLIC_NAV_ITEMS = [
    {type: "menu", position: "left"},
    {type: "logo", position: "left"},
    {type: "links", items: PUBLIC_NAV_LINKS, position: ["left", "drawer"]},
    {type: "themeToggle", position: "right"},
];

export const PUBLIC_NAVBAR_CONFIG = buildNavbarFromItems(PUBLIC_NAV_ITEMS);
