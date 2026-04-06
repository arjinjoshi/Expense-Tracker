import { Router } from 'express'
import { authenticate } from '../middlewares/authenticate'
import { AuthRequest } from '../interfaces/authenticate'
import * as userController from '../controllers/userController'
import { authorizeWithPermission } from '../middlewares/authorizeWithPermission'
import appPermissions from '../constants/permission'

const router = Router()

router.get('/me', authenticate, (req: AuthRequest, res) => {
  console.log('Authenticated User')
  console.log('Request', req.user)
  res.send({})
})

router.get(
  '/',
  authenticate,
  authorizeWithPermission(appPermissions.VIEW_USERS.name),
  userController.getAll
)

// Protected route that requires "MANAGE_USERS" permission to update user roles
router.patch(
  '/:userId/roles',
  authenticate,
  authorizeWithPermission(appPermissions.MANAGE_USERS.name),
  () => {}
)

export default router
