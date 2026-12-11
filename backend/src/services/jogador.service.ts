import { prisma } from "../prisma/client.js";
import { AppError } from "../errors/AppError.js";
import { JogadorDTO } from "../schemas/jogador.schema.js";

export class JogadorService {

    async create(dados: JogadorDTO) {
        return await prisma.jogador.create({
            data: dados,
        });
    }

    async delete(id: number) {
        await this.findById(id); // lança 404 se não existir
        await prisma.jogador.delete({
            where: { id },
        });
    }

    // busca opcional por nome (parte da string), vinda de ?busca=
    async findAll(busca?: string) {
        return await prisma.jogador.findMany({
            where: busca ? { nome: { contains: busca } } : undefined,
            orderBy: { rating: "desc" },
        });
    }

    async findById(id: number) {
        const jogador = await prisma.jogador.findUnique({
            where: { id },
        });

        if (!jogador) {
            throw new AppError("Jogador não encontrado", 404);
        }

        return jogador;
    }

    async update(id: number, dados: JogadorDTO) {
        await this.findById(id);
        return await prisma.jogador.update({
            where: { id },
            data: dados,
        });
    }
}
