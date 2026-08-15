import { CheckCircle2, Clock3, ListTodo, AlertTriangle, Plus, ArrowRight, LoaderCircle, Sparkles, Calendar } from "lucide-react";

import { Link } from "react-router-dom";

import { useEffect, useState } from "react";

import toast from "react-hot-toast";

import StatCard from "../components/StatCard";

import { getTasks } from "../services/taskService";

import { generateDailyPlan } from "../services/aiService";

const Dashboard = () => {

    const [tasks, setTasks] = useState([]);

    const [loading, setLoading] = useState(true);

    const [generatingPlan, setGeneratingPlan] = useState(false);

    const [dailyPlan, setDailyPlan] = useState(null);

    /* Fetch Tasks */
    useEffect(() => {
        const fetchDashboardTasks = async () => {
            try {
                setLoading(true);

                const response =
                    await getTasks({
                        limit: 50
                    });

                setTasks(
                    response.tasks || []
                );

            } catch (error) {

                console.error(
                    "Failed to fetch dashboard tasks:",
                    error
                );

                toast.error(
                    error.response?.data?.message ||
                    "Failed to load dashboard"
                );

            } finally {
                setLoading(false);
            }
        };

        fetchDashboardTasks();
    }, []);

    /* Generate AI Daily Plan */
    const handleGenerateDailyPlan = async () => {
        try {
            setGeneratingPlan(true);

            const response = await generateDailyPlan();

            if (!response?.data) {
                throw new Error(
                    "Invalid daily plan response"
                );
            }

            setDailyPlan(
                response.data
            );

            toast.success(
                "AI daily plan generated"
            );

        } catch (error) {

            console.error(
                "Failed to generate AI daily plan:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Failed to generate daily plan"
            );

        } finally {
            setGeneratingPlan(false);
        }
    };

    /* Calculate Statistics */

    const total = tasks.length;

    const completed =
        tasks.filter(
            (task) =>
                task.status === "completed"
        ).length;

    const pending =
        tasks.filter(
            (task) =>
                task.status !== "completed"
        ).length;

    const highPriority =
        tasks.filter(
            (task) =>
                task.priority === "high"
        ).length;

    const mediumPriority =
        tasks.filter(
            (task) =>
                task.priority === "medium"
        ).length;

    const lowPriority =
        tasks.filter(
            (task) =>
                task.priority === "low"
        ).length;

    /* Percentages */
    const completedPercentage =
        total > 0
            ? (completed / total) * 100
            : 0;

    const pendingPercentage =
        total > 0
            ? (pending / total) * 100
            : 0;

    /* Recent Tasks */
    const recentTasks =
        [...tasks]
            .sort(
                (a, b) =>
                    new Date(b.createdAt || 0) -
                    new Date(a.createdAt || 0)
            )
            .slice(0, 5);

    /* AI Prioritized Tasks */
    const prioritizedTasks = dailyPlan?.prioritizedTasks || [];

    const getTaskById = (taskId) => {
        return tasks.find(
            (task) =>
                (task._id || task.id)?.toString() ===
                taskId?.toString()
        );
    };

    /* Stat Cards */
    const statCards = [
        {
            title: "Total Tasks",
            value: total,
            icon: ListTodo,
            iconClass: `
                bg-indigo-100
                text-indigo-600
                dark:bg-indigo-950
                dark:text-indigo-400
            `
        },
        {
            title: "Completed",
            value: completed,
            icon: CheckCircle2,
            iconClass: `
                bg-green-100
                text-green-600
                dark:bg-green-950
                dark:text-green-400
            `
        },
        {
            title: "Pending",
            value: pending,
            icon: Clock3,
            iconClass: `
                bg-yellow-100
                text-yellow-600
                dark:bg-yellow-950
                dark:text-yellow-400
            `
        },
        {
            title: "High Priority",
            value: highPriority,
            icon: AlertTriangle,
            iconClass: `
                bg-red-100
                text-red-600
                dark:bg-red-950
                dark:text-red-400
            `
        }
    ];

    /* Loading */
    if (loading) {
        return (
            <div className="p-4 sm:p-6 lg:p-8">

                <div className="flex items-center justify-center py-20">

                    <div className="text-center">

                        <LoaderCircle
                            size={32}
                            className="
                                mx-auto
                                animate-spin
                                text-indigo-600
                                dark:text-indigo-400
                            "
                        />

                        <p
                            className="
                                mt-3
                                text-sm
                                text-slate-500
                                dark:text-slate-400
                            "
                        >
                            Loading dashboard...
                        </p>

                    </div>

                </div>

            </div>
        );
    }

    return (
        <div
            className="
                p-4
                sm:p-6
                lg:p-8
                max-w-7xl
                mx-auto
            "
        >

            {/* Header */}
            <div
                className="
                    flex
                    flex-col
                    sm:flex-row
                    sm:items-center
                    sm:justify-between
                    gap-4
                    mb-8
                "
            >

                <div>

                    <h1
                        className="
                            text-2xl
                            sm:text-3xl
                            font-bold
                            text-slate-900
                            dark:text-white
                        "
                    >
                        Dashboard
                    </h1>

                    <p
                        className="
                            text-slate-500
                            dark:text-slate-400
                            mt-1
                        "
                    >
                        Here's an overview of your tasks.
                    </p>
                </div>

                <Link
                    to="/tasks"
                    className="
                        inline-flex
                        items-center
                        justify-center
                        gap-2
                        bg-indigo-600
                        hover:bg-indigo-700
                        text-white
                        px-4
                        py-2.5
                        rounded-lg
                        font-medium
                        transition-colors
                    "
                >
                    <Plus size={18} />
                    Add Task
                </Link>
            </div>

            {/* Stats */}
            <div
                className="
                    grid
                    grid-cols-2
                    lg:grid-cols-4
                    gap-4
                    mb-8
                "
            >
                {statCards.map((stat) => (

                    <StatCard
                        key={stat.title}
                        title={stat.title}
                        value={stat.value}
                        icon={stat.icon}
                        iconClass={stat.iconClass}
                    />
                ))}
            </div>

            {/* AI Daily Plan */}
            <div
                className="
                    bg-white
                    dark:bg-slate-800
                    border
                    border-slate-200
                    dark:border-slate-700
                    rounded-xl
                    p-5
                    mb-8
                "
            >
                {/* Header */}
                <div
                    className="
                        flex
                        flex-col
                        sm:flex-row
                        sm:items-center
                        sm:justify-between
                        gap-4
                    "
                >
                    <div>
                        <div
                            className="
                                flex
                                items-center
                                gap-2
                            "
                        >
                            <div
                                className="
                                    w-9
                                    h-9
                                    rounded-lg
                                    bg-indigo-100
                                    dark:bg-indigo-950
                                    flex
                                    items-center
                                    justify-center
                                "
                            >
                                <Sparkles
                                    size={19}
                                    className="
                                        text-indigo-600
                                        dark:text-indigo-400
                                    "
                                />
                            </div>

                            <h2
                                className="
                                    font-semibold
                                    text-slate-900
                                    dark:text-white
                                "
                            >
                                AI Daily Plan
                            </h2>
                        </div>

                        <p
                            className="
                                text-sm
                                text-slate-500
                                dark:text-slate-400
                                mt-2
                            "
                        >
                            Let AI prioritize your pending tasks
                            and suggest what to focus on today.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={
                            handleGenerateDailyPlan
                        }
                        disabled={
                            generatingPlan ||
                            pending === 0
                        }
                        className="
                            inline-flex
                            items-center
                            justify-center
                            gap-2
                            bg-indigo-600
                            hover:bg-indigo-700
                            disabled:bg-indigo-400
                            disabled:cursor-not-allowed
                            text-white
                            px-4
                            py-2.5
                            rounded-lg
                            font-medium
                            transition-colors
                            whitespace-nowrap
                        "
                    >
                        {generatingPlan ? (
                            <>
                                <LoaderCircle
                                    size={17}
                                    className="
                                        animate-spin
                                    "
                                />
                                Generating...
                            </>
                        ) : (
                            <>
                                <Sparkles
                                    size={17}
                                />
                                Generate Today's Plan
                            </>
                        )}
                    </button>
                </div>

                {/* No pending tasks */}

                {pending === 0 && (
                    <div
                        className="
                            mt-5
                            p-4
                            rounded-lg
                            bg-green-50
                            dark:bg-green-950/30
                            border
                            border-green-200
                            dark:border-green-900/50
                        "
                    >
                        <div
                            className="
                                flex
                                items-center
                                gap-2
                                text-green-700
                                dark:text-green-400
                                text-sm
                                font-medium
                            "
                        >
                            <CheckCircle2
                                size={18}
                            />
                            All tasks are completed.
                            Nothing to plan for today.
                        </div>
                    </div>
                )}

                {/* AI Result */}
                {dailyPlan && (
                    <div className="mt-6 space-y-5">
                        {/* Summary */}
                        {dailyPlan.summary && (
                            <div
                                className="
                                    p-4
                                    rounded-lg
                                    bg-indigo-50
                                    dark:bg-indigo-950/30
                                    border
                                    border-indigo-100
                                    dark:border-indigo-900/50
                                "
                            >
                                <p
                                    className="
                                        text-sm
                                        leading-relaxed
                                        text-indigo-900
                                        dark:text-indigo-200
                                    "
                                >
                                    {dailyPlan.summary}
                                </p>
                            </div>
                        )}

                        {/* Prioritized Tasks */}
                        {prioritizedTasks.length > 0 && (
                            <div>
                                <h3
                                    className="
                                        text-sm
                                        font-semibold
                                        text-slate-900
                                        dark:text-white
                                        mb-3
                                    "
                                >
                                    Today's Priorities
                                </h3>

                                <div
                                    className="
                                        space-y-3
                                    "
                                >
                                    {prioritizedTasks.map(
                                        (item, index) => {

                                            const task =
                                                getTaskById(
                                                    item.taskId
                                                );

                                            if (!task) {
                                                return null;
                                            }

                                            return (

                                                <Link
                                                    key={
                                                        item.taskId ||
                                                        index
                                                    }
                                                    to={`/tasks/${task._id || task.id}`}
                                                    className="
                                                        block
                                                        p-4
                                                        rounded-lg
                                                        bg-slate-50
                                                        dark:bg-slate-700/50
                                                        border
                                                        border-slate-200
                                                        dark:border-slate-700
                                                        hover:border-indigo-300
                                                        dark:hover:border-indigo-700
                                                        hover:bg-indigo-50/50
                                                        dark:hover:bg-indigo-950/20
                                                        transition-colors
                                                    "
                                                >
                                                    <div
                                                        className="
                                                            flex
                                                            items-start
                                                            gap-3
                                                        "
                                                    >
                                                        <div
                                                            className="
                                                                flex
                                                                items-center
                                                                justify-center
                                                                w-7
                                                                h-7
                                                                rounded-full
                                                                bg-indigo-100
                                                                dark:bg-indigo-950
                                                                text-indigo-600
                                                                dark:text-indigo-400
                                                                text-sm
                                                                font-semibold
                                                                flex-shrink-0
                                                            "
                                                        >
                                                            {index + 1}
                                                        </div>

                                                        <div
                                                            className="
                                                                min-w-0
                                                                flex-1
                                                            "
                                                        >

                                                            <div
                                                                className="
                                                                    flex
                                                                    flex-wrap
                                                                    items-center
                                                                    gap-2
                                                                "
                                                            >

                                                                <p
                                                                    className="
                                                                        font-medium
                                                                        text-slate-900
                                                                        dark:text-white
                                                                    "
                                                                >
                                                                    {task.title}
                                                                </p>

                                                                <span
                                                                    className={`
                                                                        text-xs
                                                                        font-medium
                                                                        px-2
                                                                        py-1
                                                                        rounded-full

                                                                        ${task.priority === "high"
                                                                            ? `
                                                                                bg-red-100
                                                                                text-red-700
                                                                                dark:bg-red-950
                                                                                dark:text-red-400
                                                                            `
                                                                            : task.priority === "medium"
                                                                                ? `
                                                                                    bg-yellow-100
                                                                                    text-yellow-700
                                                                                    dark:bg-yellow-950
                                                                                    dark:text-yellow-400
                                                                                `
                                                                                : `
                                                                                    bg-green-100
                                                                                    text-green-700
                                                                                    dark:bg-green-950
                                                                                    dark:text-green-400
                                                                                `
                                                                        }
                                                                    `}
                                                                >
                                                                    {task.priority}
                                                                </span>

                                                            </div>

                                                            {item.reason && (

                                                                <p
                                                                    className="
                                                                        text-sm
                                                                        text-slate-500
                                                                        dark:text-slate-400
                                                                        mt-1
                                                                        leading-relaxed
                                                                    "
                                                                >
                                                                    {item.reason}
                                                                </p>

                                                            )}

                                                            {task.dueDate && (

                                                                <div
                                                                    className="
                                                                        flex
                                                                        items-center
                                                                        gap-1.5
                                                                        text-xs
                                                                        text-slate-400
                                                                        dark:text-slate-500
                                                                        mt-2
                                                                    "
                                                                >

                                                                    <Calendar
                                                                        size={13}
                                                                    />

                                                                    Due{" "}

                                                                    {new Date(
                                                                        task.dueDate
                                                                    ).toLocaleDateString()}
                                                                </div>
                                                            )}
                                                        </div>

                                                        <ArrowRight
                                                            size={17}
                                                            className="
                                                                text-slate-400
                                                                flex-shrink-0
                                                                mt-1
                                                            "
                                                        />
                                                    </div>
                                                </Link>
                                            );
                                        }
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Suggestions */}
                        {dailyPlan.suggestions?.length > 0 && (
                            <div>
                                <h3
                                    className="
                                        text-sm
                                        font-semibold
                                        text-slate-900
                                        dark:text-white
                                        mb-3
                                    "
                                >
                                    AI Suggestions
                                </h3>

                                <div
                                    className="
                                        space-y-2
                                    "
                                >
                                    {dailyPlan.suggestions.map(
                                        (suggestion, index) => (

                                            <div
                                                key={index}
                                                className="
                                                    flex
                                                    items-start
                                                    gap-2
                                                    text-sm
                                                    text-slate-600
                                                    dark:text-slate-300
                                                "
                                            >

                                                <span
                                                    className="
                                                        text-indigo-500
                                                        mt-0.5
                                                    "
                                                >
                                                    •
                                                </span>

                                                <span>
                                                    {suggestion}
                                                </span>

                                            </div>

                                        )
                                    )}

                                </div>

                            </div>

                        )}

                    </div>

                )}

            </div>

            {/* Analytics */}
            <div
                className="
                    grid
                    grid-cols-1
                    lg:grid-cols-2
                    gap-6
                    mb-8
                "
            >

                {/* Task Status */}
                <div
                    className="
                        bg-white
                        dark:bg-slate-800
                        border
                        border-slate-200
                        dark:border-slate-700
                        rounded-xl
                        p-5
                    "
                >
                    <h2
                        className="
                            font-semibold
                            text-slate-900
                            dark:text-white
                            mb-5
                        "
                    >
                        Task Status
                    </h2>

                    <div className="space-y-5">

                        {/* Completed */}
                        <div>

                            <div
                                className="
                                    flex
                                    justify-between
                                    text-sm
                                    mb-2
                                "
                            >

                                <span
                                    className="
                                        text-slate-600
                                        dark:text-slate-300
                                    "
                                >
                                    Completed
                                </span>

                                <span
                                    className="
                                        font-medium
                                        text-slate-900
                                        dark:text-white
                                    "
                                >
                                    {completed}
                                </span>

                            </div>

                            <div
                                className="
                                    h-2
                                    bg-slate-100
                                    dark:bg-slate-700
                                    rounded-full
                                    overflow-hidden
                                "
                            >

                                <div
                                    className="
                                        h-full
                                        bg-green-500
                                        rounded-full
                                        transition-all
                                    "
                                    style={{
                                        width:
                                            `${completedPercentage}%`
                                    }}
                                />
                            </div>
                        </div>

                        {/* Pending */}
                        <div>
                            <div
                                className="
                                    flex
                                    justify-between
                                    text-sm
                                    mb-2
                                "
                            >
                                <span
                                    className="
                                        text-slate-600
                                        dark:text-slate-300
                                    "
                                >
                                    Pending
                                </span>

                                <span
                                    className="
                                        font-medium
                                        text-slate-900
                                        dark:text-white
                                    "
                                >
                                    {pending}
                                </span>
                            </div>

                            <div
                                className="
                                    h-2
                                    bg-slate-100
                                    dark:bg-slate-700
                                    rounded-full
                                    overflow-hidden
                                "
                            >

                                <div
                                    className="
                                        h-full
                                        bg-yellow-500
                                        rounded-full
                                        transition-all
                                    "
                                    style={{
                                        width:
                                            `${pendingPercentage}%`
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Priority */}
                <div
                    className="
                        bg-white
                        dark:bg-slate-800
                        border
                        border-slate-200
                        dark:border-slate-700
                        rounded-xl
                        p-5
                    "
                >
                    <h2
                        className="
                            font-semibold
                            text-slate-900
                            dark:text-white
                            mb-5
                        "
                    >
                        Priority Distribution
                    </h2>

                    <div className="space-y-4">

                        {/* High */}
                        <div
                            className="
                                flex
                                items-center
                                justify-between
                            "
                        >
                            <span
                                className="
                                    text-sm
                                    text-slate-600
                                    dark:text-slate-300
                                "
                            >
                                High Priority
                            </span>

                            <span
                                className="
                                    font-semibold
                                    text-red-600
                                    dark:text-red-400
                                "
                            >
                                {highPriority}
                            </span>

                        </div>

                        {/* Medium */}
                        <div
                            className="
                                flex
                                items-center
                                justify-between
                            "
                        >
                            <span
                                className="
                                    text-sm
                                    text-slate-600
                                    dark:text-slate-300
                                "
                            >
                                Medium Priority
                            </span>

                            <span
                                className="
                                    font-semibold
                                    text-yellow-600
                                    dark:text-yellow-400
                                "
                            >
                                {mediumPriority}
                            </span>

                        </div>

                        {/* Low */}
                        <div
                            className="
                                flex
                                items-center
                                justify-between
                            "
                        >
                            <span
                                className="
                                    text-sm
                                    text-slate-600
                                    dark:text-slate-300
                                "
                            >
                                Low Priority
                            </span>

                            <span
                                className="
                                    font-semibold
                                    text-green-600
                                    dark:text-green-400
                                "
                            >
                                {lowPriority}
                            </span>

                        </div>

                    </div>

                </div>

            </div>


            {/* Recent Tasks*/}
            <div
                className="
                    bg-white
                    dark:bg-slate-800
                    border
                    border-slate-200
                    dark:border-slate-700
                    rounded-xl
                    overflow-hidden
                "
            >

                {/* Header */}
                <div
                    className="
                        p-5
                        border-b
                        border-slate-200
                        dark:border-slate-700
                        flex
                        items-center
                        justify-between
                        gap-3
                    "
                >
                    <h2
                        className="
                            font-semibold
                            text-slate-900
                            dark:text-white
                        "
                    >
                        Recent Tasks
                    </h2>

                    <Link
                        to="/tasks"
                        className="
                            text-sm
                            text-indigo-600
                            dark:text-indigo-400
                            hover:text-indigo-700
                            dark:hover:text-indigo-300
                            flex
                            items-center
                            gap-1
                            whitespace-nowrap
                        "
                    >
                        View all

                        <ArrowRight size={15} />
                    </Link>
                </div>

                {/* Tasks */}
                {recentTasks.length === 0 ? (

                    <div
                        className="
                            p-8
                            text-center
                            text-sm
                            text-slate-500
                            dark:text-slate-400
                        "
                    >
                        No tasks yet.
                    </div>

                ) : (

                    <div
                        className="
                            divide-y
                            divide-slate-100
                            dark:divide-slate-700
                        "
                    >

                        {recentTasks.map(
                            (task) => (

                                <Link
                                    key={
                                        task._id ||
                                        task.id
                                    }
                                    to={`/tasks/${task._id || task.id}`}
                                    className="
                                        block
                                        p-4
                                        sm:p-5
                                        hover:bg-slate-50
                                        dark:hover:bg-slate-700/40
                                        transition-colors
                                    "
                                >

                                    <div
                                        className="
                                            flex
                                            items-center
                                            justify-between
                                            gap-4
                                        "
                                    >

                                        <div className="min-w-0">

                                            <p
                                                className="
                                                    font-medium
                                                    text-slate-900
                                                    dark:text-white
                                                    truncate
                                                "
                                            >
                                                {task.title}
                                            </p>


                                            <span
                                                className={`
                                                    inline-block
                                                    mt-1
                                                    text-xs
                                                    font-medium
                                                    px-2
                                                    py-1
                                                    rounded-full

                                                    ${task.priority === "high"
                                                        ? `
                                                            bg-red-100
                                                            text-red-700
                                                            dark:bg-red-950
                                                            dark:text-red-400
                                                        `
                                                        : task.priority === "medium"
                                                            ? `
                                                                bg-yellow-100
                                                                text-yellow-700
                                                                dark:bg-yellow-950
                                                                dark:text-yellow-400
                                                            `
                                                            : `
                                                                bg-green-100
                                                                text-green-700
                                                                dark:bg-green-950
                                                                dark:text-green-400
                                                            `
                                                    }
                                                `}
                                            >
                                                {task.priority}
                                            </span>

                                        </div>

                                        <span
                                            className={`
                                                text-xs
                                                font-medium
                                                whitespace-nowrap

                                                ${task.status === "completed"
                                                    ? `
                                                        text-green-600
                                                        dark:text-green-400
                                                    `
                                                    : `
                                                        text-yellow-600
                                                        dark:text-yellow-400
                                                    `
                                                }
                                            `}
                                        >
                                            {task.status}

                                        </span>

                                    </div>

                                </Link>

                            )
                        )}

                    </div>

                )}

            </div>

        </div>

    );

};

export default Dashboard;