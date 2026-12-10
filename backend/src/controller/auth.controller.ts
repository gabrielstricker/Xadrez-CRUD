import { Request, Response } from "express";
import { AuthService } from "../services/auth.service.js";

const authService = new AuthService();

export class AuthController {

    async cadastrar(req: Request, res: Response) {
        const usuario = await authService.cadastrar(req.body);
        res.status(201).json(usuario);
    }

    async login(req: Request, res: Response) {
        const resultado = await authService.login(req.body);
        res.status(200).json(resultado);
    }

    // Devolve os dados de quem está logado (vem do token)
    async me(req: Request, res: Response) {
        res.status(200).json(req.usuario);
    }
}
