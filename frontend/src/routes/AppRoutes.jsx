import {Route, Routes} from "react-router-dom";
import {LandingPage} from "@pages/public/LandingPage/LandingPage";
import {AuthRoutes} from "@routes/AuthRoutes.jsx";
import {DashboardRoutes} from "@routes/DashboardRoutes.jsx";
import {SampleRoutes} from "@routes/SampleRoutes.jsx";
import {ProblemRoutes} from "@routes/ProblemRoutes.jsx";
import {ErrorRoutes} from "@routes/ErrorRoutes.jsx";

export const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />

            {SampleRoutes()}
            {AuthRoutes()}
            {DashboardRoutes()}
            {ProblemRoutes()}
            {ErrorRoutes()}
        </Routes>
    );
};