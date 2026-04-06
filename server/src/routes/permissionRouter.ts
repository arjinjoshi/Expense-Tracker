import { Router } from 'express'
import * as permissionController from '../controllers/permissionController'
import { validate } from '../middlewares/validator'
import * as permissionSchema from '../schemas/permission'
import { authenticate } from '../middlewares/authenticate'
import { authorizeWithPermission } from '../middlewares/authorizeWithPermission'
import appPermissions from '../constants/permission'

const router = Router()

router.post(
  '/',
  authenticate,
  authorizeWithPermission(appPermissions.CREATE_PERMISSIONS.name),
  validate(permissionSchema.create, 'body'),
  permissionController.create
)

export default router
