import "dotenv/config";
import { app } from "./app.js";

if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET não foi definida no .env");
}

const port: number = 3001;

app.listen(port, () => {
    console.log(`Servidor ligado na porta ${port}`);
});
