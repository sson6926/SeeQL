import {NavBar} from "@ui/navbar/NavBar.jsx";
import {Outlet} from "react-router-dom";
import {Container, Box} from "@mui/material";
import {Fragment} from "react";
import {DEFAULT_NAV_CONFIG} from "@configs/navbar/defaultNavbar.js";

export const NavbarLayout = ({
    navbarConfig = DEFAULT_NAV_CONFIG,
    containerProps = {},
    children,
    mainSx,
    ...props
}) => {
    return (
        <Fragment>
            <NavBar config={navbarConfig}/>

            <Box component="main" sx={mainSx} {...props}>
                <Container {...containerProps}>
                    {children ?? <Outlet/>}
                </Container>
            </Box>
        </Fragment>
    );
};