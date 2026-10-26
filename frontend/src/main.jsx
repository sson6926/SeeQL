import {Fragment, StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.jsx';

const render = (strictMode = false) => {
    const RootComponent = strictMode ? StrictMode : Fragment;

    createRoot(document.getElementById("root")).render(
        <RootComponent>
            <App/>
        </RootComponent>
    );
};

render();
