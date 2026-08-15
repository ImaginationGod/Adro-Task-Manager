import {
    CheckCircle2,
    Circle,
    Sparkles,
    Trash2
} from "lucide-react";


const SubtaskList = ({
    subtasks = [],
    onToggle,
    onDelete,
    onGenerate,
    generating = false
}) => {

    const completedCount =
        subtasks.filter(
            (subtask) => subtask.completed
        ).length;


    return (
        <div>

            {/* Header */}
            <div
                className="
                    flex
                    flex-col
                    sm:flex-row
                    sm:items-center
                    sm:justify-between
                    gap-3
                    mb-4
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
                        {completedCount} of{" "}
                        {subtasks.length} completed
                    </p>

                </div>


                {/* Generate button */}
                {onGenerate && (
                    <button
                        type="button"
                        onClick={onGenerate}
                        disabled={generating}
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
                            disabled:cursor-not-allowed
                            text-white
                            rounded-lg
                            text-sm
                            font-medium
                            transition-colors
                            w-full
                            sm:w-auto
                        "
                    >

                        <Sparkles size={17} />

                        {generating
                            ? "Generating..."
                            : "Generate with AI"}

                    </button>
                )}

            </div>


            {/* Empty state */}
            {subtasks.length === 0 ? (

                <div
                    className="
                        border
                        border-dashed
                        border-slate-300
                        dark:border-slate-600
                        rounded-xl
                        p-6
                        sm:p-8
                        text-center
                        bg-slate-50
                        dark:bg-slate-800/50
                    "
                >

                    <Sparkles
                        size={30}
                        className="
                            mx-auto
                            text-slate-300
                            dark:text-slate-600
                            mb-3
                        "
                    />

                    <p
                        className="
                            text-sm
                            font-medium
                            text-slate-700
                            dark:text-slate-200
                        "
                    >
                        No subtasks yet
                    </p>

                    <p
                        className="
                            text-xs
                            text-slate-500
                            dark:text-slate-400
                            mt-1
                        "
                    >
                        Let AI break this task into
                        smaller steps.
                    </p>

                </div>

            ) : (

                /* Subtasks */
                <div className="space-y-2">

                    {subtasks.map(
                        (subtask, index) => {

                            const subtaskId =
                                subtask._id ||
                                subtask.id ||
                                index;

                            return (
                                <div
                                    key={subtaskId}
                                    className="
                                        flex
                                        items-center
                                        gap-3
                                        p-3
                                        sm:p-4
                                        bg-slate-50
                                        dark:bg-slate-800
                                        border
                                        border-slate-100
                                        dark:border-slate-700
                                        rounded-lg
                                        transition-colors
                                    "
                                >

                                    {/* Checkbox */}
                                    <button
                                        type="button"
                                        onClick={() =>
                                            onToggle?.(
                                                subtask._id ||
                                                subtask.id
                                            )
                                        }
                                        className="
                                            flex-shrink-0
                                            rounded-full
                                            focus:outline-none
                                            focus:ring-2
                                            focus:ring-indigo-500
                                            focus:ring-offset-2
                                            dark:focus:ring-offset-slate-800
                                        "
                                        title={
                                            subtask.completed
                                                ? "Mark as incomplete"
                                                : "Mark as completed"
                                        }
                                    >

                                        {subtask.completed ? (

                                            <CheckCircle2
                                                size={21}
                                                className="
                                                    text-green-500
                                                    dark:text-green-400
                                                "
                                            />

                                        ) : (

                                            <Circle
                                                size={21}
                                                className="
                                                    text-slate-400
                                                    dark:text-slate-500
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
                                            min-w-0
                                            text-sm
                                            sm:text-base
                                            break-words

                                            ${subtask.completed
                                                ? `
                                                        line-through
                                                        text-slate-400
                                                        dark:text-slate-500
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
                                            flex-shrink-0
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
                                                        dark:bg-red-950
                                                        dark:text-red-400
                                                    `
                                                : subtask.priority ===
                                                    "medium"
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
                                        {subtask.priority}
                                    </span>


                                    {/* Delete */}
                                    {onDelete && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                onDelete(
                                                    subtask._id ||
                                                    subtask.id
                                                )
                                            }
                                            className="
                                                flex-shrink-0
                                                p-1.5
                                                text-slate-400
                                                dark:text-slate-500
                                                hover:text-red-600
                                                dark:hover:text-red-400
                                                rounded-lg
                                                hover:bg-red-50
                                                dark:hover:bg-red-950
                                                transition-colors
                                            "
                                            title="Delete subtask"
                                        >
                                            <Trash2
                                                size={16}
                                            />
                                        </button>
                                    )}

                                </div>
                            );
                        }
                    )}

                </div>
            )}

        </div>
    );
};


export default SubtaskList;