import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "./services/authApi";
import authReducer from "./features/authSlice"


export const store = configureStore({
    reducer:{
        auth: authReducer,
        [authApi.reducerPath]:authApi.reducer,
    },
    middleware: (getDefaultMiddleWare) =>
        getDefaultMiddleWare().concat(authApi.middleware)
})