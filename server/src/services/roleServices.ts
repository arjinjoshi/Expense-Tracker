import mongoose from 'mongoose'
import { CreateRoleRequest } from '../interfaces/role'
import RoleModel from '../models/RoleModel'
import PermissionModel from '../models/PermissionModel'

export const create = async (data: CreateRoleRequest) => {
  const { name, description, permissions } = data

  const existingRole = await RoleModel.findOne({ name })

  if (existingRole) {
    throw new Error('Role already exits')
  }

  let permissionIds: mongoose.Types.ObjectId[] = []

  if (permissions && permissions.length > 0) {
    const perms = await PermissionModel.find({ name: { $in: permissions } }) // return an array

    //permissionIds is expecting array of ObjectId so we have to pass p._id(instead of p.id => which would have return string[] instead) for each permission that exists in permission model
    permissionIds = perms.map((p) => p._id)

    //Now check if all the permissions send while creating role exists in Permission Table;
    if (permissionIds.length !== permissions.length) {
      throw new Error("One or more permissions doesn't exits")
    }
  }

  return await RoleModel.create({
    name,
    description,
    ...(permissionIds.length > 0 && { permissions: permissionIds }),
  })
}

export const getAll = async () => {
  return await RoleModel.find().populate('permissions')
}
