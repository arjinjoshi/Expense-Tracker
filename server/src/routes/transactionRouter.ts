import { Router } from "express";
import * as transactionController from "../controllers/transactionController";
import * as transactionSchema from "../schemas/transaction";
import { authenticate } from "../middlewares/authenticate";
import { upload } from "../middlewares/multer";
import { validate } from "../middlewares/validator";
import { authorizeWithPermission } from "../middlewares/authorizeWithPermission";

const router = Router();

// TODO: Add authorization and permissions here
router.post("/", authenticate, upload.single("file"), validate(transactionSchema.createTransaction, 'body'), transactionController.create);

// TODO: Add authorization and permissions here
router.get("/", authenticate, transactionController.getAll);

export default router;