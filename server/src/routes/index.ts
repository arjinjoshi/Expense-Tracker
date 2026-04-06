import { Router } from 'express'
import authRoutes from '../routes/authRouter'
import userRoutes from '../routes/userRouter'
import permissionRoutes from '../routes/permissionRouter'
import roleRoutes from '../routes/roleRouter'

const router = Router()

router.use('/auth', authRoutes)
router.use('/users', userRoutes)
router.use('/permissions', permissionRoutes)
router.use('/roles', roleRoutes)

export default router
