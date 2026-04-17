import type { LoginFormData } from "../pages/Login";
import type { RegisterFormData } from "../pages/Register";
import http from "../utils/http";

export const login = (body: LoginFormData) => {
    return http.post("/auth/login", body);
}

export const register = (body: RegisterFormData) => {
    return http.post("/auth/register",body);
}

export const logout = async () => {
    return http.post("auth/logout");
}
export const logoutAll = async () => {
    return http.post("auth/logout-all");
}