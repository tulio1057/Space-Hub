const Reserva = require("../models/Reserva");
const Espaco = require("../models/Espaco");

exports.criarReserva = async (req, res) => {
  const { espacoId, usuarioId, inicio, fim } = req.body;

  if (new Date(inicio) >= new Date(fim)) {
    return res.status(400).json({
      sucesso: false,
      erro: "A data/hora de início deve ser anterior à data/hora de fim.",
    });
  }

  try {
    const espaco = await Espaco.findById(espacoId);
    if (!espaco || !espaco.disponivel) {
      return res.status(404).json({
        sucesso: false,
        erro: "Espaço não encontrado ou indisponível para reserva.",
      });
    }

    const conflitos = await Reserva.find({
      espacoId: espacoId,
      status: "confirmada",
      $or: [
        { inicio: { $lt: new Date(fim) }, fim: { $gt: new Date(inicio) } },
        { inicio: { $lte: new Date(inicio) }, fim: { $gte: new Date(fim) } },
      ],
    });

    if (conflitos.length > 0) {
      return res.status(409).json({
        sucesso: false,
        erro:
          "Conflito de Horário: Este espaço já está reservado no período solicitado.",
      });
    }

    const reserva = new Reserva(req.body);
    await reserva.save();

    await reserva
      .populate("espacoId", "nome tipo")
      .populate("usuarioId", "nome email");

    res.status(201).json({
      sucesso: true,
      mensagem: "Reserva criada com sucesso.",
      dados: reserva,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      sucesso: false,
      erro: "Erro interno do servidor ao criar a reserva.",
    });
  }
};

exports.listarReservas = async (req, res) => {
  try {
    const reservas = await Reserva.find()
      .populate("espacoId", "nome tipo")
      .populate("usuarioId", "nome email");

    res.status(200).json({
      sucesso: true,
      contagem: reservas.length,
      dados: reservas,
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      erro: "Erro ao buscar as reservas.",
    });
  }
};