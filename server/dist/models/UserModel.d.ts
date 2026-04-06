import { type Document } from "mongoose";
import { type User } from "../interfaces/user";
export interface IUser extends Document, Omit<User, "_id"> {
}
declare const UserModel: import("mongoose").Model<IUser, {}, {}, {}, Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IUser>;
export default UserModel;
//# sourceMappingURL=UserModel.d.ts.map