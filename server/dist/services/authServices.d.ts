import { UserLoginRequest, UserRegisterRequest } from "../interfaces/user";
export declare const register: (data: UserRegisterRequest) => Promise<import("mongoose").Document<unknown, {}, import("../models/UserModel").IUser, {}, import("mongoose").DefaultSchemaOptions> & import("../models/UserModel").IUser & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}>;
export declare const login: (data: UserLoginRequest) => Promise<{
    accessToken: string;
    refreshToken: string;
    user: {
        id: import("mongoose").Types.ObjectId;
        name: string;
        email: string;
    };
}>;
//# sourceMappingURL=authServices.d.ts.map