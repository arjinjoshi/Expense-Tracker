import { Router } from 'express'
import * as authController from '../controllers/authController'
import { validate } from '../middlewares/validator'
import * as authSchemas from '../schemas/auth'

const router = Router()

router.post(
  '/register',
  validate(authSchemas.register, 'body'),
  authController.register
)
router.post('/login', validate(authSchemas.login, 'body'), authController.login)
router.post(
  '/refresh-token',
  validate(authSchemas.refreshToken, 'cookies'),
  authController.refreshToken
)
router.post(
  '/logout',
  validate(authSchemas.refreshToken, 'cookies'),
  authController.logout
)
router.post(
  '/logout-all',
  validate(authSchemas.refreshToken, 'cookies'),
  authController.logoutAll
)

export default router
