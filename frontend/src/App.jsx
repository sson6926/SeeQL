import {BrowserRouter} from "react-router-dom";
import {AppRoutes} from "@routes/AppRoutes";
import {AppProviders} from "./AppProviders.jsx";
import {ScrollToTopButton} from "@ui/button/ScrollToTopButton.jsx";
import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <AppProviders>
                <AppRoutes />
                <ScrollToTopButton />
            </AppProviders>
        </BrowserRouter>
    );
}

export default App;
