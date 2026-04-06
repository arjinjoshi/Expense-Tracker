import { type Document, Types } from "mongoose";
import { Session } from "../interfaces/session";
export interface ISession extends Omit<Session, "_id"> {
}
declare const SessionModel: import("mongoose").Model<ISession, {}, {}, {}, Document<unknown, {}, ISession, {}, import("mongoose").DefaultSchemaOptions> & ISession & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, ISession>;
export default SessionModel;
//# sourceMappingURL=SessionModel.d.ts.map