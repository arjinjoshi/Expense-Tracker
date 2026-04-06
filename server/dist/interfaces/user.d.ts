import { Types } from "mongoose";
export interface User {
    _id: Types.ObjectId;
    name: string;
    email: string;
    password: string;
}
export interface UserRegisterRequest extends Omit<User, "_id"> {
}
export interface UserLoginRequest extends Pick<User, 'email' | 'password'> {
}
//# sourceMappingURL=user.d.ts.map