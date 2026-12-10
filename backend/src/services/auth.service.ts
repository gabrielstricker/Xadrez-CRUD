import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";
import { prisma } from "../prisma/client.js";
import { AppError } from "../errors/AppError.js";
import { CadastroDTO, LoginDTO } from "../schemas/auth.schema.js";

export class AuthService {

    async cadastrar(dados: CadastroDTO) {
        // Requisito 7: o e-mail precisa ser único na base
        const emailExiste = await prisma.usuario.findUnique({ where: { email: dados.email } });
        if (emailExiste) {
            throw new AppError("Já existe um usuário com este e-mail", 409);
        }

        const usuarioExiste = await prisma.usuario.findUnique({ where: { usuario: dados.usuario } });
        if (usuarioExiste) {
            throw new AppError("Nome de usuário já está em uso", 409);
        }

        // Nunca salvar a senha pura: guardamos só o hash
        const senhaHash = await bcrypt.hash(dados.senha, 10);

        const novo = await prisma.usuario.create({
            data: { usuario: dados.usuario, email: dados.email, senha: senhaHash },
        });

        return { id: novo.id, usuario: novo.usuario, email: novo.email };
    }

    async login(dados: LoginDTO) {
        const usuario = await prisma.usuario.findUnique({ where: { usuario: dados.usuario } });

        // Mesma mensagem nos dois casos para não revelar se o usuário existe
        if (!usuario) {
            throw new AppError("Usuário ou senha inválidos", 401);
        }

        const senhaCorreta = await bcrypt.compare(dados.senha, usuario.senha);
        if (!senhaCorreta) {
            throw new AppError("Usuário ou senha inválidos", 401);
        }

        const payload = { id: usuario.id, usuario: usuario.usuario, email: usuario.email };
        const token = jwt.sign(payload, process.env.JWT_SECRET as string, {
            expiresIn: (process.env.JWT_EXPIRES_IN ?? "2h") as SignOptions["expiresIn"],
        });

        return { token, usuario: payload };
    }
}
