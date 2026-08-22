import { LandingPage } from "@pages/LandingPage/LandingPage"
import { Route, Routes } from "react-router-dom"

export const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
        </Routes>
    )
}