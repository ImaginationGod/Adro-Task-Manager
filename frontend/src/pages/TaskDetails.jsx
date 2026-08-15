import { useEffect, useState } from "react";

import {
    ArrowLeft,
    Calendar,
    CheckCircle2,
    Circle,
    Trash2,
    Edit3
} from "lucide-react";

import {
    Link,
    useParams,
    useNavigate
} from "react-router-dom";

import toast from "react-hot-toast";

import {
    getTaskById,
    updateTask,
    updateTaskStatus,
    deleteTask
} from "../services/taskService";


const TaskDetails = () => {

    const { id } = useParams();

    const navigate = useNavigate();


    const [task, setTask] =
        useState(null);

    const [subtasks, setSubtasks] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [updatingSubtask, setUpdatingSubtask] =
        useState(false);


    useEffect(() => {

        const fetchTask = async () => {

            try {

                setLoading(true);


                const response =
                    await getTaskById(id);


                const taskData =
                    response?.task;


                if (!taskData) {

                    toast.error(
                        "Task not found"
                    );

                    navigate(
                        "/tasks"
                    );

                    return;
                }


                setTask(taskData);


                setSubtasks(
                    taskData.subtasks || []
                );


            } catch (error) {

                console.error(
                    "Failed to fetch task:",
                    error
                );


                toast.error(
                    error.response?.data?.message ||
                    "Failed to load task"
                );


                navigate(
                    "/tasks"
                );


            } finally {

                setLoading(false);

            }
        };


        if (id) {

            fetchTask();

        }

    }, [id, navigate]);

    const toggleSubtask = async (subtaskIndex) => {

        const previousSubtasks = subtasks;

        const updatedSubtasks = subtasks.map(
            (subtask, index) =>
                index === subtaskIndex
                    ? {
                        ...subtask,
                        completed: !subtask.completed
                    }
                    : subtask
        );

        // Update UI immediately
        setSubtasks(updatedSubtasks);

        try {

            setUpdatingSubtask(true);

            // Save subtasks
            const response = await updateTask(id, {
                subtasks: updatedSubtasks.map((subtask) => ({
                    title: subtask.title,
                    priority: subtask.priority,
                    completed: subtask.completed
                }))
            });

            const updatedTask = response?.task;

            if (!updatedTask) {
                throw new Error("Task update failed");
            }

            setTask(updatedTask);
            setSubtasks(updatedTask.subtasks || []);

            const savedSubtasks = updatedTask.subtasks || [];

            if (savedSubtasks.length > 0) {

                const allCompleted =
                    savedSubtasks.every(
                        (subtask) => subtask.completed
                    );

                const newStatus = allCompleted
                    ? "completed"
                    : "pending";

                if (updatedTask.status !== newStatus) {

                    const statusResponse =
                        await updateTaskStatus(
                            id,
                            newStatus
                        );

                    const statusUpdatedTask =
                        statusResponse?.task;

                    if (statusUpdatedTask) {

                        setTask(
                            statusUpdatedTask
                        );

                        setSubtasks(
                            statusUpdatedTask.subtasks || []
                        );
                    }
                }
            }

        } catch (error) {

            console.error(
                "Failed to update subtask:",
                error
            );

            // Restore previous state
            setSubtasks(previousSubtasks);

            toast.error(
                error.response?.data?.message ||
                "Failed to update subtask"
            );

        } finally {
            setUpdatingSubtask(false);
        }
    };


    const handleDelete = async () => {
        try {
            await deleteTask(id);

            toast.success(
                "Task deleted successfully"
            );

            navigate(
                "/tasks"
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
        }
    };

    const completedCount =
        subtasks.filter(
            (subtask) =>
                subtask.completed
        ).length;

    const subtaskProgress =
        subtasks.length > 0
            ? Math.round(
                (
                    completedCount /
                    subtasks.length
                ) * 100
            )
            : 0;

    if (loading) {
        return (
            <div
                className="
                    p-4
                    sm:p-6
                    lg:p-8
                    flex
                    items-center
                    justify-center
                    min-h-[60vh]
                "
            >

                <div
                    className="
                        flex
                        items-center
                        gap-3
                        text-slate-500
                        dark:text-slate-400
                    "
                >

                    <div
                        className="
                            w-5
                            h-5
                            border-2
                            border-indigo-500
                            border-t-transparent
                            rounded-full
                            animate-spin
                        "
                    />

                    Loading task...

                </div>

            </div>
        );
    }

    if (!task) {
        return null;
    }

    return (

        <div
            className="
                p-4
                sm:p-6
                lg:p-8
            "
        >

            {/* Back */}

            <Link
                to="/tasks"
                className="
                    inline-flex
                    items-center
                    gap-2
                    text-sm
                    text-slate-500
                    dark:text-slate-400
                    hover:text-slate-900
                    dark:hover:text-white
                    mb-6
                "
            >

                <ArrowLeft
                    size={17}
                />

                Back to tasks

            </Link>

            {/* Task */}

            <div
                className="
                    bg-white
                    dark:bg-slate-900
                    border
                    border-slate-200
                    dark:border-slate-700
                    rounded-xl
                    p-5
                    sm:p-7
                    shadow-sm
                "
            >

                <div
                    className="
                        flex
                        flex-col
                        lg:flex-row
                        lg:items-start
                        lg:justify-between
                        gap-5
                    "
                >

                    <div>

                        {/* Tags */}

                        <div
                            className="
                                flex
                                flex-wrap
                                gap-2
                                mb-3
                            "
                        >

                            <span
                                className={`
                                    text-xs
                                    font-medium
                                    px-2.5
                                    py-1
                                    rounded-full

                                    ${task.priority ===
                                        "high"
                                        ? `
                                                bg-red-100
                                                text-red-700
                                                dark:bg-red-900/30
                                                dark:text-red-400
                                            `
                                        : task.priority ===
                                            "medium"
                                            ? `
                                                    bg-yellow-100
                                                    text-yellow-700
                                                    dark:bg-yellow-900/30
                                                    dark:text-yellow-400
                                                `
                                            : `
                                                    bg-green-100
                                                    text-green-700
                                                    dark:bg-green-900/30
                                                    dark:text-green-400
                                                `
                                    }
                                `}
                            >

                                {task.priority}
                                {" "}
                                priority

                            </span>


                            {task.category && (

                                <span
                                    className="
                                        text-xs
                                        font-medium
                                        px-2.5
                                        py-1
                                        rounded-full
                                        bg-slate-100
                                        text-slate-600
                                        dark:bg-slate-800
                                        dark:text-slate-300
                                    "
                                >

                                    {task.category}

                                </span>

                            )}

                        </div>

                        {/* Title */}
                        <h1
                            className="
                                text-2xl
                                sm:text-3xl
                                font-bold
                                text-slate-900
                                dark:text-white
                            "
                        >

                            {task.title}

                        </h1>

                        {/* Description */}
                        {task.description && (

                            <p
                                className="
                                    text-slate-600
                                    dark:text-slate-300
                                    mt-3
                                    max-w-3xl
                                    leading-relaxed
                                "
                            >

                                {task.description}

                            </p>

                        )}

                        {/* Due Date */}
                        {task.dueDate && (

                            <div
                                className="
                                    flex
                                    items-center
                                    gap-2
                                    text-sm
                                    text-slate-500
                                    dark:text-slate-400
                                    mt-5
                                "
                            >

                                <Calendar
                                    size={17}
                                />

                                Due{" "}

                                {new Date(
                                    task.dueDate
                                ).toLocaleDateString()}

                            </div>

                        )}

                    </div>

                    {/* Actions */}
                    <div
                        className="
                            flex
                            gap-2
                        "
                    >

                        <button
                            type="button"
                            onClick={() =>
                                toast(
                                    "Edit functionality will be connected"
                                )
                            }
                            className="
                                inline-flex
                                items-center
                                gap-2
                                px-3
                                py-2
                                border
                                border-slate-300
                                dark:border-slate-700
                                rounded-lg
                                text-sm
                                font-medium
                                text-slate-700
                                dark:text-slate-300
                                hover:bg-slate-50
                                dark:hover:bg-slate-800
                            "
                        >

                            <Edit3
                                size={16}
                            />
                            Edit
                        </button>

                        <button
                            type="button"
                            onClick={
                                handleDelete
                            }
                            className="
                                inline-flex
                                items-center
                                gap-2
                                px-3
                                py-2
                                border
                                border-red-200
                                dark:border-red-900/50
                                text-red-600
                                dark:text-red-400
                                rounded-lg
                                text-sm
                                font-medium
                                hover:bg-red-50
                                dark:hover:bg-red-900/20
                            "
                        >
                            <Trash2
                                size={16}
                            />
                            Delete
                        </button>
                    </div>
                </div>

                {/* Subtasks */}
                <div
                    className="
                        mt-8
                        pt-7
                        border-t
                        border-slate-200
                        dark:border-slate-700
                    "
                >

                    <div
                        className="
                            flex
                            flex-col
                            sm:flex-row
                            sm:items-center
                            sm:justify-between
                            gap-3
                            mb-5
                        "
                    >

                        <div>

                            <h2
                                className="
                                    text-lg
                                    font-semibold
                                    text-slate-900
                                    dark:text-white
                                "
                            >

                                Subtasks

                            </h2>


                            <p
                                className="
                                    text-sm
                                    text-slate-500
                                    dark:text-slate-400
                                    mt-1
                                "
                            >

                                {completedCount}{" "}
                                of{" "}
                                {subtasks.length}{" "}
                                completed

                            </p>

                        </div>

                        {subtasks.length > 0 && (

                            <span
                                className="
                                    text-sm
                                    font-semibold
                                    text-indigo-600
                                    dark:text-indigo-400
                                "
                            >
                                {subtaskProgress}%
                            </span>
                        )}
                    </div>

                    {/* Progress */}
                    {subtasks.length > 0 && (

                        <div
                            className="
                                h-2
                                bg-slate-100
                                dark:bg-slate-800
                                rounded-full
                                overflow-hidden
                                mb-5
                            "
                        >

                            <div
                                className="
                                    h-full
                                    bg-indigo-600
                                    rounded-full
                                    transition-all
                                    duration-300
                                "
                                style={{
                                    width:
                                        `${subtaskProgress}%`
                                }}
                            />

                        </div>

                    )}

                    {/* No subtasks */}
                    {subtasks.length === 0 ? (

                        <div
                            className="
                                py-8
                                text-center
                                border
                                border-dashed
                                border-slate-300
                                dark:border-slate-700
                                rounded-lg
                            "
                        >

                            <p
                                className="
                                    text-sm
                                    text-slate-500
                                    dark:text-slate-400
                                "
                            >
                                This task has no subtasks.
                            </p>

                        </div>

                    ) : (

                        <div
                            className="
                                space-y-3
                            "
                        >
                            {subtasks.map(
                                (
                                    subtask,
                                    index
                                ) => (

                                    <div
                                        key={
                                            subtask._id ||
                                            `${subtask.title}-${index}`
                                        }
                                        className="
                                            flex
                                            items-center
                                            gap-3
                                            p-3
                                            sm:p-4
                                            bg-slate-50
                                            dark:bg-slate-800/70
                                            border
                                            border-slate-100
                                            dark:border-slate-700
                                            rounded-lg
                                        "
                                    >

                                        {/* Checkbox */}

                                        <button
                                            type="button"
                                            disabled={
                                                updatingSubtask
                                            }
                                            onClick={() =>
                                                toggleSubtask(
                                                    index
                                                )
                                            }
                                            className="
                                                flex-shrink-0
                                                disabled:opacity-50
                                                disabled:cursor-not-allowed
                                            "
                                            aria-label={
                                                subtask.completed
                                                    ? "Mark subtask as incomplete"
                                                    : "Mark subtask as complete"
                                            }
                                        >

                                            {subtask.completed ? (

                                                <CheckCircle2
                                                    size={21}
                                                    className="
                                                        text-green-500
                                                    "
                                                />

                                            ) : (

                                                <Circle
                                                    size={21}
                                                    className="
                                                        text-slate-400
                                                        hover:text-indigo-500
                                                        dark:hover:text-indigo-400
                                                    "
                                                />

                                            )}

                                        </button>


                                        {/* Title */}

                                        <span
                                            className={`
                                                flex-1
                                                text-sm
                                                sm:text-base

                                                ${subtask.completed
                                                    ? `
                                                            line-through
                                                            text-slate-400
                                                        `
                                                    : `
                                                            text-slate-700
                                                            dark:text-slate-200
                                                        `
                                                }
                                            `}
                                        >

                                            {subtask.title}

                                        </span>


                                        {/* Priority */}

                                        <span
                                            className={`
                                                text-xs
                                                font-medium
                                                px-2
                                                py-1
                                                rounded-full

                                                ${subtask.priority ===
                                                    "high"
                                                    ? `
                                                            bg-red-100
                                                            text-red-700
                                                            dark:bg-red-900/30
                                                            dark:text-red-400
                                                        `
                                                    : subtask.priority ===
                                                        "medium"
                                                        ? `
                                                                bg-yellow-100
                                                                text-yellow-700
                                                                dark:bg-yellow-900/30
                                                                dark:text-yellow-400
                                                            `
                                                        : `
                                                                bg-green-100
                                                                text-green-700
                                                                dark:bg-green-900/30
                                                                dark:text-green-400
                                                            `
                                                }
                                            `}
                                        >

                                            {subtask.priority}

                                        </span>

                                    </div>

                                )
                            )}

                        </div>

                    )}

                </div>

            </div>

        </div>

    );
};

export default TaskDetails;