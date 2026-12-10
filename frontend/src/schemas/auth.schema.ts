import { z } from 'zod'

// Requisito 2.c: campo vazio, e-mail válido, senha com no mínimo 4 dígitos
export const loginSchema = z.object({
  usuario: z.string().trim().min(1, 'Informe o usuário'),
  senha: z.string().min(1, 'Informe a senha').min(4, 'A senha deve ter no mínimo 4 dígitos'),
})

export const cadastroSchema = z
  .object({
    usuario: z.string().trim().min(1, 'Informe o usuário'),
    email: z.string().trim().min(1, 'Informe o e-mail').email('E-mail inválido'),
    senha: z.string().min(1, 'Informe a senha').min(4, 'A senha deve ter no mínimo 4 dígitos'),
    confirmarSenha: z.string().min(1, 'Confirme a senha').min(4, 'A confirmação deve ter no mínimo 4 dígitos'),
  })
  .refine((d) => d.senha === d.confirmarSenha, {
    message: 'As senhas não conferem',
    path: ['confirmarSenha'],
  })

// Converte os erros do Zod em { campo: mensagem } para mostrar embaixo de cada input
export function errosPorCampo(erro: z.ZodError): Record<string, string> {
  const erros: Record<string, string> = {}
  for (const issue of erro.issues) {
    const campo = String(issue.path[0])
    if (!erros[campo]) erros[campo] = issue.message
  }
  return erros
}
