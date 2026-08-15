import { Menu, CheckSquare, Sun, Moon, LogOut } from "lucide-react";

import { getInitialTheme, applyTheme } from "../utils/theme";

import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import { logout } from "../redux/authSlice";

import { logoutUser } from "../services/authService";

const Navbar = ({ onMenuClick }) => {

    const [theme, setTheme] = useState(
        getInitialTheme()
    );

    useEffect(() => {
        applyTheme(theme);
    }, [theme]);

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const user = useSelector(
        (state) => state.auth.user
    );


    const handleLogout = async () => {

        try {

            await logoutUser();

            dispatch(logout());

            toast.success(
                "Logged out successfully"
            );

            navigate("/login", {
                replace: true
            });

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Logout failed"
            );

        }
    };

    return (
        <header
            className="
                fixed
                top-0
                left-0
                right-0
                z-50
                h-16
                bg-white
                dark:bg-slate-900
                border-b
                border-slate-200
                dark:border-slate-700
                transition-colors
            "
        >

            <div
                className="
                    h-full
                    flex
                    items-center
                    justify-between
                    px-4
                    sm:px-6
                "
            >

                {/* Left Side */}
                <div className="flex items-center gap-3">

                    {/* Mobile menu */}
                    <button
                        type="button"
                        onClick={onMenuClick}
                        className="
                            md:hidden
                            p-2
                            rounded-lg
                            text-slate-600
                            dark:text-slate-300
                            hover:bg-slate-100
                            dark:hover:bg-slate-800
                        "
                    >
                        <Menu size={22} />
                    </button>

                    {/* Logo */}
                    <button
                        type="button"
                        onClick={() => navigate("/dashboard")}
                        className="flex items-center gap-2 cursor-pointer"
                    >
                        {/* <div className="flex items-center gap-2"> */}

                        <div
                            className="
                                w-9
                                h-9
                                bg-indigo-600
                                rounded-lg
                                flex
                                items-center
                                justify-center
                                text-white
                            "
                        >
                            <CheckSquare
                                size={20}
                            />
                        </div>

                        <span
                            className="
                                font-bold
                                text-slate-900
                                dark:text-white
                            "
                        >
                            Adro Task Manager
                        </span>

                        {/* </div> */}
                    </button>

                </div>

                {/* Right Side */}
                <div className="flex items-center gap-2">

                    {/* Dark Mode */}
                    <button
                        type="button"
                        onClick={() => {

                            setTheme(
                                (current) => current === "dark" ? "light" : "dark"
                            );

                        }}
                        className="
                            p-2
                            rounded-lg
                            text-slate-600
                            dark:text-slate-300
                            hover:bg-slate-100
                            dark:hover:bg-slate-800
                            transition-colors
                        "
                        title={
                            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
                        }
                    >

                        {theme === "dark" ? (
                            <Sun size={20} />
                        ) : (
                            <Moon size={20} />
                        )}

                    </button>

                    {/* User Info */}
                    <div
                        className="
                            hidden
                            sm:block
                            text-right
                            mr-2
                        "
                    >

                        <p
                            className="
                                text-sm
                                font-medium
                                text-slate-800
                                dark:text-white
                            "
                        >
                            {user?.name}
                        </p>

                        <p
                            className="
                                text-xs
                                text-slate-500
                                dark:text-slate-400
                            "
                        >
                            {user?.email}
                        </p>

                    </div>

                    {/* Logout Button */}
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="
                            p-2
                            rounded-lg
                            text-slate-600
                            dark:text-slate-300
                            hover:bg-red-50
                            dark:hover:bg-red-950
                            hover:text-red-600
                            dark:hover:text-red-400
                            transition-colors
                        "
                        title="Logout"
                    >
                        <LogOut size={20} />
                    </button>

                </div>

            </div>

        </header>
    );
};

export default Navbar;