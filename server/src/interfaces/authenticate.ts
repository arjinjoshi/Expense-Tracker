import { Request } from "express";
import { AuthenticatedUser } from "./user";

export interface AuthRequest extends Request{
    user?: AuthenticatedUser;
}
