import {ProtectedRoute} from "@routes/guards/ProtectedRoute.jsx";
import {Suspense} from "react";
import {Route, Routes} from "react-router-dom";
import {PageLoadingFallback} from "@ui/backdrop/PageLoadingFallback.jsx";
import {lazyNamed} from "@utils/routing/lazyNamed.js";
import {AdminRoutes} from "@routes/AdminRoutes.jsx";
import {AuthRoutes} from "@routes/AuthRoutes.jsx";
import {DashboardRoutes} from "@routes/DashboardRoutes.jsx";
import {SampleRoutes} from "@routes/SampleRoutes.jsx";
import {ProblemRoutes} from "@routes/ProblemRoutes.jsx";
import {TopicRoutes} from "@routes/TopicRoutes.jsx";
import {UserRoutes} from "@routes/UserRoutes.jsx";
import {ContestRoutes} from "@routes/ContestRoutes.jsx";
import {SubmissionRoutes} from "@routes/SubmissionRoutes.jsx";
import {ErrorRoutes} from "@routes/ErrorRoutes.jsx";

const Playground = lazyNamed(() => import("@pages/playground/Playground.jsx"), "Playground");
const LandingPage = lazyNamed(() => import("@pages/public/LandingPage/LandingPage"), "LandingPage");

export const AppRoutes = () => {
    return (
        <Suspense fallback={<PageLoadingFallback />}>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route element={<ProtectedRoute />}><Route path="/playground/:id?" element={<Playground />} /></Route>

            {SampleRoutes()}
            {AdminRoutes()}
            {AuthRoutes()}
            {DashboardRoutes()}
            {ProblemRoutes()}
            {TopicRoutes()}
            {UserRoutes()}
            {ContestRoutes()}
            {SubmissionRoutes()}
            {ErrorRoutes()}
        </Routes>
    </Suspense>
);
};