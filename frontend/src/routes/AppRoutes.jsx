import {LandingPage} from "@pages/public/LandingPage/LandingPage";
import {Route, Routes} from "react-router-dom";
import {AuthRoutes} from "@routes/AuthRoutes.jsx";
import {TestComponentPage} from "@pages/sample/TestComponentPage.jsx";

export const AppRoutes = () => {
    return (
        <Routes>
            <Route path={"/"} element={<LandingPage/>}/>
            <Route key={"test-component"} path={"/test/component"} element={<TestComponentPage/>}/>

            {AuthRoutes()}
        </Routes>
    );
};