
import { Schema, model, Document } from "mongoose";
import { Permission } from "../interfaces/permission";

export interface IPermission extends Document, Omit<Permission, "id">{} 

const permissionSchema = new Schema <IPermission>({
    name: {
        type: String,
        unique: true,
        required: true
    },
    description: {
        type: String
    }
}, {
    timestamps: true,
    toJSON: {
        transform: (_, ret) => {
            const { _id, __v, ...rest} = ret;
            return {
                id: _id,
                ...rest
            }
        }
    }
})

const PermissionModel = model<IPermission>("Permission", permissionSchema);

export default PermissionModel;