import React, { useState, useEffect } from "react";
import api from "../../services/api";
import styled from "styled-components";
import useAuth from "../../hooks/useAuth";
import moment from "moment";

const ReservaFormContainer = styled.div`
  padding: 20px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const ReservaForm = ({ initialDates = {}, onReservaSuccess }) => {
  const { user, isAuthenticated } = useAuth(); 
  const [espacos, setEspacos] = useState([]);
  const [formData, setFormData] = useState({
    espacoId: "",
    inicio:
      initialDates.start || moment().format("YYYY-MM-DDTHH:mm"),
    fim:
      initialDates.end ||
      moment().add(1, "hour").format("YYYY-MM-DDTHH:mm"),
    proposito: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchEspacosDisponiveis = async () => {
      try {
        const res = await api.get("/espacos");

        if (isMounted) {
          setEspacos(res.data.dados || res.data);
          if (res.data.dados?.length > 0 || res.data?.length > 0) {
            const espacosList = res.data.dados || res.data;
            setFormData((prev) => ({
              ...prev,
              espacoId: espacosList[0]._id,
            }));
          }
          setLoading(false);
        }
      } catch (error) {
        console.error("Erro no fetch inicial:", error);
        if (isMounted) {
          setError("Não foi possível carregar a lista de espaços.");
          setLoading(false);
        }
      }
    };

    fetchEspacosDisponiveis();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg("");

    if (!isAuthenticated) {
      setError("Você precisa estar logado para fazer uma reserva.");
      return;
    }

    if (!user || !user._id) {
      setError("Dados do usuário não disponíveis. Faça login novamente.");
      return;
    }

    try {
      const payload = { ...formData, usuarioId: user._id };
      const res = await api.post("/reservas", payload);

      setSuccessMsg("Reserva criada com sucesso!");

      if (onReservaSuccess) {
        onReservaSuccess(res.data.dados);
      }

      setFormData((prev) => ({
        ...prev,
        inicio: moment().format("YYYY-MM-DDTHH:mm"),
        fim: moment().add(1, "hour").format("YYYY-MM-DDTHH:mm"),
        proposito: "",
      }));
    } catch (error) {
      console.error(
        "Erro ao reservar:",
        error.response?.data?.erro || error.message
      );
      setError(
        error.response?.data?.erro ||
          "Erro desconhecido ao tentar reservar."
      );
    }
  };

  if (loading)
    return (
      <ReservaFormContainer>Carregando formulário...</ReservaFormContainer>
    );

  return (
    <ReservaFormContainer>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {successMsg && <p style={{ color: "green" }}>{successMsg}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Espaço:</label>
          <select
            name="espacoId"
            value={formData.espacoId}
            onChange={handleChange}
            required
          >
            <option value="">Selecione um espaço</option>
            {espacos.map((espaco) => (
              <option key={espaco._id} value={espaco._id}>
                {espaco.nome} ({espaco.tipo})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Início:</label>
          <input
            type="datetime-local"
            name="inicio"
            value={formData.inicio}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Fim:</label>
          <input
            type="datetime-local"
            name="fim"
            value={formData.fim}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Propósito:</label>
          <textarea
            name="proposito"
            value={formData.proposito}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" disabled={!isAuthenticated}>
          Reservar
        </button>
        {!isAuthenticated && <p>Faça login para reservar.</p>}
      </form>
    </ReservaFormContainer>
  );
};

export default ReservaForm;