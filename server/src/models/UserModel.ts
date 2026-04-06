import { Schema, model, type Document } from 'mongoose'
import { type User } from '../interfaces/user'

export interface IUser extends Document, Omit<User, 'id'> {}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
    },
    password: {
      type: String,
      required: [true, 'Password is requied'],
      select: false,
    },
    roles: [
      {
        type: Schema.Types.ObjectId,
        ref: "Role"
      }
    ]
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
})

const UserModel = model<IUser>('User', userSchema)

export default UserModel
