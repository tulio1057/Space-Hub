const express = require("express");
const {
  listarEspacos,
  criarEspaco,
  atualizarEspaco,
  deletarEspaco,
} = require("../controllers/espacoController");
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").get(listarEspacos).post(protect, admin, criarEspaco);

router
  .route("/:id")
  .put(protect, admin, atualizarEspaco)
  .delete(protect, admin, deletarEspaco);

module.exports = router;
