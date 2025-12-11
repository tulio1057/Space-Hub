const express = require("express");
const {
  criarReserva,
  listarReservas,
  buscarReservaPorId,
  atualizarReserva,
  deletarReserva,
  buscarReservasPorUsuario,
  buscarReservasPorEspaco,
} = require("../controllers/reservaController");

const router = express.Router();

// Rotas principais
router.route("/")
  .get(listarReservas)      // GET /api/reservas - Lista todas
  .post(criarReserva);      // POST /api/reservas - Cria nova

// Rotas com ID
router.route("/:id")
  .get(buscarReservaPorId)    // GET /api/reservas/:id
  .put(atualizarReserva)      // PUT /api/reservas/:id
  .delete(deletarReserva);    // DELETE /api/reservas/:id

// Rotas específicas
router.get("/usuario/:usuarioId", buscarReservasPorUsuario);  // GET /api/reservas/usuario/:usuarioId
router.get("/espaco/:espacoId", buscarReservasPorEspaco);     // GET /api/reservas/espaco/:espacoId

module.exports = router;