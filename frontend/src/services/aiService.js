import api from "./api";

// Generate AI breakdown for a task
export const generateTaskBreakdown = async (
    taskData
) => {
    const response = await api.post(
        "/ai/breakdown",
        taskData
    );

    return response.data;
};

// Generate AI daily plan
export const generateDailyPlan = async () => {
    const response = await api.post(
        "/ai/daily-plan"
    );

    return response.data;
};