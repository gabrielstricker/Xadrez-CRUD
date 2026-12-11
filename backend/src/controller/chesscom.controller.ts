import { Request, Response } from "express";
import { ChessComService } from "../services/chesscom.service.js";

const chessComService = new ChessComService();

export class ChessComController {

    async buscarPerfil(req: Request, res: Response) {
        const perfil = await chessComService.buscarPerfil(String(req.params.username));
        res.status(200).json(perfil);
    }
}
