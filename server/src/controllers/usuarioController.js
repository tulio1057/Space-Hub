const Usuario = require("../models/Usuario");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

exports.registrarUsuario = async (req, res) => {
  const { nome, email, senha, role } = req.body;

  try {
    const usuarioExiste = await Usuario.findOne({ email });

    if (usuarioExiste) {
      return res.status(400).json({
        erro: "Usuário já registrado com este e-mail.",
      });
    }

    const contagemUsuarios = await Usuario.countDocuments({});
    const finalRole = contagemUsuarios === 0 ? "admin" : role || "cliente";

    const usuario = await Usuario.create({
      nome,
      email,
      senha,
      role: finalRole,
    });

    if (usuario) {
      res.status(201).json({
        _id: usuario._id,
        nome: usuario.nome,
        email: usuario.email,
        role: usuario.role,
        token: generateToken(usuario._id),
      });
    } else {
      res.status(400).json({
        erro: "Dados de usuário inválidos.",
      });
    }
  } catch (error) {
    res.status(500).json({
      erro: error.message,
    });
  }
};

exports.loginUsuario = async (req, res) => {
  const { email, senha } = req.body;

  try {
    const usuario = await Usuario.findOne({ email }).select("+senha");

    if (usuario && (await bcrypt.compare(senha, usuario.senha))) {
      res.json({
        _id: usuario._id,
        nome: usuario.nome,
        email: usuario.email,
        role: usuario.role,
        token: generateToken(usuario._id),
      });
    } else {
      res.status(401).json({
        erro: "E-mail ou senha inválidos.",
      });
    }
  } catch (error) {
    res.status(500).json({
      erro: error.message,
    });
  }
};
