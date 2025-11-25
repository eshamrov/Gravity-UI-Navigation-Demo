import {createBrowserRouter, RouterProvider, Navigate} from 'react-router-dom';

import {Wrapper} from './components/Wrapper';

import {Documentation} from './pages/Documentation/Documentation';
import {Logs} from './pages/Logs/Logs';
import {Monitoring} from './pages/Monitoring/Monitoring';
import {Operations} from './pages/Operations/Operations';
import {Overview} from './pages/Overview/Overview';

const router = createBrowserRouter([
    {
        path: '/',
        element: <Wrapper />,
        children: [
            {
                index: true,
                element: <Overview />,
            },
            {
                path: 'overview',
                element: <Navigate replace to="/" />,
            },
            {
                path: 'monitoring',
                element: <Monitoring />,
            },
            {
                path: 'operations',
                element: <Operations />,
            },
            {
                path: 'logs',
                element: <Logs />,
            },
            {
                path: 'documentation',
                element: <Documentation />,
            },
        ],
    },
]);

const App = () => {
    return <RouterProvider router={router} />;
};

export default App;
