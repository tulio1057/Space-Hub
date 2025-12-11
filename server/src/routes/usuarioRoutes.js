const express = require("express");
const {
  registrarUsuario,
  loginUsuario,
} = require("../controllers/usuarioController");

const {
  listarUsuarios,
  atualizarUsuario,
  deletarUsuario,
} = require("../controllers/adminController");
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

// Rotas públicas
router.post("/register", registrarUsuario);
router.post("/login", loginUsuario);

// Rotas protegidas para admin
router.get("/", protect, admin, listarUsuarios);
router.put("/:id", protect, admin, atualizarUsuario);
router.delete("/:id", protect, admin, deletarUsuario);

module.exports = router;