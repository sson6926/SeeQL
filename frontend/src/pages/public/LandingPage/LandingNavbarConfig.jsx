import {Button} from "@mui/material";
import {Link as RouterLink} from "react-router-dom";
import {AUTH_PATHS} from "@constants/routePaths.js";
import {buildNavbarFromItems} from "@constants/defaultNavbar.js";

export const LANDING_LINKS = [
    {label: "Giới thiệu", href: "#landing"},
    {label: "Tính năng", href: "#about"},
];

export const LANDING_WIDGETS = [
    {
        key: "signup",
        mobileDisplay: "drawer",
        render: (props) => (
            <Button
                variant="outlined"
                color="primary"
                component={RouterLink}
                to={AUTH_PATHS.SIGN_UP}
                {...props}
            >
                Đăng ký
            </Button>
        ),
    },
    {
        key: "signin",
        mobileDisplay: "drawer",
        render: (props) => (
            <Button
                variant="contained"
                color="primary"
                component={RouterLink}
                to={AUTH_PATHS.SIGN_IN}
                {...props}
            >
                Đăng nhập
            </Button>
        ),
    },
];

const LANDING_ITEMS = [
    {type: "menu", position: "left"},
    {type: "logo", position: "left"},
    {type: "links", items: LANDING_LINKS, position: ["left", "drawer"]},
    {type: "widgets", items: LANDING_WIDGETS, position: ["right", "drawer"]},
    {type: "themeToggle", position: "right"},
];

export const LANDING_NAV_CONFIG = buildNavbarFromItems(LANDING_ITEMS);
