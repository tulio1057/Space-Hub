const mongoose = require("mongoose");

const EspacoSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: [true, "O nome do espaço é obrigatório."],
      unique: true,
      trim: true,
    },
    tipo: {
      type: String,
      required: [true, "O tipo do espaço é obrigatório."],
      enum: [
        "sala_reuniao",
        "auditorio",
        "laboratorio",
        "sala_aula",
        "escritorio",
        "sala_treinamento",
        "espaco_eventos",
        "outro",
      ],
      default: "sala_reuniao",
    },
    capacidade: {
      type: Number,
      required: [true, "A capacidade máxima é obrigatória."],
      min: [1, "A capacidade deve ser pelo menos 1 pessoa."],
    },
    descricao: {
      type: String,
      trim: true,
      maxlength: [500, "A descrição não pode exceder 500 caracteres."],
    },
    recursos: {
      type: String,
      trim: true,
    },
    localizacao: {
      type: String,
      trim: true,
    },
    disponivel: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Espaco", EspacoSchema);
