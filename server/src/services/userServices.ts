import mongoose from 'mongoose'
import UserModel from '../models/UserModel'
import RoleModel from '../models/RoleModel'

export const getAll = async () => {
  return await UserModel.find().populate({
    path: 'roles',
    populate: {
      path: 'permissions',
    },
  })
}

export const getById = async (userId: string) => {
  return await UserModel.findById(userId).populate({
    path: 'roles',
    populate: {
      path: 'permissions',
    },
  })
}

export const updateUserRoles = async (userId: string, roles: string[]) => {
  const forbiddenRole = 'SUPER_ADMIN'

  if (roles.some((role) => role === forbiddenRole)) {
    throw new Error('Unauthorized: You cannot assign the superadmin role.')
  }

  let roleIds: mongoose.Types.ObjectId[] = []

  if (roles && roles.length > 0) {
    const fetchedRoles = await RoleModel.find({ name: { $in: roles } })

    roleIds = fetchedRoles.map((r) => r._id)

    if (roleIds.length !== roles.length) {
      throw new Error('Some roles does not exists')
    }
  }

  return await UserModel.findByIdAndUpdate(
    userId,
    { roles: roleIds },
    { returnDocument: 'after' }
  ).populate({
    path: 'roles',
    populate: {
      path: 'permissions',
    },
  })
}
