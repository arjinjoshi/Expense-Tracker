import { configureStore} from "@reduxjs/toolkit"
import authReducer from "./slices/authSlice"
import userReducer from "./slices/userSlice"
import { injectStore } from "../utils/http";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        users: userReducer
    }
})

injectStore(store);

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch