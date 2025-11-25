import ReactDOM from 'react-dom/client';
import App from './App';

import '@gravity-ui/uikit/styles/fonts.css';
import '@gravity-ui/uikit/styles/styles.css';
import './styles/globals.scss';

import {ThemeProvider} from './components/ThemeProvider/ThemeProvider';
import {NavigationContextProvider} from './components/NavigationContext/NavigationContext';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
    <ThemeProvider>
        <NavigationContextProvider>
            <App />
        </NavigationContextProvider>
    </ThemeProvider>,
);
