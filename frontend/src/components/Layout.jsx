import {
    useState
} from "react";

import {
    Outlet
} from "react-router-dom";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";


const Layout = () => {

    const [sidebarOpen, setSidebarOpen] =
        useState(false);


    return (
        <div
            className="
                min-h-screen
                bg-slate-50
                dark:bg-slate-950
                transition-colors
            "
        >

            <Navbar
                onMenuClick={() =>
                    setSidebarOpen(true)
                }
            />

            <Sidebar
                isOpen={sidebarOpen}
                onClose={() =>
                    setSidebarOpen(false)
                }
            />


            <main
                className="
                    pt-16
                    md:ml-64
                "
            >

                <div
                    className="
                        p-4
                        sm:p-6
                        lg:p-8
                    "
                >
                    <Outlet />
                </div>

            </main>

        </div>
    );
};


export default Layout;