import { Document } from "mongoose";


export interface Permission {
    id: string;
    name: string;
    description: string;
}

export interface CreatePermissionRequest extends Omit<Permission, "id">{}