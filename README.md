# ♚ Xadrez CRUD

Aplicação web para cadastrar e acompanhar **jogadores de xadrez**. Depois de criar uma conta e fazer login, o(a) usuário(a) pode cadastrar, listar, buscar, editar e remover jogadores, e consultar dados ao vivo de qualquer perfil do **Chess.com** (ratings de rapid, blitz e bullet, título, país e avatar). No cadastro de um jogador, os dados podem ser importados direto do Chess.com.

Projeto final da disciplina **XDES03 – Programação Web** (UNIFEI).

## Tecnologias

| Camada | Tecnologias |
|---|---|
| Frontend | React 19, Vite, TypeScript, React Router, Zod, CSS puro (Flexbox + Grid) |
| Backend | Node.js, Express 5, TypeScript, Prisma 7, SQLite |
| Autenticação | JSON Web Token (`jsonwebtoken`) e hash de senha com `bcryptjs` |
| Validação | Zod no frontend **e** no backend (mesmas regras) |
| API externa | [API pública do Chess.com](https://www.chess.com/news/view/published-data-api) |

## Como os requisitos foram atendidos

| Requisito | Onde está |
|---|---|
| Login (usuário/senha) e cadastro (usuário/senha/confirmação/e-mail) | `frontend/src/pages/Login.tsx`, `Cadastro.tsx` |
| Validações: campo vazio, e-mail válido, senha ≥ 4 dígitos (Zod) | `frontend/src/schemas/auth.schema.ts`, `backend/src/schemas/auth.schema.ts` |
| Rotas privadas com JWT | `frontend/src/components/PrivateRoute.tsx`, `backend/src/middlewares/auth.middleware.ts` |
| CRUD completo de jogadores | `backend/src/services/jogador.service.ts`, `frontend/src/pages/Jogadores.tsx`, `JogadorForm.tsx` |
| E-mail único | `backend/prisma/schema.prisma` (`@unique`) e `backend/src/services/auth.service.ts` (409) |
| API externa | `backend/src/services/chesscom.service.ts`, `frontend/src/pages/ChessCom.tsx` |

## Arquitetura

```
Navegador (React)  ──fetch + "Authorization: Bearer <token>"──▶  Express
                                                               │
            routes ─▶ middlewares (auth, validate) ─▶ controller ─▶ service ─▶ Prisma ─▶ SQLite
                                                                         └─▶ API do Chess.com
```

## Como rodar

Pré-requisitos: Node.js 22+ e npm.

### 1. Backend (porta 3001)

```bash
cd backend
npm install
cp .env.example .env          # no Windows: copy .env.example .env
npx prisma db push            # cria o banco SQLite com as tabelas Usuario e Jogador
npx prisma generate           # gera o Prisma Client em src/generated
npm run dev
```

O `.env` precisa ter:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="troque-por-um-segredo-grande"
JWT_EXPIRES_IN="2h"
```

Para ver o banco: `npm run prisma:studio`. Para testar a API sem o frontend: abra `backend/api.http` com a extensão REST Client do VS Code.

### 2. Frontend (porta 5173)

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

Acesse http://localhost:5173.

## Endpoints

| Método | Rota | Protegida | Descrição |
|---|---|---|---|
| POST | `/auth/cadastro` | não | Cria usuário (409 se e-mail ou usuário já existe) |
| POST | `/auth/login` | não | Devolve `{ token, usuario }` |
| GET | `/auth/me` | sim | Dados do usuário logado |
| GET | `/jogadores?busca=` | sim | Lista (ordenada por rating), com busca por nome |
| GET | `/jogadores/:id` | sim | Busca um jogador |
| POST | `/jogadores` | sim | Cria jogador |
| PUT | `/jogadores/:id` | sim | Atualiza jogador |
| DELETE | `/jogadores/:id` | sim | Remove jogador |
| GET | `/chesscom/:username` | sim | Perfil + ratings no Chess.com |

## Screenshots

| Login (validação) | Cadastro (validação) |
|---|---|
| ![Login](docs/screenshots/01-login-validacao.png) | ![Cadastro](docs/screenshots/02-cadastro-validacao.png) |

| Lista de jogadores | Formulário |
|---|---|
| ![Lista](docs/screenshots/03-lista.png) | ![Formulário](docs/screenshots/04-form-validacao.png) |

| Detalhe + dados do Chess.com | Busca no Chess.com |
|---|---|
| ![Detalhe](docs/screenshots/06-detalhe.png) | ![Chess.com](docs/screenshots/07-chesscom.png) |

