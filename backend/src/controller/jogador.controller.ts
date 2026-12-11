import { Request, Response } from "express";
import { JogadorService } from "../services/jogador.service.js";
import { AppError } from "../errors/AppError.js";

const jogadorService = new JogadorService();

function lerId(req: Request): number {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        throw new AppError("ID inválido", 400);
    }
    return id;
}

export class JogadorController {

    async create(req: Request, res: Response) {
        const jogador = await jogadorService.create(req.body);
        res.status(201).json(jogador);
    }

    async delete(req: Request, res: Response) {
        await jogadorService.delete(lerId(req));
        res.status(204).send();
    }

    async update(req: Request, res: Response) {
        const jogador = await jogadorService.update(lerId(req), req.body);
        res.status(200).json(jogador);
    }

    async findAll(req: Request, res: Response) {
        const busca = typeof req.query.busca === "string" ? req.query.busca : undefined;
        const jogadores = await jogadorService.findAll(busca);
        res.status(200).json(jogadores);
    }

    async findById(req: Request, res: Response) {
        const jogador = await jogadorService.findById(lerId(req));
        res.status(200).json(jogador);
    }
}
