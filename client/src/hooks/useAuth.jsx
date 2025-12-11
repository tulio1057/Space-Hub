import { useState, useEffect, createContext, useContext } from "react";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = () => {
      const storedUser = localStorage.getItem("usuario");
      if (storedUser) {
        try {
          const loggedUser = JSON.parse(storedUser);
          setUser(loggedUser);
          if (loggedUser.token) {
            api.defaults.headers.common["Authorization"] = `Bearer ${loggedUser.token}`;
          }
        } catch (error) {
          console.error("Erro ao carregar usuário do localStorage:", error);
          localStorage.removeItem("usuario");
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email, senha) => {
    try {
      // CORRIGIDO: Adicionado /api/ antes
      const res = await api.post("/api/usuarios/login", { email, senha });
      const loggedUser = res.data;
      
      setUser(loggedUser);
      localStorage.setItem("usuario", JSON.stringify(loggedUser));
      
      if (loggedUser.token) {
        api.defaults.headers.common["Authorization"] = `Bearer ${loggedUser.token}`;
      }
      
      return loggedUser;
    } catch (error) {
      console.error("Erro de Login:", error.response?.data?.erro || error.message);
      throw new Error(error.response?.data?.erro || "Falha ao fazer login.");
    }
  };

  const register = async (nome, email, senha) => {
    try {
      // CORRIGIDO: Adicionado /api/ antes
      const res = await api.post("/api/usuarios/register", { nome, email, senha });
      const registeredUser = res.data;
      
      setUser(registeredUser);
      localStorage.setItem("usuario", JSON.stringify(registeredUser));
      
      if (registeredUser.token) {
        api.defaults.headers.common["Authorization"] = `Bearer ${registeredUser.token}`;
      }
      
      return registeredUser;
    } catch (error) {
      console.error("Erro de Registro:", error.response?.data?.erro || error.message);
      throw new Error(error.response?.data?.erro || "Falha ao registrar usuário.");
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("usuario");
    delete api.defaults.headers.common["Authorization"];
  };

  const isAuthenticated = !!user;
  const isAdmin = isAuthenticated && user?.role === "admin";

  // Removido o return null para loading - isso estava bloqueando a renderização
  // Em vez disso, mostra um loader ou nada
  if (loading) {
    return <div>Carregando...</div>; // Ou null se preferir
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isAdmin,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }
  
  return context;
};

export default useAuth;