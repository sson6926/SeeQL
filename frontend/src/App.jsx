import {BrowserRouter} from 'react-router-dom';
import {AppRoutes} from '@routes/AppRoutes';
import {AppProviders} from "./AppProviders.jsx";

import "./App.css";

function App() {
  return (
      <BrowserRouter>
          <AppProviders>
              <AppRoutes/>
          </AppProviders>
      </BrowserRouter>
  )

}

export default App;
