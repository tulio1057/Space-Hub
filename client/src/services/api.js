import axios from "axios";

// Utiliza a variável de ambiente configurada no .env
const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
});

// Opcional: Interceptor para adicionar o token JWT em todas as requisições
api.interceptors.request.use(
  (config) => {
    // Obter o token do localStorage
    const user = JSON.parse(localStorage.getItem("usuario"));
    const token = user ? user.token : null;

    if (token) {
      // Define o cabeçalho de Autorização para rotas protegidas
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
