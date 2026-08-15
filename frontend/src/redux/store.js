import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./authSlice";
import taskReducer from "./taskSlice";
import aiReducer from "./aiSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        tasks: taskReducer,
        ai: aiReducer
    },

    devTools: import.meta.env.DEV
});