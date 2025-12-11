const express = require("express");
const {
  registrarUsuario,
  loginUsuario,
} = require("../controllers/usuarioController");

const router = express.Router();

router.post("/register", registrarUsuario);
router.post("/login", loginUsuario);

module.exports = router;
