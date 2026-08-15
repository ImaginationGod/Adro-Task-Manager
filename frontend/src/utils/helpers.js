export const getTaskId = (task) => {
    if (!task) {
        return null;
    }

    return task._id || task.id || null;
};

export const getPriorityClass = (
    priority
) => {
    switch (priority) {
        case "high":
            return "bg-red-100 text-red-700";

        case "medium":
            return "bg-yellow-100 text-yellow-700";

        case "low":
            return "bg-green-100 text-green-700";

        default:
            return "bg-slate-100 text-slate-600";
    }
};

export const getStatusClass = (status) => {
    switch (status) {
        case "completed":
            return "bg-green-100 text-green-700";

        case "pending":
            return "bg-yellow-100 text-yellow-700";

        default:
            return "bg-slate-100 text-slate-600";
    }
};

export const isOverdue = (dueDate, status) => {
    if (!dueDate || status === "completed") {
        return false;
    }

    return (
        new Date(dueDate).getTime() <
        new Date().getTime()
    );
};

export const calculateCompletionPercentage = (
    tasks
) => {
    if (!tasks || tasks.length === 0) {
        return 0;
    }

    const completed = tasks.filter(
        (task) => task.status === "completed"
    ).length;

    return Math.round(
        (completed / tasks.length) * 100
    );
};