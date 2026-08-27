import {NavBar} from "@ui/navbar/NavBar.jsx";
import {Outlet} from "react-router-dom";
import {Container} from "@mui/material";
import {Fragment} from "react";
import {DEFAULT_NAV_CONFIG} from "@constants/defaultNavbar.js";

export const NavbarLayout = ({navbarConfig = DEFAULT_NAV_CONFIG, containerProps = {}, children,}) => {
    return (
        <Fragment>
            <NavBar config={navbarConfig}/>

            <main>
                <Container {...containerProps}>
                    {children ?? <Outlet/>}
                </Container>
            </main>
        </Fragment>
    );
};