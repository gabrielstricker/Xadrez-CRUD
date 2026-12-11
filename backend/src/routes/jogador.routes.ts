import { JogadorController } from "../controller/jogador.controller.js";
import { Router } from "express";
import { validate } from "../middlewares/validate.middleware.js";
import { jogadorSchema } from "../schemas/jogador.schema.js";

const router = Router();
const jogadorController = new JogadorController();

// Todas estas rotas já passam pelo authMiddleware (ver app.ts)
router.post('/', validate(jogadorSchema), jogadorController.create);
router.delete('/:id', jogadorController.delete);
router.get('/', jogadorController.findAll);
router.get('/:id', jogadorController.findById);
router.put('/:id', validate(jogadorSchema), jogadorController.update);

export { router as jogadorRoutes };
