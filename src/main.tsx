import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'

import {createBrowserRouter, RouterProvider} from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage.tsx";
import Projects from "./pages/Projects/Projects.tsx";

const router = createBrowserRouter([
    {path: "/Home", element: <HomePage/>},
    {path: "/Projects", element: <Projects/>},
]);


createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <RouterProvider router={router}/>
    </StrictMode>,
)
