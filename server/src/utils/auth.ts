import { config } from "../config"
import jwt from "jsonwebtoken"
import { Types } from "mongoose"
import { User, UserWithRolesAndPermissions } from "../interfaces/user"


export const generateRefreshToken = (user: User, sessionId: Types.ObjectId ) => {
    return jwt.sign({
        sessionId,
        userId: user.id,
        email: user.email
    }, config.REFRESH_TOKEN_SECRET,{
        expiresIn: '15d'
    })
}
export const generateAccessToken = (user: User | UserWithRolesAndPermissions, roles?:string[], permissions?:string[] ) => {
    return jwt.sign({
        userId: user.id,
        email: user.email,
        roles,
        permissions
    }, config.ACCESS_TOKEN_SECRET,{
        expiresIn: '10m'
    })
}