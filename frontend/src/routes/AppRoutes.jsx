import {Route, Routes} from "react-router-dom";
import {LandingPage} from "@pages/public/LandingPage/LandingPage";
import {AdminRoutes} from "@routes/AdminRoutes.jsx";
import {AuthRoutes} from "@routes/AuthRoutes.jsx";
import {DashboardRoutes} from "@routes/DashboardRoutes.jsx";
import {SampleRoutes} from "@routes/SampleRoutes.jsx";
import {ProblemRoutes} from "@routes/ProblemRoutes.jsx";
import {UserRoutes} from "@routes/UserRoutes.jsx";
import {ContestRoutes} from "@routes/ContestRoutes.jsx";
import {ErrorRoutes} from "@routes/ErrorRoutes.jsx";

export const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />

            {SampleRoutes()}
            {AdminRoutes()}
            {AuthRoutes()}
            {DashboardRoutes()}
            {ProblemRoutes()}
            {UserRoutes()}
            {ContestRoutes()}
            {ErrorRoutes()}
        </Routes>
    );
};