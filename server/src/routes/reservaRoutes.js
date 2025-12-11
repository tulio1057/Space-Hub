const express = require("express");
const {
  criarReserva,
  listarReservas,
} = require("../controllers/reservaController");

const router = express.Router();

router.route("/").get(listarReservas).post(criarReserva);

module.exports = router;
