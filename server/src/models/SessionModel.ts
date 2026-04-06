import { Schema, model , type Document, Types } from "mongoose";
import { Session } from "../interfaces/session";

export interface ISession extends Omit<Session, "id">{}

const sessionSchema = new Schema<ISession>({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: [true, "UserId is required"]
    }, 
    refreshToken: {
        type: String, 
        required: true,
    },
    expiresAt: {
        type: Date,
        required: true
    }
},{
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
});
    

sessionSchema.index({ userId: 1 });

const SessionModel = model<ISession>("Session", sessionSchema);

export default SessionModel;