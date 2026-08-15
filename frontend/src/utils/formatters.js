export const formatDate = (
    date,
    options = {}
) => {
    if (!date) {
        return "No date";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Invalid date";
    }

    return parsedDate.toLocaleDateString(
        undefined,
        {
            year: "numeric",
            month: "short",
            day: "numeric",
            ...options
        }
    );
};

export const formatDateTime = (date) => {
    if (!date) {
        return "No date";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Invalid date";
    }

    return parsedDate.toLocaleString();
};

export const formatPriority = (
    priority
) => {
    if (!priority) {
        return "";
    }

    return (
        priority.charAt(0).toUpperCase() +
        priority.slice(1)
    );
};

export const formatStatus = (status) => {
    if (!status) {
        return "";
    }

    return (
        status.charAt(0).toUpperCase() +
        status.slice(1)
    );
};