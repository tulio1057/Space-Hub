const Espaco = require("../models/Espaco");

exports.criarEspaco = async (req, res) => {
  try {
    const espaco = new Espaco(req.body);
    await espaco.save();
    res.status(201).json({
      sucesso: true,
      dados: espaco,
    });
  } catch (error) {
    res.status(400).json({
      sucesso: false,
      erro: error.message,
    });
  }
};

exports.listarEspacos = async (req, res) => {
  try {
    const espacos = await Espaco.find();
    res.status(200).json({
      sucesso: true,
      contagem: espacos.length,
      dados: espacos,
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      erro: "Erro ao buscar os espaços.",
    });
  }
};

exports.atualizarEspaco = async (req, res) => {
  try {
    const espaco = await Espaco.findById(req.params.id);

    if (!espaco) {
      return res.status(404).json({
        sucesso: false,
        erro: "Espaço não encontrado.",
      });
    }

    const espacoAtualizado = await Espaco.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      sucesso: true,
      dados: espacoAtualizado,
    });
  } catch (error) {
    res.status(400).json({
      sucesso: false,
      erro: error.message,
    });
  }
};

exports.deletarEspaco = async (req, res) => {
  try {
    const espaco = await Espaco.findByIdAndDelete(req.params.id);

    if (!espaco) {
      return res.status(404).json({
        sucesso: false,
        erro: "Espaço não encontrado.",
      });
    }

    res.status(200).json({
      sucesso: true,
      mensagem: "Espaço deletado com sucesso.",
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      erro: "Erro ao deletar o espaço.",
    });
  }
};