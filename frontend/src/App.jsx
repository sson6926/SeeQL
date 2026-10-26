import {BrowserRouter} from 'react-router-dom';
import {AppRoutes} from '@routes/AppRoutes';
import {AppProviders} from "./AppProviders.jsx";

import "./App.css";
import {ScrollToTopButton} from "@ui/button/ScrollToTopButton.jsx";

function App() {
  return (
      <BrowserRouter>
          <AppProviders>
              <AppRoutes/>
              <ScrollToTopButton/>
          </AppProviders>
      </BrowserRouter>
  )

}

export default App;
