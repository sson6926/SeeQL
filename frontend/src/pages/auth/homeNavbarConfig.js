import {buildNavbarFromItems} from "@constants/defaultNavbar.js";

export const HOME_LINKS = [
    {label: "Trang chủ", href: "/"},
];

const HOME_ITEMS = [
    {type: "menu", position: "left"},
    {type: "logo", position: "left"},
    {type: "links", items: HOME_LINKS, position: ["left", "drawer"]},
    {type: "themeToggle", position: "right"},
];

export const HOME_NAV_CONFIG = buildNavbarFromItems(HOME_ITEMS);