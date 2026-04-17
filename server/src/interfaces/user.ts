import { User } from 'lucide-react'
import { Types } from 'mongoose'
import { Permission } from './permission'

export interface User {
  id: string
  name: string
  email: string
  password: string
  roles?: Types.ObjectId[]
}

export interface UserRegisterRequest extends Omit<User, 'id' | 'roles'> {}
export interface UserLoginRequest extends Pick<User, 'email' | 'password'> {}

export interface AuthenticatedUser extends Omit<
  User,
  'password' | 'roles' | 'id'
> {
  userId: string
  roles: string[]
  permissions: string[]
}

interface Role {
  id: string
  name: string
  description: string
  permissions: Permission[]
}

export interface UserWithRolesAndPermissions extends Omit<User, 'roles'> {
  roles: Role[]
}
