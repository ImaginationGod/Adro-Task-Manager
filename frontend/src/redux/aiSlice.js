import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    dailyPlan: null,

    breakdown: null,

    subtasks: [],

    loading: false,

    breakdownLoading: false,

    error: null
};

const aiSlice = createSlice({
    name: "ai",

    initialState,

    reducers: {
        setDailyPlan: (state, action) => {
            state.dailyPlan = action.payload;
            state.loading = false;
            state.error = null;
        },

        clearDailyPlan: (state) => {
            state.dailyPlan = null;
        },

        setBreakdown: (state, action) => {
            state.breakdown = action.payload;

            state.subtasks =
                action.payload?.subtasks || [];

            state.breakdownLoading = false;
            state.error = null;
        },

        setSubtasks: (state, action) => {
            state.subtasks = action.payload;
        },

        addSubtask: (state, action) => {
            state.subtasks.push(action.payload);
        },

        updateSubtask: (state, action) => {
            const updatedSubtask =
                action.payload;

            const index =
                state.subtasks.findIndex(
                    (subtask) =>
                        (subtask._id ||
                            subtask.id) ===
                        (updatedSubtask._id ||
                            updatedSubtask.id)
                );

            if (index !== -1) {
                state.subtasks[index] =
                    updatedSubtask;
            }
        },

        deleteSubtask: (state, action) => {
            state.subtasks =
                state.subtasks.filter(
                    (subtask) =>
                        (subtask._id ||
                            subtask.id) !==
                        action.payload
                );
        },

        toggleSubtask: (state, action) => {
            const subtask =
                state.subtasks.find(
                    (item) =>
                        (item._id ||
                            item.id) ===
                        action.payload
                );

            if (subtask) {
                subtask.completed =
                    !subtask.completed;
            }
        },

        setLoading: (state, action) => {
            state.loading = action.payload;
        },

        setBreakdownLoading: (
            state,
            action
        ) => {
            state.breakdownLoading =
                action.payload;
        },

        setError: (state, action) => {
            state.error = action.payload;
            state.loading = false;
            state.breakdownLoading = false;
        },

        clearError: (state) => {
            state.error = null;
        },

        clearBreakdown: (state) => {
            state.breakdown = null;
            state.subtasks = [];
        }
    }
});

export const {
    setDailyPlan,
    clearDailyPlan,
    setBreakdown,
    setSubtasks,
    addSubtask,
    updateSubtask,
    deleteSubtask,
    toggleSubtask,
    setLoading,
    setBreakdownLoading,
    setError,
    clearError,
    clearBreakdown
} = aiSlice.actions;

export default aiSlice.reducer;