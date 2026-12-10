import { NextFunction, Request, Response } from "express";
import { ZodType } from "zod";

// Recebe um schema do Zod e valida o req.body antes de chegar no controller.
// Se inválido, devolve 400 com a lista de erros por campo.
export function validate(schema: ZodType) {
    return (req: Request, res: Response, next: NextFunction) => {
        const resultado = schema.safeParse(req.body);

        if (!resultado.success) {
            const erros = resultado.error.issues.map((issue) => ({
                campo: issue.path.join("."),
                mensagem: issue.message,
            }));
            return res.status(400).json({ erro: "Dados inválidos", detalhes: erros });
        }

        req.body = resultado.data; // dados já convertidos/limpos pelo Zod
        next();
    };
}
