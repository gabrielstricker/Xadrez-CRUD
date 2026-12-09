// Erro "conhecido" da aplicação: carrega o status HTTP que deve ser devolvido.
export class AppError extends Error {
    statusCode: number;

    constructor(mensagem: string, statusCode = 400) {
        super(mensagem);
        this.statusCode = statusCode;
    }
}
