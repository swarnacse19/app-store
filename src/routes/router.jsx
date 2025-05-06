import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root";
import Home from "../Pages/Home";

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
                path: '/login',
                element: <h2>this is login</h2>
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