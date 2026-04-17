import type { SuccessParams } from "../interfaces/response";
import type { UserWithRolesAndPermissions } from "../interfaces/user";
import http from "../utils/http"

// Get the current logged in user
export const getMe = async (): Promise<SuccessParams<UserWithRolesAndPermissions>> => {
    return http.get("/users/me");
}

// Get all users
export const getAll = async (): Promise<SuccessParams<UserWithRolesAndPermissions[]>> => {
    return http.get("/users");
}

// Get user by Id 
export const getById = async (id: string): Promise<SuccessParams<UserWithRolesAndPermissions>> => {
    return http.get(`/users/${id}`);
}