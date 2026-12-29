import { Router } from "express";
import * as categoryController from "../controllers/categoryController";
import * as categorySchema from "../schemas/category";
import { authenticate } from "../middlewares/authenticate";
import { authorizeWithPermission } from "../middlewares/authorizeWithPermission";
import appPermissions from "../constants/permission";
import { validate } from "../middlewares/validator";


const router = Router();

// TODO: Add authorization and permissions here
router.post("/", authenticate, authorizeWithPermission(appPermissions.CREATE_CATEGORIES.name), validate(categorySchema.createCategory, 'body'), categoryController.create);

// TODO: Add authorization and permissions here
router.get("/", authenticate, authorizeWithPermission(appPermissions.VIEW_CATEGORIES.name), categoryController.getAll);

export default router;