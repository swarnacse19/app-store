import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root";
import Home from "../Pages/Home";
import Profile from "../Pages/Profile";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import PrivateRoute from "../provider/PrivateRoute";
import ErrorPage from "../Pages/ErrorPage";
import Developers from "../Pages/Developers";
import AppDetails from "../Pages/AppDetails";

const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: '/profile',
                element: (
                    <PrivateRoute>
                        <Profile></Profile>
                    </PrivateRoute>
                ),
            },
            {
                path: '/developers',
                element: (
                    <PrivateRoute>
                        <Developers></Developers>
                    </PrivateRoute>
                )
            },
            {
                path: '/app/:id',
                loader:()=>fetch('/appsData.json'),
                element:(
                    <PrivateRoute>
                        <AppDetails></AppDetails>
                    </PrivateRoute>
                )
            }
        ]
    },
    {
        path: "/login",
        Component: Login
    },
    {
        path: "/register",
        Component: Register
    },
    {
        path: '/*',
        Component: ErrorPage
    }
]);

export default router;