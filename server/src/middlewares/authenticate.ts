import { Response, NextFunction } from 'express'
import { errorResponse } from '../utils/responseHelper'
import { config } from '../config'
import jwt from 'jsonwebtoken'
import { AuthRequest } from '../interfaces/authenticate'
import { AuthenticatedUser } from '../interfaces/user'

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const accessToken = req.headers.authorization?.split(' ')[1]
  console.log(accessToken);

  if (!accessToken) {
    return errorResponse(res, {
      status: 401,
      message: 'No authorization token provided',
    })
  }

  req.user = jwt.verify(
    accessToken,
    config.ACCESS_TOKEN_SECRET
  ) as AuthenticatedUser

  console.log('Authenticated User:')
  console.log(req.user)

  next()
}
