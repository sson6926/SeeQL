import {LandingPage} from "@pages/public/LandingPage/LandingPage";
import {Route, Routes} from "react-router-dom";
import {AuthRoutes} from "@routes/AuthRoutes.jsx";
import {SampleRoutes} from "@routes/SampleRoutes.jsx";

export const AppRoutes = () => {
    return (
        <Routes>
            <Route path={"/"} element={<LandingPage/>}/>

            {SampleRoutes()}
            {AuthRoutes()}
        </Routes>
    );
};