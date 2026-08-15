import {
    Search,
    SlidersHorizontal,
    X
} from "lucide-react";

const TaskFilters = ({
    search,
    setSearch,
    status,
    setStatus,
    priority,
    setPriority,
    category,
    setCategory,
    onClear
}) => {
    const hasFilters =
        search ||
        status !== "all" ||
        priority !== "all" ||
        category !== "all";

    const inputClass = `
        w-full
        px-4
        py-2.5
        bg-white
        dark:bg-slate-800
        border
        border-slate-300
        dark:border-slate-600
        text-slate-900
        dark:text-slate-100
        placeholder:text-slate-400
        dark:placeholder:text-slate-500
        rounded-lg
        outline-none
        focus:ring-2
        focus:ring-indigo-500
        focus:border-indigo-500
        transition-colors
    `;

    return (
        <div
            className="
                bg-white
                dark:bg-slate-800
                border
                border-slate-200
                dark:border-slate-700
                rounded-xl
                p-4
                transition-colors
            "
        >
            {/* Header */}
            <div className="flex items-center gap-2 mb-4">

                <SlidersHorizontal
                    size={18}
                    className="
                        text-slate-500
                        dark:text-slate-400
                    "
                />

                <h2
                    className="
                        font-medium
                        text-slate-800
                        dark:text-slate-200
                    "
                >
                    Filter Tasks
                </h2>

            </div>


            {/* Filters */}
            <div
                className="
                    grid
                    grid-cols-1
                    sm:grid-cols-2
                    lg:grid-cols-4
                    gap-3
                "
            >

                {/* Search */}
                <div
                    className="
                        relative
                        sm:col-span-2
                        lg:col-span-1
                    "
                >

                    <Search
                        size={18}
                        className="
                            absolute
                            left-3
                            top-1/2
                            -translate-y-1/2
                            text-slate-400
                            dark:text-slate-500
                        "
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                        placeholder="Search tasks..."
                        className={`
                            ${inputClass}
                            pl-10
                        `}
                    />

                </div>


                {/* Status */}
                <select
                    value={status}
                    onChange={(e) =>
                        setStatus(
                            e.target.value
                        )
                    }
                    className={inputClass}
                >
                    <option value="all">
                        All Status
                    </option>

                    <option value="pending">
                        Pending
                    </option>

                    <option value="completed">
                        Completed
                    </option>
                </select>


                {/* Priority */}
                <select
                    value={priority}
                    onChange={(e) =>
                        setPriority(
                            e.target.value
                        )
                    }
                    className={inputClass}
                >
                    <option value="all">
                        All Priorities
                    </option>

                    <option value="high">
                        High
                    </option>

                    <option value="medium">
                        Medium
                    </option>

                    <option value="low">
                        Low
                    </option>
                </select>


                {/* Category */}
                <select
                    value={category}
                    onChange={(e) =>
                        setCategory(
                            e.target.value
                        )
                    }
                    className={inputClass}
                >
                    <option value="all">
                        All Categories
                    </option>

                    <option value="work">
                        Work
                    </option>

                    <option value="personal">
                        Personal
                    </option>

                    <option value="study">
                        Study
                    </option>

                    <option value="development">
                        Development
                    </option>
                </select>

            </div>


            {/* Clear filters */}
            {hasFilters && (
                <div className="mt-3 flex justify-end">

                    <button
                        type="button"
                        onClick={onClear}
                        className="
                            inline-flex
                            items-center
                            gap-1.5
                            text-sm
                            text-slate-500
                            dark:text-slate-400
                            hover:text-red-600
                            dark:hover:text-red-400
                            transition-colors
                        "
                    >
                        <X size={15} />

                        Clear filters
                    </button>

                </div>
            )}

        </div>
    );
};

export default TaskFilters;