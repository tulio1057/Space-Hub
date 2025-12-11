const Reserva = require("../models/Reserva");
const Espaco = require("../models/Espaco");

// ========================================
// LISTAR TODAS AS RESERVAS (GET)
// ========================================
exports.listarReservas = async (req, res) => {
  try {
    const reservas = await Reserva.find()
      .populate("espacoId", "nome tipo localizacao capacidade recursos")
      .populate("usuarioId", "nome email")
      .sort({ inicio: 1 }); // Ordena por data de início

    res.status(200).json({
      sucesso: true,
      quantidade: reservas.length,
      dados: reservas,
    });
  } catch (error) {
    console.error("❌ Erro ao listar reservas:", error);
    res.status(500).json({
      sucesso: false,
      erro: "Erro interno do servidor ao listar reservas.",
      detalhes: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// ========================================
// CRIAR NOVA RESERVA (POST)
// ========================================
exports.criarReserva = async (req, res) => {
  const { espacoId, usuarioId, inicio, fim, proposito } = req.body;

  // Validação: verificar campos obrigatórios
  if (!espacoId || !usuarioId || !inicio || !fim || !proposito) {
    return res.status(400).json({
      sucesso: false,
      message: "Todos os campos são obrigatórios (espacoId, usuarioId, inicio, fim, proposito).",
    });
  }

  // Validação: data de início deve ser anterior à data de fim
  if (new Date(inicio) >= new Date(fim)) {
    return res.status(400).json({
      sucesso: false,
      message: "A data/hora de início deve ser anterior à data/hora de fim.",
    });
  }

  try {
    // Verificar se espaço existe
    const espaco = await Espaco.findById(espacoId);
    if (!espaco) {
      return res.status(404).json({
        sucesso: false,
        message: "Espaço não encontrado.",
      });
    }

    // Verificar se espaço está disponível
    if (espaco.disponivel === false) {
      return res.status(400).json({
        sucesso: false,
        message: "Espaço indisponível para reserva.",
      });
    }

    // Verificar conflitos de horário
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
        message: "Conflito de Horário: Este espaço já está reservado no período solicitado.",
        conflitos: conflitos.map(c => ({
          inicio: c.inicio,
          fim: c.fim,
          proposito: c.proposito
        }))
      });
    }

    // Criar e salvar reserva
    const reserva = new Reserva({
      espacoId,
      usuarioId,
      inicio: new Date(inicio),
      fim: new Date(fim),
      proposito,
      status: "confirmada"
    });

    await reserva.save();

    // Buscar reserva completa com populate
    const reservaCompleta = await Reserva.findById(reserva._id)
      .populate("espacoId", "nome tipo localizacao capacidade recursos")
      .populate("usuarioId", "nome email");

    res.status(201).json({
      sucesso: true,
      message: "Reserva criada com sucesso.",
      dados: reservaCompleta,
    });
  } catch (error) {
    console.error("❌ Erro ao criar reserva:", error);
    res.status(500).json({
      sucesso: false,
      message: "Erro interno do servidor ao criar a reserva.",
      detalhes: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// ========================================
// BUSCAR RESERVA POR ID (GET)
// ========================================
exports.buscarReservaPorId = async (req, res) => {
  try {
    const reserva = await Reserva.findById(req.params.id)
      .populate("espacoId", "nome tipo localizacao capacidade")
      .populate("usuarioId", "nome email");

    if (!reserva) {
      return res.status(404).json({
        sucesso: false,
        message: "Reserva não encontrada.",
      });
    }

    res.status(200).json({
      sucesso: true,
      dados: reserva,
    });
  } catch (error) {
    console.error("❌ Erro ao buscar reserva:", error);
    res.status(500).json({
      sucesso: false,
      message: "Erro interno do servidor.",
      detalhes: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// ========================================
// ATUALIZAR RESERVA (PUT)
// ========================================
exports.atualizarReserva = async (req, res) => {
  const { inicio, fim, proposito, status } = req.body;

  try {
    const reserva = await Reserva.findById(req.params.id);
    
    if (!reserva) {
      return res.status(404).json({
        sucesso: false,
        message: "Reserva não encontrada.",
      });
    }

    // Validar datas se foram fornecidas
    if (inicio && fim && new Date(inicio) >= new Date(fim)) {
      return res.status(400).json({
        sucesso: false,
        message: "A data/hora de início deve ser anterior à data/hora de fim.",
      });
    }

    // Verificar conflitos se as datas foram alteradas
    if (inicio || fim) {
      const novoInicio = inicio ? new Date(inicio) : reserva.inicio;
      const novoFim = fim ? new Date(fim) : reserva.fim;

      const conflitos = await Reserva.find({
        _id: { $ne: req.params.id }, // Excluir a própria reserva
        espacoId: reserva.espacoId,
        status: "confirmada",
        $or: [
          { inicio: { $lt: novoFim }, fim: { $gt: novoInicio } },
          { inicio: { $lte: novoInicio }, fim: { $gte: novoFim } },
        ],
      });

      if (conflitos.length > 0) {
        return res.status(409).json({
          sucesso: false,
          message: "Conflito de Horário: Este espaço já está reservado no período solicitado.",
        });
      }
    }

    // Atualizar campos
    if (inicio) reserva.inicio = new Date(inicio);
    if (fim) reserva.fim = new Date(fim);
    if (proposito) reserva.proposito = proposito;
    if (status) reserva.status = status;

    await reserva.save();

    const reservaAtualizada = await Reserva.findById(reserva._id)
      .populate("espacoId", "nome tipo localizacao capacidade")
      .populate("usuarioId", "nome email");

    res.status(200).json({
      sucesso: true,
      message: "Reserva atualizada com sucesso.",
      dados: reservaAtualizada,
    });
  } catch (error) {
    console.error("❌ Erro ao atualizar reserva:", error);
    res.status(500).json({
      sucesso: false,
      message: "Erro interno do servidor.",
      detalhes: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// ========================================
// DELETAR RESERVA (DELETE)
// ========================================
exports.deletarReserva = async (req, res) => {
  try {
    const reserva = await Reserva.findByIdAndDelete(req.params.id);

    if (!reserva) {
      return res.status(404).json({
        sucesso: false,
        message: "Reserva não encontrada.",
      });
    }

    res.status(200).json({
      sucesso: true,
      message: "Reserva deletada com sucesso.",
    });
  } catch (error) {
    console.error("❌ Erro ao deletar reserva:", error);
    res.status(500).json({
      sucesso: false,
      message: "Erro interno do servidor.",
      detalhes: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// ========================================
// BUSCAR RESERVAS POR USUÁRIO
// ========================================
exports.buscarReservasPorUsuario = async (req, res) => {
  try {
    const reservas = await Reserva.find({ usuarioId: req.params.usuarioId })
      .populate("espacoId", "nome tipo localizacao capacidade")
      .sort({ inicio: -1 });

    res.status(200).json({
      sucesso: true,
      quantidade: reservas.length,
      dados: reservas,
    });
  } catch (error) {
    console.error("❌ Erro ao buscar reservas do usuário:", error);
    res.status(500).json({
      sucesso: false,
      message: "Erro interno do servidor.",
      detalhes: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// ========================================
// BUSCAR RESERVAS POR ESPAÇO
// ========================================
exports.buscarReservasPorEspaco = async (req, res) => {
  try {
    const reservas = await Reserva.find({ espacoId: req.params.espacoId })
      .populate("usuarioId", "nome email")
      .sort({ inicio: 1 });

    res.status(200).json({
      sucesso: true,
      quantidade: reservas.length,
      dados: reservas,
    });
  } catch (error) {
    console.error("❌ Erro ao buscar reservas do espaço:", error);
    res.status(500).json({
      sucesso: false,
      message: "Erro interno do servidor.",
      detalhes: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};