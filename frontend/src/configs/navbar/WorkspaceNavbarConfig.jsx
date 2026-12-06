import {UserProfileMenu} from "@ui/user/UserProfileMenu.jsx";
import {NotificationsButton} from "@ui/notification/NotificationsButton.jsx";
import {buildNavbarFromItems} from "@configs/navbar/defaultNavbar.js";

export const WORKSPACE_NAVBAR_WIDGETS = [
    {
        key: "notifications",
        render: () => <NotificationsButton />
    },
    {
        key: "profile",
        render: () => <UserProfileMenu />
    }
];

export const WORKSPACE_NAVBAR_ITEMS = [
    {type: "menu", position: "left", order: {left: 0}},
    {type: "breadcrumbs", position: "left", order: {left: 1}},
    {type: "widgets", items: WORKSPACE_NAVBAR_WIDGETS, position: ["right", "drawer"]},
    {type: "themeToggle", position: "right"},
];

export const WORKSPACE_NAVBAR_CONFIG = buildNavbarFromItems(WORKSPACE_NAVBAR_ITEMS);

export const FOCUSED_WORKSPACE_NAVBAR_ITEMS = [
    {type: "logo", position: "left", order: {left: 0}},
    {type: "breadcrumbs", position: "left", order: {left: 1}},
    {type: "widgets", items: WORKSPACE_NAVBAR_WIDGETS, position: ["right", "drawer"]},
    {type: "themeToggle", position: "right"},
];

export const FOCUSED_WORKSPACE_NAVBAR_CONFIG = {
    ...buildNavbarFromItems(FOCUSED_WORKSPACE_NAVBAR_ITEMS),
    fullWidth: true
};