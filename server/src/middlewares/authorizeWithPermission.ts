import { Response, NextFunction } from 'express'
import { AuthRequest } from '../interfaces/authenticate'

export const authorizeWithPermission = (permission: string) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    const user = req.user

    if (!user) {
      next(new Error('User not Authorized'))
    }
    // console.log("user authorized")
    if (user?.roles.includes('SUPER_ADMIN')) {
      return next()
    }

    const userPermissions = user?.permissions || []

    const isAuthorized = userPermissions.includes(permission)

    if (!isAuthorized) {
      return next(new Error('User does not have required permission'))
    }

    // console.log("user authorized")
    next()
  }
}
