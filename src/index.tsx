import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { About } from "@/pages/About";
import { Shop } from "@/pages/Shop";
import { Suspense } from "react";
import App from "@/components/App";

const root = document.getElementById('root');

if (!root) {
    throw new Error('no element');
}

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: '/about',
                element: <Suspense fallback={<div>AboutLoading...</div>}><About /></Suspense>
            },

            {
                path: '/shop',
                element: <Suspense fallback={<div>ShopLoading...</div>}><Shop /></Suspense>
            }
        ]
    }
])

const container = createRoot(root);
container.render(<RouterProvider router={router} />);