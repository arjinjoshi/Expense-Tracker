import { CreatePermissionRequest } from "../interfaces/permission";
import PermissionModel from "../models/permissionModel";


export const create = async (data: CreatePermissionRequest) => {
    const { name, description} = data;

    const existingPermission = await PermissionModel.findOne({ name })

    if(existingPermission){
        throw new Error("Permission already exists")
    }

    return await PermissionModel.create({
        name,
        description
    })

}