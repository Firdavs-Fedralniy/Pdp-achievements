import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "./services/authApi";
import authReducer from "./features/authSlice"
import { publicApi } from "./services/publicApi";


export const store = configureStore({
    reducer:{
        auth: authReducer,
        [authApi.reducerPath]:authApi.reducer,
        [publicApi.reducerPath]:publicApi.reducer,
    },
    middleware: (getDefaultMiddleWare) =>
        getDefaultMiddleWare().concat(authApi.middleware).concat(publicApi.middleware)
})