import {Outlet} from "react-router-dom";

import TransitionProvider from "../providers/TransitionProvider";

export default function RootLayout() {
    return (
        <TransitionProvider>
            <Outlet/>
        </TransitionProvider>
    );
}