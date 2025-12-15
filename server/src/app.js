const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const cors = require("cors");
const connectDB = require("./config/db");

const dotenvPath = path.join(__dirname, "..", ".env");
dotenv.config({ path: dotenvPath });

connectDB();

const app = express();

const corsOptions = {
  origin: function (origin, callback) {
    // Lista de origens permitidas
    const allowedOrigins = [
      'https://sistema-gerenciamento-espacos-git-main-tulio1057s-projects.vercel.app',
      'http://localhost:3000',
      'http://localhost:5173',
      'http://localhost:5174'
    ];
    
    // Permite requisições sem origin (como Postman, ou requisições do servidor)
    if (!origin) return callback(null, true);
    
    // Verifica se a origem termina com .vercel.app (permite qualquer deploy da Vercel)
    if (origin.endsWith('.vercel.app')) {
      return callback(null, true);
    }
    
    // Verifica se a origem está na lista de permitidas
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      console.log('❌ Origem bloqueada pelo CORS:', origin);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
  exposedHeaders: ['Content-Range', 'X-Content-Range'],
  maxAge: 86400, // 24 horas
  optionsSuccessStatus: 200
};

// Aplica o CORS
app.use(cors(corsOptions));

// Middleware para adicionar headers manualmente 
app.use((req, res, next) => {
  const origin = req.headers.origin;
  
  if (origin && (origin.endsWith('.vercel.app') || 
      origin.includes('localhost') || 
      origin.includes('127.0.0.1'))) {
    res.header('Access-Control-Allow-Origin', origin);
    res.header('Access-Control-Allow-Credentials', 'true');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS, PATCH');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With, Accept');
  }
  
  // Responde a requisições OPTIONS (preflight)
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  next();
});

app.use(express.json());

const espacoRoutes = require("./routes/espacoRoutes");
const reservaRoutes = require("./routes/reservaRoutes");
const usuarioRoutes = require("./routes/usuarioRoutes");

app.get("/", (req, res) => {
  res.json({ 
    mensagem: "API de Gerenciamento de Espaços está rodando...",
    versao: "1.0.0",
    cors: "habilitado"
  });
});

app.use("/api/usuarios", usuarioRoutes);
app.use("/api/espacos", espacoRoutes);
app.use("/api/reservas", reservaRoutes);

// Middleware de erro
app.use((err, req, res, next) => {
  console.error('❌ Erro:', err.stack);
  res.status(500).json({ 
    erro: "Erro interno do servidor",
    detalhes: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Servidor rodando na porta ${PORT}`);
  console.log(`🌍 Ambiente: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔐 CORS habilitado para Vercel e localhost`);
});