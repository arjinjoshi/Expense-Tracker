import { Response, NextFunction } from 'express'
import { AuthRequest } from '../interfaces/authenticate'

export const authorizeWithPermission = (permission: string) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    console.log(req)
    const user = req.user
    console.log(user)

    if (!user) {
      return res.status(401).json({ message: 'User not authenticated' })
    }
    if (user?.roles.includes('SUPER_ADMIN')) {
      console.log('user authorized')
      return next()
    }

    const userPermissions = user?.permissions || []

    const isAuthorized = userPermissions.includes(permission)

    if (!isAuthorized) {
      return next(new Error('User does not have required permission'))
    }

    console.log('user authorized')
    next()
  }
}
