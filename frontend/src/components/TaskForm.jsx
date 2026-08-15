import { useEffect, useState } from "react";

import {
    X,
    Save,
    Plus,
    Sparkles,
    LoaderCircle,
    CheckCircle2,
    Circle
} from "lucide-react";

import toast from "react-hot-toast";

import {
    generateTaskBreakdown
} from "../services/aiService";


const TaskForm = ({
    task = null,
    onSubmit,
    onClose
}) => {

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        priority: "medium",
        category: "",
        dueDate: ""
    });

    const [loading, setLoading] =
        useState(false);

    const [aiLoading, setAiLoading] =
        useState(false);

    const [aiSubtasks, setAiSubtasks] =
        useState([]);


    useEffect(() => {

        if (task) {

            setFormData({
                title: task.title || "",
                description:
                    task.description || "",
                priority:
                    task.priority || "medium",
                category:
                    task.category || "",
                dueDate: task.dueDate
                    ? new Date(task.dueDate)
                        .toISOString()
                        .split("T")[0]
                    : ""
            });

        } else {

            setFormData({
                title: "",
                description: "",
                priority: "medium",
                category: "",
                dueDate: ""
            });

            setAiSubtasks([]);

        }

    }, [task]);


    const handleChange = (e) => {

        setFormData((current) => ({
            ...current,
            [e.target.name]:
                e.target.value
        }));

    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!formData.title.trim()) {

            toast.error(
                "Task title is required"
            );

            return;
        }

        try {

            setLoading(true);

            const selectedSubtasks =
                aiSubtasks
                    .filter(
                        (subtask) =>
                            subtask.selected
                    )
                    .map((subtask) => ({
                        title:
                            subtask.title,
                        priority:
                            subtask.priority,
                        completed: false
                    }));


            const taskData = {

                title:
                    formData.title.trim(),

                description:
                    formData.description.trim(),

                priority:
                    formData.priority,

                category:
                    formData.category.trim() ||
                    "Other",

                dueDate:
                    formData.dueDate
                        ? new Date(
                            `${formData.dueDate}T00:00:00`
                        ).toISOString()
                        : null,

                subtasks:
                    selectedSubtasks

            };


            // console.log(
            //     "TASK DATA BEING SENT:",
            //     taskData
            // );


            await onSubmit?.(
                taskData
            );

        } catch (error) {

            console.error(
                "Task form submission error:",
                error
            );

        } finally {

            setLoading(false);

        }
    };


    const handleAIBreakdown = async () => {

        const title =
            formData.title?.trim();

        const description =
            formData.description?.trim();


        if (!title) {

            toast.error(
                "Enter a task title first"
            );

            return;
        }


        try {

            setAiLoading(true);


            const response =
                await generateTaskBreakdown({
                    title,
                    description
                });


            const subtasks =
                response?.data?.subtasks ||
                [];


            if (subtasks.length === 0) {

                setAiSubtasks([]);

                toast.error(
                    "AI did not generate any subtasks"
                );

                return;
            }


            const preparedSubtasks =
                subtasks.map(
                    (subtask) => ({
                        title:
                            subtask.title,

                        priority:
                            subtask.priority ||
                            "medium",

                        selected: false
                    })
                );


            setAiSubtasks(
                preparedSubtasks
            );


            toast.success(
                "AI generated your task breakdown"
            );

        } catch (error) {

            console.error(
                "AI breakdown error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to generate AI breakdown"
            );

        } finally {

            setAiLoading(false);

        }
    };


    const toggleAISubtask = (index) => {

        setAiSubtasks(
            (current) =>
                current.map(
                    (subtask, subtaskIndex) =>
                        subtaskIndex === index
                            ? {
                                ...subtask,
                                selected:
                                    !subtask.selected
                            }
                            : subtask
                )
        );

    };


    const selectAllSubtasks = () => {

        setAiSubtasks(
            (current) =>
                current.map(
                    (subtask) => ({
                        ...subtask,
                        selected: true
                    })
                )
        );

    };


    const clearAllSubtasks = () => {

        setAiSubtasks(
            (current) =>
                current.map(
                    (subtask) => ({
                        ...subtask,
                        selected: false
                    })
                )
        );

    };


    const selectedCount =
        aiSubtasks.filter(
            (subtask) =>
                subtask.selected
        ).length;


    const inputClass =
        "w-full px-4 py-2.5 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 border border-slate-300 dark:border-slate-600 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500";


    return (
        <div
            className="
                fixed
                inset-0
                z-50
                flex
                items-center
                justify-center
                p-4
            "
        >

            {/* Overlay */}

            <div
                className="
                    absolute
                    inset-0
                    bg-black/50
                "
                onClick={onClose}
            />


            {/* Modal */}

            <div
                className="
                    relative
                    w-full
                    max-w-lg
                    bg-white
                    dark:bg-slate-800
                    text-slate-900
                    dark:text-white
                    rounded-2xl
                    shadow-xl
                    max-h-[90vh]
                    overflow-y-auto
                "
            >

                {/* Header */}

                <div
                    className="
                        flex
                        items-center
                        justify-between
                        p-5
                        border-b
                        border-slate-200
                        dark:border-slate-700
                    "
                >

                    <div>

                        <h2
                            className="
                                text-lg
                                font-semibold
                            "
                        >
                            {task
                                ? "Edit Task"
                                : "Create New Task"}
                        </h2>


                        <p
                            className="
                                text-sm
                                text-slate-500
                                dark:text-slate-400
                                mt-1
                            "
                        >
                            {task
                                ? "Update your task details."
                                : "Add a new task to your list."}
                        </p>

                    </div>


                    <button
                        type="button"
                        onClick={onClose}
                        className="
                            p-2
                            rounded-lg
                            text-slate-400
                            hover:bg-slate-100
                            dark:hover:bg-slate-700
                            hover:text-slate-700
                            dark:hover:text-white
                        "
                    >
                        <X size={20} />
                    </button>

                </div>


                {/* Form */}

                <form
                    onSubmit={handleSubmit}
                    className="
                        p-5
                        space-y-5
                    "
                >

                    {/* Title */}

                    <div>

                        <label
                            className="
                                block
                                text-sm
                                font-medium
                                text-slate-700
                                dark:text-slate-300
                                mb-2
                            "
                        >
                            Title *
                        </label>


                        <input
                            type="text"
                            name="title"
                            value={
                                formData.title
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="Enter task title"
                            className={
                                inputClass
                            }
                        />

                    </div>


                    {/* Description */}

                    <div>

                        <label
                            className="
                                block
                                text-sm
                                font-medium
                                text-slate-700
                                dark:text-slate-300
                                mb-2
                            "
                        >
                            Description
                        </label>


                        <textarea
                            name="description"
                            value={
                                formData.description
                            }
                            onChange={
                                handleChange
                            }
                            rows="4"
                            placeholder="Describe the task..."
                            className={`
                                ${inputClass}
                                resize-none
                            `}
                        />

                    </div>


                    {/* AI Breakdown */}

                    <div>

                        <div
                            className="
                                flex
                                items-center
                                justify-between
                                gap-3
                            "
                        >

                            <div>

                                <label
                                    className="
                                        block
                                        text-sm
                                        font-medium
                                        text-slate-700
                                        dark:text-slate-300
                                    "
                                >
                                    AI Task Breakdown
                                </label>

                                <p
                                    className="
                                        text-xs
                                        text-slate-500
                                        dark:text-slate-400
                                        mt-1
                                    "
                                >
                                    Let AI suggest practical subtasks.
                                </p>

                            </div>


                            <button
                                type="button"
                                onClick={
                                    handleAIBreakdown
                                }
                                disabled={
                                    aiLoading ||
                                    !formData.title?.trim()
                                }
                                className="
                                    inline-flex
                                    items-center
                                    gap-2
                                    px-3.5
                                    py-2
                                    rounded-lg
                                    text-sm
                                    font-medium
                                    bg-indigo-50
                                    text-indigo-700
                                    dark:bg-indigo-500/10
                                    dark:text-indigo-400
                                    hover:bg-indigo-100
                                    dark:hover:bg-indigo-500/20
                                    disabled:opacity-50
                                    disabled:cursor-not-allowed
                                    transition-colors
                                "
                            >

                                {aiLoading ? (

                                    <LoaderCircle
                                        size={16}
                                        className="
                                            animate-spin
                                        "
                                    />

                                ) : (

                                    <Sparkles
                                        size={16}
                                    />

                                )}


                                {aiLoading
                                    ? "Generating..."
                                    : "AI Breakdown"}

                            </button>

                        </div>

                    </div>


                    {/* AI Results */}

                    {aiSubtasks.length > 0 && (

                        <div
                            className="
                                rounded-xl
                                border
                                border-indigo-100
                                dark:border-indigo-500/20
                                bg-indigo-50/50
                                dark:bg-indigo-500/5
                                p-4
                            "
                        >

                            <div
                                className="
                                    flex
                                    items-start
                                    justify-between
                                    gap-3
                                    mb-3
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

                                        <Sparkles
                                            size={17}
                                            className="
                                                text-indigo-600
                                                dark:text-indigo-400
                                            "
                                        />

                                        <h3
                                            className="
                                                text-sm
                                                font-semibold
                                                text-slate-900
                                                dark:text-white
                                            "
                                        >
                                            AI Generated Breakdown
                                        </h3>

                                    </div>


                                    <p
                                        className="
                                            text-xs
                                            text-slate-500
                                            dark:text-slate-400
                                            mt-1
                                        "
                                    >
                                        Select the steps you want to include.
                                    </p>

                                </div>


                                <span
                                    className="
                                        text-xs
                                        font-medium
                                        text-indigo-600
                                        dark:text-indigo-400
                                        whitespace-nowrap
                                    "
                                >
                                    {selectedCount}/
                                    {aiSubtasks.length}
                                </span>

                            </div>


                            {/* Selection controls */}

                            <div
                                className="
                                    flex
                                    items-center
                                    gap-3
                                    mb-3
                                "
                            >

                                <button
                                    type="button"
                                    onClick={
                                        selectAllSubtasks
                                    }
                                    className="
                                        text-xs
                                        font-medium
                                        text-indigo-600
                                        dark:text-indigo-400
                                        hover:underline
                                    "
                                >
                                    Select all
                                </button>


                                <span
                                    className="
                                        text-slate-300
                                        dark:text-slate-600
                                    "
                                >
                                    |
                                </span>


                                <button
                                    type="button"
                                    onClick={
                                        clearAllSubtasks
                                    }
                                    className="
                                        text-xs
                                        font-medium
                                        text-slate-500
                                        dark:text-slate-400
                                        hover:text-slate-700
                                        dark:hover:text-slate-200
                                        hover:underline
                                    "
                                >
                                    Clear
                                </button>

                            </div>


                            {/* AI subtasks */}

                            <div
                                className="
                                    space-y-2
                                "
                            >

                                {aiSubtasks.map(
                                    (
                                        subtask,
                                        index
                                    ) => (

                                        <button
                                            type="button"
                                            key={`${subtask.title}-${index}`}
                                            onClick={() =>
                                                toggleAISubtask(
                                                    index
                                                )
                                            }
                                            className={`
                                                w-full
                                                flex
                                                items-center
                                                gap-3
                                                p-3
                                                rounded-lg
                                                border
                                                text-left
                                                transition-colors

                                                ${subtask.selected
                                                    ? `
                                                            bg-indigo-50
                                                            border-indigo-200
                                                            dark:bg-indigo-500/10
                                                            dark:border-indigo-500/30
                                                        `
                                                    : `
                                                            bg-white
                                                            border-slate-200
                                                            dark:bg-slate-800
                                                            dark:border-slate-700
                                                        `
                                                }
                                            `}
                                        >

                                            {/* Checkbox */}

                                            <span
                                                className="
                                                    flex-shrink-0
                                                "
                                            >

                                                {subtask.selected ? (

                                                    <CheckCircle2
                                                        size={19}
                                                        className="
                                                            text-indigo-600
                                                            dark:text-indigo-400
                                                        "
                                                    />

                                                ) : (

                                                    <Circle
                                                        size={19}
                                                        className="
                                                            text-slate-300
                                                            dark:text-slate-500
                                                        "
                                                    />

                                                )}

                                            </span>


                                            {/* Title */}

                                            <span
                                                className="
                                                    flex-1
                                                    min-w-0
                                                    text-sm
                                                    text-slate-700
                                                    dark:text-slate-200
                                                "
                                            >
                                                {subtask.title}
                                            </span>


                                            {/* Priority */}

                                            <span
                                                className={`
                                                    flex-shrink-0
                                                    text-[11px]
                                                    font-semibold
                                                    uppercase
                                                    px-2
                                                    py-1
                                                    rounded-full

                                                    ${subtask.priority ===
                                                        "high"
                                                        ? `
                                                                bg-red-100
                                                                text-red-700
                                                                dark:bg-red-500/10
                                                                dark:text-red-400
                                                            `
                                                        : subtask.priority ===
                                                            "medium"
                                                            ? `
                                                                    bg-yellow-100
                                                                    text-yellow-700
                                                                    dark:bg-yellow-500/10
                                                                    dark:text-yellow-400
                                                                `
                                                            : `
                                                                    bg-green-100
                                                                    text-green-700
                                                                    dark:bg-green-500/10
                                                                    dark:text-green-400
                                                                `
                                                    }
                                                `}
                                            >
                                                {
                                                    subtask.priority
                                                }
                                            </span>

                                        </button>

                                    )
                                )}

                            </div>

                        </div>

                    )}


                    {/* Priority */}

                    <div>

                        <label
                            className="
                                block
                                text-sm
                                font-medium
                                text-slate-700
                                dark:text-slate-300
                                mb-2
                            "
                        >
                            Priority
                        </label>


                        <select
                            name="priority"
                            value={
                                formData.priority
                            }
                            onChange={
                                handleChange
                            }
                            className={
                                inputClass
                            }
                        >

                            <option value="low">
                                Low
                            </option>

                            <option value="medium">
                                Medium
                            </option>

                            <option value="high">
                                High
                            </option>

                        </select>

                    </div>


                    {/* Category */}

                    <div>

                        <label
                            className="
                                block
                                text-sm
                                font-medium
                                text-slate-700
                                dark:text-slate-300
                                mb-2
                            "
                        >
                            Category
                        </label>


                        <input
                            type="text"
                            name="category"
                            value={
                                formData.category
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="e.g. Work, Study, Personal"
                            className={
                                inputClass
                            }
                        />

                    </div>


                    {/* Due Date */}

                    <div>

                        <label
                            className="
                                block
                                text-sm
                                font-medium
                                text-slate-700
                                dark:text-slate-300
                                mb-2
                            "
                        >
                            Due Date
                        </label>


                        <input
                            type="date"
                            name="dueDate"
                            value={
                                formData.dueDate
                            }
                            onChange={
                                handleChange
                            }
                            className={
                                inputClass
                            }
                        />

                    </div>


                    {/* Actions */}

                    <div
                        className="
                            flex
                            flex-col-reverse
                            sm:flex-row
                            sm:justify-end
                            gap-3
                            pt-2
                        "
                    >

                        <button
                            type="button"
                            onClick={onClose}
                            className="
                                px-4
                                py-2.5
                                border
                                border-slate-300
                                dark:border-slate-600
                                rounded-lg
                                text-sm
                                font-medium
                                text-slate-700
                                dark:text-slate-300
                                hover:bg-slate-50
                                dark:hover:bg-slate-700
                            "
                        >
                            Cancel
                        </button>


                        <button
                            type="submit"
                            disabled={loading}
                            className="
                                inline-flex
                                items-center
                                justify-center
                                gap-2
                                px-4
                                py-2.5
                                bg-indigo-600
                                hover:bg-indigo-700
                                disabled:opacity-60
                                text-white
                                rounded-lg
                                text-sm
                                font-medium
                            "
                        >

                            {task ? (
                                <Save size={17} />
                            ) : (
                                <Plus size={17} />
                            )}


                            {loading
                                ? "Saving..."
                                : task
                                    ? "Save Changes"
                                    : "Create Task"}

                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
};

export default TaskForm;