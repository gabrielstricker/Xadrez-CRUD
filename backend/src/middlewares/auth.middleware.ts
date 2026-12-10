import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export interface TokenPayload {
    id: number;
    usuario: string;
    email: string;
}

// Deixa o TypeScript saber que req.usuario pode existir
declare global {
    namespace Express {
        interface Request {
            usuario?: TokenPayload;
        }
    }
}

// Rota privada: exige o header  Authorization: Bearer <token>
export function authMiddleware(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ erro: "Token não informado" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET as string) as TokenPayload;
        req.usuario = payload;
        next();
    } catch {
        return res.status(401).json({ erro: "Token inválido ou expirado" });
    }
}
