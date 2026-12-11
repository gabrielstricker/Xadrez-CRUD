import { AppError } from "../errors/AppError.js";

// API pública do Chess.com (requisito 10 - API externa)
// Documentação: https://www.chess.com/news/view/published-data-api
const BASE_URL = "https://api.chess.com/pub";
const HEADERS = { "User-Agent": "Xadrez-CRUD (projeto academico UNIFEI)" };

type Rating = { last?: { rating: number }; best?: { rating: number } };

export class ChessComService {

    async buscarPerfil(username: string) {
        const nome = username.trim().toLowerCase();

        // As duas requisições são independentes, então rodam em paralelo
        let respPerfil: Response;
        let respStats: Response;
        try {
            [respPerfil, respStats] = await Promise.all([
                fetch(`${BASE_URL}/player/${encodeURIComponent(nome)}`, { headers: HEADERS }),
                fetch(`${BASE_URL}/player/${encodeURIComponent(nome)}/stats`, { headers: HEADERS }),
            ]);
        } catch {
            throw new AppError("Não foi possível conectar ao Chess.com", 502);
        }

        if (respPerfil.status === 404) {
            throw new AppError("Jogador não encontrado no Chess.com", 404);
        }
        if (!respPerfil.ok) {
            throw new AppError("Falha ao consultar o Chess.com", 502);
        }

        const perfil = await respPerfil.json();
        const stats = respStats.ok ? await respStats.json() : {};

        const rating = (modo: string) => {
            const r = stats[modo] as Rating | undefined;
            return r?.last?.rating ?? null;
        };

        return {
            username: perfil.username,
            nome: perfil.name ?? perfil.username,
            titulo: perfil.title ?? null,
            // "https://api.chess.com/pub/country/US" -> "US"
            pais: typeof perfil.country === "string" ? perfil.country.split("/").pop() : null,
            avatar: perfil.avatar ?? null,
            url: perfil.url,
            seguidores: perfil.followers ?? 0,
            ratings: {
                rapid: rating("chess_rapid"),
                blitz: rating("chess_blitz"),
                bullet: rating("chess_bullet"),
                fide: stats.fide ?? null,
            },
        };
    }
}
