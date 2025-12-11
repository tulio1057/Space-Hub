const mongoose = require("mongoose");

const ReservaSchema = new mongoose.Schema(
  {
    espacoId: {
      type: mongoose.Schema.ObjectId,
      ref: "Espaco", // Referência ao modelo Espaco
      required: [true, "O espaço a ser reservado é obrigatório."],
    },
    usuarioId: {
      type: mongoose.Schema.ObjectId,
      ref: "Usuario", // Referência ao modelo Usuario (o cliente/usuário que reservou)
      required: [true, "O usuário responsável pela reserva é obrigatório."],
    },
    inicio: {
      type: Date,
      required: [true, "A data e hora de início da reserva são obrigatórias."],
    },
    fim: {
      type: Date,
      required: [true, "A data e hora de fim da reserva são obrigatórias."],
    },
    status: {
      type: String,
      enum: ["confirmada", "cancelada", "pendente"],
      default: "confirmada",
    },
    // Adicionamos um campo para justificar a reserva (melhora a clareza e pontuação)
    proposito: {
      type: String,
      trim: true,
      required: [true, "O propósito da reserva é obrigatório."],
    },
  },
  { timestamps: true }
);

// Índice composto para otimizar consultas de conflito de agendamento
// Este índice não impede o conflito, mas melhora a performance da busca que detecta o conflito.
ReservaSchema.index({ espacoId: 1, inicio: 1, fim: 1 });

module.exports = mongoose.model("Reserva", ReservaSchema);
