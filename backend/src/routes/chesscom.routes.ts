import { Router } from "express";
import { ChessComController } from "../controller/chesscom.controller.js";

const router = Router();
const chessComController = new ChessComController();

router.get("/:username", chessComController.buscarPerfil);

export { router as chessComRoutes };
