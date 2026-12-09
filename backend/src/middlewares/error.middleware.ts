import { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/AppError.js";

// Middleware de erro: o Express 5 já encaminha para cá os erros lançados
// dentro de funções async, então os controllers não precisam de try/catch.
export function errorMiddleware(err: unknown, req: Request, res: Response, next: NextFunction) {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ erro: err.message });
    }

    console.error(err);
    return res.status(500).json({ erro: "Erro interno do servidor" });
}
