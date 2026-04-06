import { Router } from 'express'
import * as roleControllers from '../controllers/roleController'
import * as roleSchemas from '../schemas/role'
import { validate } from '../middlewares/validator'
import { authenticate } from '../middlewares/authenticate'
import { authorizeWithPermission } from '../middlewares/authorizeWithPermission'
import appPermissions from '../constants/permission'

const router = Router()

router.post(
  '/',
  authenticate,
  authorizeWithPermission(appPermissions.CREATE_ROLES.name),
  validate(roleSchemas.create, 'body'),
  roleControllers.create
)
router.get('/', authenticate, roleControllers.getAll)

export default router
