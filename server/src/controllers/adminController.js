const Usuario = require("../models/Usuario");

exports.listarUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.find().select("-senha");

    res.status(200).json({
      sucesso: true,
      contagem: usuarios.length,
      dados: usuarios,
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      erro: "Erro ao buscar os usuários.",
    });
  }
};

exports.atualizarUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.params.id);

    if (!usuario) {
      return res.status(404).json({
        sucesso: false,
        erro: "Usuário não encontrado.",
      });
    }

    // Não permite atualizar senha por esta rota
    const { senha, ...dadosAtualizados } = req.body;

    const usuarioAtualizado = await Usuario.findByIdAndUpdate(
      req.params.id,
      dadosAtualizados,
      {
        new: true,
        runValidators: true,
      }
    ).select("-senha");

    res.status(200).json({
      sucesso: true,
      dados: usuarioAtualizado,
    });
  } catch (error) {
    res.status(400).json({
      sucesso: false,
      erro: error.message,
    });
  }
};

exports.deletarUsuario = async (req, res) => {
  try {
    // Verifica se está tentando deletar a si mesmo
    if (req.usuario._id.toString() === req.params.id) {
      return res.status(400).json({
        sucesso: false,
        erro: "Você não pode deletar sua própria conta.",
      });
    }

    const usuario = await Usuario.findByIdAndDelete(req.params.id);

    if (!usuario) {
      return res.status(404).json({
        sucesso: false,
        erro: "Usuário não encontrado.",
      });
    }

    res.status(200).json({
      sucesso: true,
      mensagem: "Usuário deletado com sucesso.",
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      erro: "Erro ao deletar o usuário.",
    });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsuarios = await Usuario.countDocuments();
    const totalAdmins = await Usuario.countDocuments({ role: "admin" });

    // Você precisará importar os modelos Espaco e Reserva
    const Espaco = require("../models/Espaco");
    const Reserva = require("../models/Reserva");

    const totalEspacos = await Espaco.countDocuments();
    const totalReservas = await Reserva.countDocuments();
    const reservasHoje = await Reserva.countDocuments({
      inicio: {
        $gte: new Date(new Date().setHours(0, 0, 0, 0)),
        $lt: new Date(new Date().setHours(23, 59, 59, 999)),
      },
    });

    res.status(200).json({
      sucesso: true,
      dados: {
        totalUsuarios,
        totalAdmins,
        totalEspacos,
        totalReservas,
        reservasHoje,
        ocupacaoMedia: 85, // Exemplo - você pode calcular isso
      },
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      erro: "Erro ao buscar estatísticas.",
    });
  }
};
