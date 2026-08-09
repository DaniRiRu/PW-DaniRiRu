import {StrictMode} from "react";
import {createRoot} from "react-dom/client";

import {createBrowserRouter, Navigate, RouterProvider,} from "react-router-dom";

import "./index.css";

import RootLayout from "./layouts/RootLayout.tsx";

import Projects from "./pages/Projects/Projects.tsx";

import HomePage from "./pages/HomePage/HomePage.tsx";

import About from "./pages/About/About.tsx";
import Contact from "./pages/Contact/Contact.tsx";

/*
    Import these once you have actually
    created the pages.

import About
    from "./pages/About/About.tsx";

import Resume
    from "./pages/Resume/Resume.tsx";

import Contact
    from "./pages/Contact/Contact.tsx";
*/

const router = createBrowserRouter([
    {
        element: <RootLayout/>,

        children: [
            {
                path: "/",
                element: <Navigate to="/Home" replace/>,
            },
            {
                path: "/Home",
                element: <HomePage/>,
            },

            {
                path: "/Projects",
                element: <Projects/>,
            },

            {
                path: "/About",
                element: <About/>,
            },
            {
                path: "/Contact",
                element: <Contact/>,
            },


        ],
    },
]);

createRoot(
    document.getElementById("root")!
).render(
    <StrictMode>
        <RouterProvider
            router={router}
        />
    </StrictMode>
);