import { Types } from "mongoose";

export interface Role {
    id: string;
    name: string;
    description: string;
    permissions?: Types.ObjectId[];
}

export interface CreateRoleRequest extends Pick<Role, 'name' | 'description'>{
    permissions?:string[];
}