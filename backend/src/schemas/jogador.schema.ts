import { z } from "zod";

export const TITULOS = ["GM", "IM", "FM", "CM", "WGM", "WIM", "WFM", "WCM", "Sem título"] as const;

export const jogadorSchema = z.object({
    nome: z.string().trim().min(1, "Nome é obrigatório"),
    pais: z.string().trim().min(1, "País é obrigatório"),
    titulo: z.enum(TITULOS, { message: "Título inválido" }),
    // coerce: aceita "2850" (string do form) e converte para número
    rating: z.coerce.number().int("Rating deve ser inteiro").min(0, "Rating mínimo é 0").max(3500, "Rating máximo é 3500"),
    imagem: z.string().trim().url("Informe a URL de uma imagem"),
    chessComUsername: z.string().trim().optional().nullable()
        .transform((v) => (v ? v : null)),
});

export type JogadorDTO = z.infer<typeof jogadorSchema>;
