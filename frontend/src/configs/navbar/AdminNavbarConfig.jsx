import {NotificationsButton} from "@ui/notification/NotificationsButton.jsx";
import {UserProfileMenu} from "@ui/user/UserProfileMenu.jsx";
import {buildNavbarFromItems} from "@constants/defaultNavbar.js";

export const ADMIN_NAVBAR_WIDGETS = [
    {
        key: "notifications",
        render: () => <NotificationsButton badgeContent={1}/>
    },
    {
        key: "profile",
        render: () => <UserProfileMenu/>
    }
];

export const ADMIN_NAVBAR_ITEMS = [
    {type: "menu", position: "left", order: {left: 0}},
    {type: "breadcrumbs", position: "left", order: {left: 1}},
    {type: "widgets", items: ADMIN_NAVBAR_WIDGETS, position: ["right", "drawer"]},
    {type: "themeToggle", position: "right"},
];

export const ADMIN_NAVBAR_CONFIG = buildNavbarFromItems(ADMIN_NAVBAR_ITEMS);