import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    tasks: [],

    selectedTask: null,

    loading: false,

    error: null,

    filters: {
        search: "",
        status: "all",
        priority: "all",
        category: "all"
    }
};

const taskSlice = createSlice({
    name: "tasks",

    initialState,

    reducers: {
        setTasks: (state, action) => {
            state.tasks = action.payload;
            state.loading = false;
            state.error = null;
        },

        addTask: (state, action) => {
            state.tasks.unshift(action.payload);
        },

        updateTask: (state, action) => {
            const updatedTask = action.payload;

            const index = state.tasks.findIndex(
                (task) =>
                    (task._id || task.id) ===
                    (updatedTask._id || updatedTask.id)
            );

            if (index !== -1) {
                state.tasks[index] = updatedTask;
            }

            if (
                state.selectedTask &&
                (state.selectedTask._id ||
                    state.selectedTask.id) ===
                (updatedTask._id ||
                    updatedTask.id)
            ) {
                state.selectedTask = updatedTask;
            }
        },

        deleteTask: (state, action) => {
            state.tasks = state.tasks.filter(
                (task) =>
                    (task._id || task.id) !==
                    action.payload
            );

            if (
                state.selectedTask &&
                (state.selectedTask._id ||
                    state.selectedTask.id) ===
                action.payload
            ) {
                state.selectedTask = null;
            }
        },

        toggleTaskStatus: (state, action) => {
            const task = state.tasks.find(
                (task) =>
                    (task._id || task.id) ===
                    action.payload
            );

            if (task) {
                task.status =
                    task.status === "completed"
                        ? "pending"
                        : "completed";
            }

            if (
                state.selectedTask &&
                (state.selectedTask._id ||
                    state.selectedTask.id) ===
                action.payload
            ) {
                state.selectedTask.status =
                    state.selectedTask.status ===
                        "completed"
                        ? "pending"
                        : "completed";
            }
        },

        setSelectedTask: (state, action) => {
            state.selectedTask = action.payload;
        },

        clearSelectedTask: (state) => {
            state.selectedTask = null;
        },

        setTaskLoading: (state, action) => {
            state.loading = action.payload;
        },

        setTaskError: (state, action) => {
            state.error = action.payload;
            state.loading = false;
        },

        clearTaskError: (state) => {
            state.error = null;
        },

        setSearch: (state, action) => {
            state.filters.search = action.payload;
        },

        setStatusFilter: (state, action) => {
            state.filters.status = action.payload;
        },

        setPriorityFilter: (state, action) => {
            state.filters.priority = action.payload;
        },

        setCategoryFilter: (state, action) => {
            state.filters.category = action.payload;
        },

        clearFilters: (state) => {
            state.filters = {
                search: "",
                status: "all",
                priority: "all",
                category: "all"
            };
        },

        clearTasks: (state) => {
            state.tasks = [];
            state.selectedTask = null;
        }
    }
});

export const {
    setTasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskStatus,
    setSelectedTask,
    clearSelectedTask,
    setTaskLoading,
    setTaskError,
    clearTaskError,
    setSearch,
    setStatusFilter,
    setPriorityFilter,
    setCategoryFilter,
    clearFilters,
    clearTasks
} = taskSlice.actions;

export default taskSlice.reducer;