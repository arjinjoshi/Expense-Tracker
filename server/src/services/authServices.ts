import { NUMBER_OF_SALT_ROUNDS } from '../constants/auth'
import {
  UserLoginRequest,
  UserRegisterRequest,
  UserWithRolesAndPermissions,
} from '../interfaces/user'
import UserModel from '../models/UserModel'
import bcrypt from 'bcrypt'
import { generateAccessToken, generateRefreshToken } from '../utils/auth'
import SessionModel from '../models/SessionModel'
import jwt from 'jsonwebtoken'
import {
  RefreshTokenRequest,
  logoutRequest,
  Token,
} from '../interfaces/session'
import { config } from '../config'

export const register = async (data: UserRegisterRequest) => {
  const { name, email, password } = data

  const existingUser = await UserModel.findOne({
    email,
  })

  if (existingUser) {
    throw new Error('User already exists')
  }

  const hashedPassword = await bcrypt.hash(password, NUMBER_OF_SALT_ROUNDS)

  return await UserModel.create({
    name,
    email,
    password: hashedPassword,
  })
}

export const login = async (data: UserLoginRequest) => {
  const { email, password } = data

  const user = await UserModel.findOne({
    email,
  })
    .populate({
      path: 'roles',
      populate: {
        path: 'permissions',
      },
    })
    .select('+password');

  console.log('User during login', user)

  if (!user) {
    throw new Error('User not found')
  }

  const isPasswordValid = await bcrypt.compare(password, user.password)

  if (!isPasswordValid) {
    throw new Error('Invalid Password')
  }

  const roles = (user as unknown as UserWithRolesAndPermissions).roles?.map(
    (role) => role.name
  )

  const permissions = (
    user as unknown as UserWithRolesAndPermissions
  ).roles?.flatMap((r) => r.permissions?.map((p) => p.name) ?? [])

  const session = await SessionModel.create({
    userId: user._id,
    refreshToken: 'PENDING',
    expiresAt: new Date(),
  })

  const accessToken = generateAccessToken(user, roles, permissions)

  const refreshToken = generateRefreshToken(user, session._id)
  const refreshTokenHash = await bcrypt.hash(
    refreshToken,
    NUMBER_OF_SALT_ROUNDS
  )

  const decoded = jwt.decode(refreshToken) as { exp: number }

  session.refreshToken = refreshTokenHash
  session.expiresAt = new Date(decoded.exp * 1000)

  await session.save()

  return {
    accessToken,
    refreshToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      permissions: permissions,
    },
  }
}

export const refreshToken = async (data: RefreshTokenRequest) => {
  const { refreshToken } = data

  if (!refreshToken) {
    throw new Error("Token doesn't exist")
  }

  const decoded = jwt.verify(refreshToken, config.REFRESH_TOKEN_SECRET) as Token

  const session = await SessionModel.findById(decoded.sessionId)

  if (!session) {
    throw new Error('Invalid refresh token')
  }

  if (session.expiresAt < new Date()) {
    await session.deleteOne()
    throw new Error('Session expired')
  }

  const isValid = await bcrypt.compare(refreshToken, session.refreshToken)

  if (!isValid) {
    throw new Error('Invalid refresh token')
  }

  const user = await UserModel.findById(decoded.userId).populate({
    path: "roles",
    populate: {
        path: "permissions",
    }
  }).select("+password") as UserWithRolesAndPermissions;

  if (!user) {
    throw new Error('User not found')
  }
  const roles = user?.roles?.map((role) => role.name) ?? [];
  const permissions = user?.roles?.flatMap((role) => role.permissions?.map((permission) => permission.name) ?? []) ?? [];

  const accessToken = generateAccessToken(user, roles, permissions)
  console.log('access token generated')

  return {
    accessToken,
  }
}

export const logout = async (cookies: logoutRequest) => {
  const { refreshToken } = cookies

  if (!refreshToken) {
    throw new Error("Token doesn't exist")
  }

  const decoded = jwt.verify(refreshToken, config.REFRESH_TOKEN_SECRET) as Token

  return await SessionModel.findByIdAndDelete(decoded.sessionId)
}

export const logoutAll = async (cookies: logoutRequest) => {
  const { refreshToken } = cookies

  if (!refreshToken) {
    throw new Error("Token doesn't exist")
  }

  const decoded = jwt.verify(refreshToken, config.REFRESH_TOKEN_SECRET) as Token

  return await SessionModel.deleteMany({
    userId: decoded.userId,
  })
}
