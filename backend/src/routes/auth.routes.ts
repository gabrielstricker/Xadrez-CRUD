import { Router } from "express";
import { AuthController } from "../controller/auth.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { cadastroSchema, loginSchema } from "../schemas/auth.schema.js";

const router = Router();
const authController = new AuthController();

router.post("/cadastro", validate(cadastroSchema), authController.cadastrar);
router.post("/login", validate(loginSchema), authController.login);

export { router as authRoutes };
