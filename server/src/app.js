const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const cors = require("cors");
const connectDB = require("./config/db");

const dotenvPath = path.join(__dirname, "..", ".env");
dotenv.config({ path: dotenvPath });

connectDB();

const app = express();

// CORS configurado corretamente
app.use(cors({
  origin: [
    'https://sistema-gerenciamento-espacos-git-main-tulio1057s-projects.vercel.app',
    'http://localhost:3000',
    'http://localhost:5173', // caso use Vite
    'https://*.vercel.app' 
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

const espacoRoutes = require("./routes/espacoRoutes");
const reservaRoutes = require("./routes/reservaRoutes");
const usuarioRoutes = require("./routes/usuarioRoutes");

app.get("/", (req, res) => {
  res.json({ 
    mensagem: "API de Gerenciamento de Espaços está rodando...",
    versao: "1.0.0"
  });
});

// Rotas da API
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/espacos", espacoRoutes);
app.use("/api/reservas", reservaRoutes);

// Middleware de erro global (adicione isso)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    mensagem: "Erro interno do servidor",
    erro: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Ambiente: ${process.env.NODE_ENV || 'development'}`);
});