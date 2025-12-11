const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const cors = require("cors");
const connectDB = require("./config/db");

const dotenvPath = path.join(__dirname, "..", ".env");
dotenv.config({ path: dotenvPath });

connectDB();

const app = express();

app.use(cors());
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

app.use("/api/usuarios", usuarioRoutes);
app.use("/api/espacos", espacoRoutes);
app.use("/api/reservas", reservaRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
