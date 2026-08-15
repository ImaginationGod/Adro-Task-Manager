import { createSlice } from "@reduxjs/toolkit";

const storedUser = localStorage.getItem("user");

const initialState = {
    user: storedUser
        ? JSON.parse(storedUser)
        : null,

    isAuthenticated: Boolean(storedUser),

    loading: false,

    error: null
};

const authSlice = createSlice({
    name: "auth",

    initialState,

    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload;
        },

        setCredentials: (state, action) => {
            state.user = action.payload;
            state.isAuthenticated = true;
            state.loading = false;
            state.error = null;

            localStorage.setItem(
                "user",
                JSON.stringify(action.payload)
            );
        },

        updateUser: (state, action) => {
            state.user = {
                ...state.user,
                ...action.payload
            };

            localStorage.setItem(
                "user",
                JSON.stringify(state.user)
            );
        },

        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.loading = false;
            state.error = null;

            localStorage.removeItem("user");
        },

        setAuthError: (state, action) => {
            state.error = action.payload;
            state.loading = false;
        },

        clearAuthError: (state) => {
            state.error = null;
        }
    }
});

export const {
    setLoading,
    setCredentials,
    updateUser,
    logout,
    setAuthError,
    clearAuthError
} = authSlice.actions;

export default authSlice.reducer;