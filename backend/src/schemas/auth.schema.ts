import { z } from "zod";

// Mesmas regras que o frontend usa (requisito 2.c)
export const cadastroSchema = z
    .object({
        usuario: z.string().trim().min(1, "Usuário é obrigatório"),
        email: z.string().trim().min(1, "E-mail é obrigatório").email("E-mail inválido"),
        senha: z.string().min(4, "A senha deve ter no mínimo 4 dígitos"),
        confirmarSenha: z.string().min(4, "A confirmação deve ter no mínimo 4 dígitos"),
    })
    .refine((dados) => dados.senha === dados.confirmarSenha, {
        message: "As senhas não conferem",
        path: ["confirmarSenha"],
    });

export const loginSchema = z.object({
    usuario: z.string().trim().min(1, "Usuário é obrigatório"),
    senha: z.string().min(4, "A senha deve ter no mínimo 4 dígitos"),
});

export type CadastroDTO = z.infer<typeof cadastroSchema>;
export type LoginDTO = z.infer<typeof loginSchema>;
