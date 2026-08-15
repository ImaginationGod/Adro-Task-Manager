import {
    CheckCircle2,
    Circle,
    Calendar,
    MoreVertical,
    Eye,
    Edit3,
    Trash2
} from "lucide-react";

import {
    useState
} from "react";

import {
    useNavigate
} from "react-router-dom";


const TaskCard = ({
    task,
    onToggleStatus,
    onEdit,
    onDelete
}) => {

    const navigate = useNavigate();

    const [showMenu, setShowMenu] =
        useState(false);


    const taskId =
        task._id || task.id;


    const getPriorityClass = () => {

        switch (task.priority) {

            case "high":
                return `
                    bg-red-100
                    text-red-700
                    dark:bg-red-950
                    dark:text-red-400
                `;

            case "medium":
                return `
                    bg-yellow-100
                    text-yellow-700
                    dark:bg-yellow-950
                    dark:text-yellow-400
                `;

            case "low":
                return `
                    bg-green-100
                    text-green-700
                    dark:bg-green-950
                    dark:text-green-400
                `;

            default:
                return `
                    bg-slate-100
                    text-slate-600
                    dark:bg-slate-700
                    dark:text-slate-300
                `;
        }
    };


    return (
        <div
            className="
                relative
                bg-white
                dark:bg-slate-800
                border
                border-slate-200
                dark:border-slate-700
                rounded-xl
                p-4
                sm:p-5
                hover:shadow-sm
                dark:hover:bg-slate-800
                transition-all
                duration-200
            "
        >

            <div className="flex items-start gap-3 sm:gap-4">

                {/* Status*/}
                <button
                    type="button"
                    onClick={() =>
                        onToggleStatus?.(
                            taskId
                        )
                    }
                    className="
                        mt-1
                        flex-shrink-0
                        rounded-full
                        focus:outline-none
                        focus:ring-2
                        focus:ring-indigo-500
                        focus:ring-offset-2
                        dark:focus:ring-offset-slate-800
                    "
                    title={
                        task.status === "completed"
                            ? "Mark as pending"
                            : "Mark as completed"
                    }
                >

                    {task.status ===
                        "completed" ? (

                        <CheckCircle2
                            size={22}
                            className="
                                text-green-500
                                dark:text-green-400
                            "
                        />

                    ) : (

                        <Circle
                            size={22}
                            className="
                                text-slate-300
                                dark:text-slate-500
                                hover:text-indigo-500
                                dark:hover:text-indigo-400
                            "
                        />

                    )}

                </button>


                {/*Content*/}
                <div className="flex-1 min-w-0">

                    {/* Title */}
                    <button
                        type="button"
                        onClick={() =>
                            navigate(
                                `/tasks/${taskId}`
                            )
                        }
                        className="text-left max-w-full"
                    >

                        <h3
                            className={`
                                font-semibold
                                break-words

                                ${task.status ===
                                    "completed"
                                    ? `
                                            line-through
                                            text-slate-400
                                            dark:text-slate-500
                                        `
                                    : `
                                            text-slate-900
                                            dark:text-white
                                            hover:text-indigo-600
                                            dark:hover:text-indigo-400
                                        `
                                }
                            `}
                        >
                            {task.title}
                        </h3>

                    </button>


                    {/* Description */}
                    {task.description && (

                        <p
                            className="
                                text-sm
                                text-slate-500
                                dark:text-slate-400
                                mt-1
                                line-clamp-2
                            "
                        >
                            {task.description}
                        </p>

                    )}


                    {/* Metadata */}
                    <div
                        className="
                            flex
                            flex-wrap
                            items-center
                            gap-2
                            mt-3
                        "
                    >

                        {/* Priority */}
                        {task.priority && (

                            <span
                                className={`
                                    text-xs
                                    font-medium
                                    px-2.5
                                    py-1
                                    rounded-full
                                    ${getPriorityClass()}
                                `}
                            >
                                {task.priority}
                            </span>

                        )}


                        {/* Category */}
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
                                    dark:bg-slate-700
                                    dark:text-slate-300
                                "
                            >
                                {task.category}
                            </span>

                        )}


                        {/* Due date */}
                        {task.dueDate && (

                            <span
                                className="
                                    inline-flex
                                    items-center
                                    gap-1
                                    text-xs
                                    text-slate-500
                                    dark:text-slate-400
                                "
                            >

                                <Calendar size={13} />

                                {new Date(
                                    task.dueDate
                                ).toLocaleDateString()}

                            </span>

                        )}

                    </div>

                </div>


                {/* Menu*/}

                <div className="relative flex-shrink-0">

                    <button
                        type="button"
                        onClick={() =>
                            setShowMenu(
                                (current) =>
                                    !current
                            )
                        }
                        className="
                            p-1.5
                            text-slate-400
                            dark:text-slate-500
                            hover:text-slate-700
                            dark:hover:text-slate-200
                            hover:bg-slate-100
                            dark:hover:bg-slate-700
                            rounded-lg
                            transition-colors
                            focus:outline-none
                            focus:ring-2
                            focus:ring-indigo-500
                        "
                        title="Task options"
                    >
                        <MoreVertical
                            size={19}
                        />
                    </button>


                    {/* Dropdown */}
                    {showMenu && (

                        <div
                            className="
                                absolute
                                right-0
                                top-9
                                w-36
                                bg-white
                                dark:bg-slate-800
                                border
                                border-slate-200
                                dark:border-slate-700
                                rounded-lg
                                shadow-lg
                                dark:shadow-black/30
                                py-1
                                z-30
                            "
                        >

                            {/* View */}
                            <button
                                type="button"
                                onClick={() => {

                                    navigate(
                                        `/tasks/${taskId}`
                                    );

                                    setShowMenu(
                                        false
                                    );
                                }}
                                className="
                                    w-full
                                    flex
                                    items-center
                                    gap-2
                                    px-3
                                    py-2
                                    text-sm
                                    text-slate-600
                                    dark:text-slate-300
                                    hover:bg-slate-50
                                    dark:hover:bg-slate-700
                                    transition-colors
                                "
                            >

                                <Eye size={15} />

                                View

                            </button>


                            {/* Edit */}
                            <button
                                type="button"
                                onClick={() => {

                                    onEdit?.(
                                        task
                                    );

                                    setShowMenu(
                                        false
                                    );
                                }}
                                className="
                                    w-full
                                    flex
                                    items-center
                                    gap-2
                                    px-3
                                    py-2
                                    text-sm
                                    text-slate-600
                                    dark:text-slate-300
                                    hover:bg-slate-50
                                    dark:hover:bg-slate-700
                                    transition-colors
                                "
                            >

                                <Edit3 size={15} />

                                Edit

                            </button>


                            {/* Delete */}
                            <button
                                type="button"
                                onClick={() => {

                                    onDelete?.(
                                        taskId
                                    );

                                    setShowMenu(
                                        false
                                    );
                                }}
                                className="
                                    w-full
                                    flex
                                    items-center
                                    gap-2
                                    px-3
                                    py-2
                                    text-sm
                                    text-red-600
                                    dark:text-red-400
                                    hover:bg-red-50
                                    dark:hover:bg-red-950
                                    transition-colors
                                "
                            >

                                <Trash2
                                    size={15}
                                />

                                Delete

                            </button>

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
};


export default TaskCard;