import { z } from 'zod'

export const TITULOS = ['GM', 'IM', 'FM', 'CM', 'WGM', 'WIM', 'WFM', 'WCM', 'Sem título'] as const

export const jogadorSchema = z.object({
  nome: z.string().trim().min(1, 'Informe o nome'),
  pais: z.string().trim().min(1, 'Informe o país'),
  titulo: z.enum(TITULOS, { message: 'Escolha um título' }),
  rating: z.string().trim().min(1, 'Informe o rating').pipe(z.coerce.number<string>({ message: 'Rating deve ser um número' }).int('Rating deve ser inteiro').min(0, 'Mínimo 0').max(3500, 'Máximo 3500')),
  imagem: z.string().trim().min(1, 'Informe a URL da imagem').url('URL inválida'),
  chessComUsername: z.string().trim().optional(),
})
