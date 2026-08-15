import {LayoutDashboard, ListTodo, X, CheckSquare, Sparkles} from "lucide-react";

import {NavLink} from "react-router-dom";

const Sidebar = ({isOpen, onClose}) => {

    const links = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "Tasks",
            path: "/tasks",
            icon: ListTodo
        }
    ];

    return (
        <>
            {/* Mobile overlay */}

            {isOpen && (
                <div
                    onClick={onClose}
                    className="
                        fixed
                        inset-0
                        bg-black/40
                        z-40
                        md:hidden
                    "
                />
            )}

            <aside
                className={`
                    fixed
                    top-0
                    bottom-0
                    left-0
                    z-50
                    md:z-40
                    w-64
                    bg-white
                    dark:bg-slate-900
                    border-r
                    border-slate-200
                    dark:border-slate-700
                    pt-16
                    transition-all
                    duration-200

                    ${isOpen
                        ? "translate-x-0"
                        : "-translate-x-full"
                    }

                    md:translate-x-0
                `}
            >

                {/* Mobile close */}

                <button
                    type="button"
                    onClick={onClose}
                    className="
                        absolute
                        top-4
                        right-4
                        md:hidden
                        p-2
                        rounded-lg
                        text-slate-600
                        dark:text-slate-300
                        hover:bg-slate-100
                        dark:hover:bg-slate-800
                    "
                >
                    <X size={20} />
                </button>


                {/* Sidebar Content */}

                <div className="flex h-full flex-col">

                    {/* Workspace Header */}

                    {/*
                    <div
                        className="
                            px-5
                            pt-5
                            pb-4
                        "
                    >

                        <div
                            className="
                                flex
                                items-center
                                gap-3
                            "
                        >

                            <div
                                className="
                                    w-10
                                    h-10
                                    rounded-xl
                                    bg-indigo-100
                                    dark:bg-indigo-950
                                    flex
                                    items-center
                                    justify-center
                                    text-indigo-600
                                    dark:text-indigo-400
                                "
                            >
                                <CheckSquare
                                    size={21}
                                />
                            </div>


                            <div className="min-w-0">

                                <p
                                    className="
                                        text-sm
                                        font-semibold
                                        text-slate-900
                                        dark:text-white
                                    "
                                >
                                    Adro Task Manager
                                </p>

                                <p
                                    className="
                                        text-xs
                                        text-slate-500
                                        dark:text-slate-400
                                        mt-0.5
                                    "
                                >
                                    Task workspace
                                </p>

                            </div>

                        </div>

                    </div>
                    */}

                    {/* Divider */}
                    <div
                        className="
                            mx-4
                            border-t
                            border-slate-200
                            dark:border-slate-700
                        "
                    />

                    {/* Navigation */}
                    <nav className="px-4 pt-4">
                        <p
                            className="
                                px-3
                                mb-2
                                text-[11px]
                                font-semibold
                                uppercase
                                tracking-wider
                                text-slate-400
                                dark:text-slate-500
                            "
                        >
                            Workspace
                        </p>

                        <div className="space-y-1.5">

                            {links.map((link) => {

                                const Icon = link.icon;

                                return (
                                    <NavLink
                                        key={link.path}
                                        to={link.path}
                                        onClick={onClose}
                                        className={({
                                            isActive
                                        }) =>
                                            `
                                            flex
                                            items-center
                                            gap-3
                                            px-3
                                            py-3
                                            rounded-xl
                                            text-sm
                                            font-medium
                                            transition-colors

                                            ${isActive
                                                ? `
                                                        bg-indigo-50
                                                        dark:bg-indigo-950/70
                                                        text-indigo-600
                                                        dark:text-indigo-400
                                                    `
                                                : `
                                                        text-slate-600
                                                        dark:text-slate-300
                                                        hover:bg-slate-100
                                                        dark:hover:bg-slate-800
                                                        hover:text-slate-900
                                                        dark:hover:text-white
                                                    `
                                            }
                                            `
                                        }
                                    >

                                        <span
                                            className={`
                                                flex
                                                items-center
                                                justify-center
                                                w-8
                                                h-8
                                                rounded-lg

                                                ${link.path ===
                                                    "/dashboard"
                                                    ? `
                                                            bg-slate-100
                                                            dark:bg-slate-800
                                                        `
                                                    : `
                                                            bg-slate-100
                                                            dark:bg-slate-800
                                                        `
                                                }
                                            `}
                                        >
                                            <Icon size={18} />
                                        </span>


                                        <span>
                                            {link.name}
                                        </span>

                                    </NavLink>
                                );
                            })}

                        </div>

                    </nav>

                    {/* Bottom Extra Info */}
                    <div className="mt-auto p-4">

                        <div
                            className="
                                rounded-xl
                                border
                                border-slate-200
                                dark:border-slate-700
                                bg-slate-50
                                dark:bg-slate-800/60
                                p-4
                            "
                        >

                            <div
                                className="
                                    flex
                                    items-center
                                    gap-2
                                    mb-2
                                "
                            >

                                <Sparkles
                                    size={16}
                                    className="
                                        text-indigo-600
                                        dark:text-indigo-400
                                    "
                                />

                                <span
                                    className="
                                        text-xs
                                        font-semibold
                                        text-slate-700
                                        dark:text-slate-200
                                    "
                                >
                                    Smart Workspace
                                </span>

                            </div>


                            <p
                                className="
                                    text-xs
                                    leading-relaxed
                                    text-slate-500
                                    dark:text-slate-400
                                "
                            >
                                Organize your tasks, track progress, use AI assistance, and stay productive.
                            </p>

                        </div>

                    </div>

                </div>

            </aside>

        </>
    );
};


export default Sidebar;