import { Types } from "mongoose";
export interface Session {
    _id: Types.ObjectId;
    userId: Types.ObjectId;
    refreshToken: string;
    expiresAt: Date;
}
//# sourceMappingURL=session.d.ts.map