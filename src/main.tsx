import {StrictMode} from "react";
import {createRoot} from "react-dom/client";

import {createBrowserRouter, RouterProvider,} from "react-router-dom";

import "./index.css";

import RootLayout from "./layouts/RootLayout.tsx";

import Projects from "./pages/Projects/Projects.tsx";

import HomePage from "./pages/HomePage/HomePage.tsx";

import About from "./pages/About/About.tsx";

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


            /*
            Add these when the pages exist:
            {
                path: "/Resume",
                element: <Resume />,
            },

            {
                path: "/Contact",
                element: <Contact />,
            },
            */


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