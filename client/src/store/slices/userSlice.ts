import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { UserWithRolesAndPermissions } from "../../interfaces/user";
import { getAll, getById, getMe } from "../../api/user";

export interface UserState {
    users: Record<string, UserWithRolesAndPermissions>,
    loadingById: Record<string, boolean>;
    loadingAll: boolean;
    errorById: Record<string, string | null>;
    errorAll: string | null;
}

const initialState: UserState = {
    users: {},
    loadingById: {},
    loadingAll: false,
    errorById: {},
    errorAll: null
}

export const fetchUsers = createAsyncThunk<UserWithRolesAndPermissions[], void, { rejectValue: string}> ( 
    "users/fetchAll",
     async (_, thunkAPI) => {
        try{
            const response = await getAll();                             
            return response.data ?? []
        }catch(error){
            const message = error instanceof Error ? error.message : "Something went wrong";
            return thunkAPI.rejectWithValue(message);
        }
     }
)

export const fetchUserById = createAsyncThunk<UserWithRolesAndPermissions | undefined, string, { rejectValue: string}> ( 
    "users/fetchById",
     async (id, thunkAPI) => {
        try{
            const response = await getById(id);                             
            return response.data ;
        }catch(error){
            const message = error instanceof Error ? error.message : "Something went wrong";
            return thunkAPI.rejectWithValue(message);
        }
     }
)

export const fetchMe = createAsyncThunk<UserWithRolesAndPermissions | undefined, string, { rejectValue: string}> ( 
    "users/fetchMe",
     async (_, thunkAPI) => {
        try{
            const response = await getMe();                             
            return response.data ;
        }catch(error){
            const message = error instanceof Error ? error.message : "Something went wrong";
            return thunkAPI.rejectWithValue(message);
        }
     }
)

export const userSlice = createSlice({
    name: "users",
    initialState,
    reducers: {},
    extraReducers:  (builder) => {
        builder.addCase(fetchUsers.pending, (state) => {
            state.loadingAll = true;
            state.errorAll = null;
        })
        .addCase(fetchUsers.fulfilled, (state, action) => {
            state.loadingAll = false;

            // Data got from backend [{id: "1", "name": "Naruto"}, {id: "2", "name": "Luffy"}]
            // Converting the backend data(array format) to required format(object=> key: value pairs)
            // 1: {id: 1, "name": "Naruto"}
            // 2: {id: 2, "name": "Luffy"} 

            action.payload.forEach((user) => {
                state.users[user.id] = user;
            })
        })
        .addCase(fetchUsers.rejected, (state, action) => {
            state.loadingAll = false; 
            state.errorAll = typeof action.payload === "string" ? action.payload : "Error while fetching users"  
        })
        .addCase(fetchUserById.pending, (state, action) => {
            const id = action.meta.arg;
            state.loadingById[id] = true;
            state.errorById[id] = null;
        })
        .addCase(fetchUserById.fulfilled, (state, action) => {
            const id = action.meta.arg;
            state.loadingById[id] = false;

            if(!action.payload) {
                return;
            }

            state.users[id] = action.payload;

        })
        .addCase(fetchUserById.rejected, (state, action) => {
            const id = action.meta.arg;
            state.loadingById[id] = false;
            state.errorById[id] = typeof action.payload === "string" ? action.payload : "Error while fetching user";
        })
        .addCase(fetchMe.pending, (state, action) => {
            const id = action.meta.arg;
            state.loadingById[id] = true;
            state.errorById[id] = null;
        })
        .addCase(fetchMe.fulfilled, (state, action) => {
            const id = action.meta.arg;
            state.loadingById[id] = false;

            if(!action.payload){
                return ;
            }

            const user = action.payload
            state.users[user.id] = user;
        })
        .addCase(fetchMe.rejected, (state, action) => {
            const id = action.meta.arg;
            state.loadingById[id] = false;
            state.errorById[id] = typeof action.payload === "string" ? action.payload : "Unable to load user";
        })
    }
})

export default userSlice.reducer;