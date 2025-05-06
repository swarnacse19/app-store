import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root";
import Home from "../Pages/Home";
import Profile from "../Pages/Profile";
import Contact from "../Pages/Contact";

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
                Component: Profile
            },
            {
                path: '/contact',
                Component: Contact
            }
        ]
    },
    {
        path: "/auth",
        element: <h2>auth layout</h2>
    },
    {
        path: '/*',
        element: <h2>error page 404</h2>
    }
]);

export default router;