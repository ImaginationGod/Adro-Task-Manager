import { useEffect, useState } from "react";
import {
    Plus,
    Search,
    Filter,
    CheckCircle2,
    Circle,
    MoreVertical,
    Eye,
    Edit3,
    Trash2,
    LoaderCircle
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import TaskForm from "../components/TaskForm";

import {
    getTasks,
    createTask,
    updateTask,
    updateTaskStatus,
    deleteTask
} from "../services/taskService";

const Tasks = () => {
    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [priorityFilter, setPriorityFilter] = useState("all");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [showTaskForm, setShowTaskForm] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [openMenu, setOpenMenu] = useState(null);

    /* Fetch Tasks */
    const fetchTasks = async () => {
        try {
            setLoading(true);

            const response = await getTasks({
                limit: 50
            });

            setTasks(response.tasks || []);
        } catch (error) {
            console.error(
                "Failed to fetch tasks:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to load tasks"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    /* Search + Filters */
    const filteredTasks = tasks.filter((task) => {
        const searchText = search.trim().toLowerCase();

        const matchesSearch =
            !searchText ||
            task.title?.toLowerCase().includes(searchText) ||
            task.description?.toLowerCase().includes(searchText);

        const matchesStatus =
            statusFilter === "all" ||
            task.status === statusFilter;

        const matchesPriority =
            priorityFilter === "all" ||
            task.priority === priorityFilter;

        return (
            matchesSearch &&
            matchesStatus &&
            matchesPriority
        );
    });

    /* Add Task */
    const handleAddTask = () => {
        setEditingTask(null);
        setShowTaskForm(true);
        setOpenMenu(null);
    };

    /* Edit Task */
    const handleEditTask = (task) => {
        setEditingTask(task);
        setShowTaskForm(true);
        setOpenMenu(null);
    };

    /* Create / Update Task */
    const handleSubmitTask = async (formData) => {
        try {
            setSaving(true);

            const taskData = {
                ...formData,
                category: formData.category.trim() || "Other",
                dueDate: formData.dueDate
                    ? new Date(formData.dueDate).toISOString()
                    : null
            };

            // console.log(
            //     "TASK DATA BEING SENT:",
            //     taskData
            // );

            let response;

            if (editingTask) {
                response = await updateTask(
                    editingTask._id,
                    taskData
                );

                setTasks((currentTasks) =>
                    currentTasks.map((task) =>
                        task._id === editingTask._id
                            ? response.task
                            : task
                    )
                );

                toast.success(
                    response.message ||
                    "Task updated successfully"
                );
            } else {
                response = await createTask(taskData);

                setTasks((currentTasks) => [
                    response.task,
                    ...currentTasks
                ]);

                toast.success(
                    response.message ||
                    "Task created successfully"
                );
            }

            setShowTaskForm(false);
            setEditingTask(null);

        } catch (error) {
            console.error(
                "Task save error:",
                error
            );

            console.error(
                "Backend response:",
                error.response?.data
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to save task"
            );
        } finally {
            setSaving(false);
        }
    };

    /* Toggle Status */
    const handleToggleStatus = async (task) => {
        const newStatus =
            task.status === "completed"
                ? "pending"
                : "completed";

        try {
            const response =
                await updateTaskStatus(
                    task._id,
                    newStatus
                );

            setTasks((currentTasks) =>
                currentTasks.map(
                    (currentTask) =>
                        currentTask._id === task._id
                            ? response.task
                            : currentTask
                )
            );

            toast.success(
                response.message ||
                "Task status updated"
            );
        } catch (error) {
            console.error(
                "Status update error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to update task status"
            );
        }
    };

    /* Delete Task */
    const handleDeleteTask = async (task) => {
        const confirmed = window.confirm(
            `Delete "${task.title}"?`
        );

        if (!confirmed) {
            return;
        }

        try {
            await deleteTask(task._id);

            setTasks((currentTasks) =>
                currentTasks.filter(
                    (currentTask) =>
                        currentTask._id !== task._id
                )
            );

            toast.success(
                "Task deleted successfully"
            );
        } catch (error) {
            console.error(
                "Delete task error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to delete task"
            );
        } finally {
            setOpenMenu(null);
        }
    };

    /* Priority Styling */
    const getPriorityClass = (priority) => {
        switch (priority) {
            case "high":
                return "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400";

            case "medium":
                return "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/15 dark:text-yellow-400";

            case "low":
                return "bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400";

            default:
                return "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300";
        }
    };

    /* Loading */
    if (loading) {
        return (
            <div className="p-4 sm:p-6 lg:p-8">
                <div className="flex items-center justify-center py-20">
                    <div className="text-center">
                        <LoaderCircle
                            size={32}
                            className="mx-auto animate-spin text-indigo-600"
                        />

                        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                            Loading tasks...
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            className="p-4 sm:p-6 lg:p-8"
            onClick={() => setOpenMenu(null)}
        >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                        My Tasks
                    </h1>

                    <p className="text-slate-500 dark:text-slate-400 mt-1">
                        Create, organize and track your tasks.
                    </p>
                </div>

                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        handleAddTask();
                    }}
                    className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg font-medium transition"
                >
                    <Plus size={18} />
                    Add Task
                </button>
            </div>

            {/* Search & Filters */}
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4 mb-6">
                <div className="flex flex-col lg:flex-row gap-3">

                    {/* Search */}
                    <div className="relative flex-1">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                            placeholder="Search tasks..."
                            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    {/* Status */}
                    <select
                        value={statusFilter}
                        onChange={(e) =>
                            setStatusFilter(e.target.value)
                        }
                        className="px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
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
                        value={priorityFilter}
                        onChange={(e) =>
                            setPriorityFilter(e.target.value)
                        }
                        className="px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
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
                </div>
            </div>

            {/* Task Count */}
            <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    Showing{" "}
                    <span className="font-medium text-slate-700 dark:text-slate-200">
                        {filteredTasks.length}
                    </span>{" "}
                    {filteredTasks.length === 1
                        ? "task"
                        : "tasks"}
                </p>
            </div>

            {/* Task List */}
            {filteredTasks.length === 0 ? (
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-10 text-center">

                    <Filter
                        size={40}
                        className="mx-auto text-slate-300 dark:text-slate-600 mb-3"
                    />

                    <h3 className="font-semibold text-slate-900 dark:text-white">
                        No tasks found
                    </h3>

                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        {tasks.length === 0
                            ? "Create your first task to get started."
                            : "Try changing your search or filters."}
                    </p>

                    {tasks.length === 0 && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                handleAddTask();
                            }}
                            className="mt-4 inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium"
                        >
                            <Plus size={17} />
                            Create Task
                        </button>
                    )}
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredTasks.map((task) => (
                        <div
                            key={task._id}
                            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4 sm:p-5 hover:shadow-sm dark:hover:shadow-slate-950/30 transition"
                            onClick={(e) =>
                                e.stopPropagation()
                            }
                        >
                            <div className="flex items-start gap-4">

                                {/* Status */}
                                <button
                                    onClick={() =>
                                        handleToggleStatus(task)
                                    }
                                    className="mt-1 flex-shrink-0"
                                    title={
                                        task.status ===
                                            "completed"
                                            ? "Mark as pending"
                                            : "Mark as completed"
                                    }
                                >
                                    {task.status ===
                                        "completed" ? (
                                        <CheckCircle2
                                            size={22}
                                            className="text-green-500"
                                        />
                                    ) : (
                                        <Circle
                                            size={22}
                                            className="text-slate-300 dark:text-slate-500 hover:text-indigo-500"
                                        />
                                    )}
                                </button>

                                {/* Content */}
                                <div className="flex-1 min-w-0">
                                    <button
                                        onClick={() =>
                                            navigate(
                                                `/tasks/${task._id}`
                                            )
                                        }
                                        className="text-left"
                                    >
                                        <h3
                                            className={`font-semibold ${task.status ===
                                                "completed"
                                                ? "line-through text-slate-400"
                                                : "text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400"
                                                }`}
                                        >
                                            {task.title}
                                        </h3>
                                    </button>

                                    {task.description && (
                                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                                            {task.description}
                                        </p>
                                    )}

                                    <div className="flex flex-wrap items-center gap-2 mt-3">

                                        {/* Priority */}
                                        <span
                                            className={`text-xs font-medium px-2.5 py-1 rounded-full ${getPriorityClass(
                                                task.priority
                                            )}`}
                                        >
                                            {task.priority}
                                        </span>

                                        {/* Category */}
                                        {task.category && (
                                            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                                                {task.category}
                                            </span>
                                        )}

                                        {/* Due Date */}
                                        {task.dueDate && (
                                            <span className="text-xs text-slate-500 dark:text-slate-400">
                                                Due{" "}
                                                {new Date(
                                                    task.dueDate
                                                ).toLocaleDateString()}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Menu */}
                                <div className="relative flex-shrink-0">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();

                                            setOpenMenu(
                                                openMenu ===
                                                    task._id
                                                    ? null
                                                    : task._id
                                            );
                                        }}
                                        className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
                                        title="More options"
                                    >
                                        <MoreVertical size={20} />
                                    </button>

                                    {openMenu === task._id && (
                                        <div
                                            className="absolute right-0 top-9 w-36 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg dark:shadow-slate-950/40 py-1 z-20"
                                            onClick={(e) =>
                                                e.stopPropagation()
                                            }
                                        >
                                            <button
                                                onClick={() => {
                                                    navigate(
                                                        `/tasks/${task._id}`
                                                    );
                                                    setOpenMenu(null);
                                                }}
                                                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
                                            >
                                                <Eye size={15} />
                                                View
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleEditTask(task)
                                                }
                                                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
                                            >
                                                <Edit3 size={15} />
                                                Edit
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDeleteTask(task)
                                                }
                                                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
                                            >
                                                <Trash2 size={15} />
                                                Delete
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Task Form */}
            {showTaskForm && (
                <TaskForm
                    task={editingTask}
                    onSubmit={handleSubmitTask}
                    onClose={() => {
                        if (!saving) {
                            setShowTaskForm(false);
                            setEditingTask(null);
                        }
                    }}
                />
            )}
        </div>
    );
};

export default Tasks;