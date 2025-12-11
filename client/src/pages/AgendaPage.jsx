import React, { useState, useEffect, useMemo } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import api from "../services/api";
import styled from "styled-components";
import useAuth from "../hooks/useAuth";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  Users, 
  X, 
  Plus, 
  Filter,
  Search,
  Check,
  AlertCircle,
  User,
  Building,
  Settings,
  LogOut,
  ChevronDown
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const localizer = momentLocalizer(moment);
moment.locale('pt-br');

// ========== STYLED COMPONENTS ==========
const PageContainer = styled.div`
  min-height: 100vh;
  background: #f8fafc;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
`;

// ========== NAVBAR PROFISSIONAL ==========
const Navbar = styled.nav`
  background: white;
  border-bottom: 1px solid #e2e8f0;
  padding: 0 2rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 100;
`;

const NavContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 700;
  font-size: 1.25rem;
  color: #1e293b;
  
  svg {
    color: #667eea;
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`;

const NavButton = styled.button`
  background: transparent;
  border: none;
  color: #64748b;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s;
  
  &:hover {
    background: #f1f5f9;
    color: #334155;
  }
  
  &.active {
    background: #e0e7ff;
    color: #4f46e5;
  }
`;

const UserMenu = styled.div`
  position: relative;
`;

const UserButton = styled.button`
  background: transparent;
  border: none;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
  
  &:hover {
    background: #f1f5f9;
  }
`;

const UserAvatar = styled.div`
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
`;

const Dropdown = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  min-width: 200px;
  margin-top: 0.5rem;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  display: ${props => props.$open ? 'block' : 'none'};
`;

const DropdownItem = styled.button`
  width: 100%;
  padding: 0.75rem 1rem;
  background: transparent;
  border: none;
  text-align: left;
  color: #475569;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  transition: background 0.2s;
  
  &:hover {
    background: #f8fafc;
    color: #1e293b;
  }
  
  &.danger {
    color: #dc2626;
    
    &:hover {
      background: #fef2f2;
    }
  }
`;

// ========== HEADER COM ESTATÍSTICAS ==========
const Header = styled.header`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 3rem 2rem;
  color: white;
`;

const HeaderContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 800;
  margin: 0 0 0.5rem 0;
  background: linear-gradient(135deg, #ffffff 0%, #e0e7ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.p`
  font-size: 1.125rem;
  opacity: 0.9;
  margin: 0 0 2rem 0;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
`;

const StatCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const StatIcon = styled.div`
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  svg {
    width: 24px;
    height: 24px;
  }
`;

const StatContent = styled.div`
  flex: 1;
`;

const StatValue = styled.div`
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1;
`;

const StatLabel = styled.div`
  font-size: 0.875rem;
  opacity: 0.8;
  margin-top: 0.25rem;
`;

// ========== LAYOUT PRINCIPAL ==========
const MainContent = styled.main`
  max-width: 1400px;
  margin: -2rem auto 2rem;
  padding: 0 2rem;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 2rem;
  
  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
`;

// ========== CALENDÁRIO ESTILIZADO ==========
const CalendarContainer = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid #e2e8f0;
  
  .rbc-calendar {
    font-family: inherit;
  }
  
  .rbc-header {
    padding: 1rem;
    font-weight: 600;
    color: #475569;
    background: #f8fafc;
    border: none;
    text-transform: uppercase;
    font-size: 0.875rem;
    letter-spacing: 0.05em;
  }
  
  .rbc-today {
    background-color: #f0f9ff;
  }
  
  .rbc-event {
    border-radius: 8px;
    border: none;
    padding: 6px 10px;
    font-size: 0.875rem;
    font-weight: 500;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    transition: all 0.2s;
    
    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    }
  }
  
  .rbc-selected {
    background-color: rgba(102, 126, 234, 0.1);
  }
  
  .rbc-show-more {
    color: #667eea;
    font-weight: 500;
  }
`;

// ========== SIDEBAR DE CONTROLES ==========
const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const ControlCard = styled.div`
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
`;

const ControlHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
`;

const ControlTitle = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 2.5rem;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 0.875rem;
  color: #334155;
  background: #f8fafc url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%2394a3b8' viewBox='0 0 16 16'%3E%3Cpath d='M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z'/%3E%3C/svg%3E") no-repeat 12px center;
  transition: all 0.2s;
  
  &:focus {
    outline: none;
    border-color: #667eea;
    background-color: white;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
  
  &::placeholder {
    color: #94a3b8;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 0.875rem;
  color: #334155;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%2394a3b8' viewBox='0 0 16 16'%3E%3Cpath d='M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  background-size: 12px;
  
  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const FilterTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
`;

const FilterTag = styled.button`
  padding: 0.375rem 0.75rem;
  background: ${props => props.$active ? '#e0e7ff' : '#f1f5f9'};
  color: ${props => props.$active ? '#4f46e5' : '#64748b'};
  border: none;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: ${props => props.$active ? '#c7d2fe' : '#e2e8f0'};
  }
`;

// ========== BOTÃO DE RESERVA ==========
const ReserveButton = styled.button`
  width: 100%;
  padding: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 14px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  transition: all 0.2s;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

// ========== MODAL MODERNO ==========
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
  animation: fadeIn 0.2s ease-out;
  
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;

const ModalContainer = styled.div`
  background: white;
  border-radius: 24px;
  padding: 2.5rem;
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  animation: slideUp 0.3s ease-out;
  
  @keyframes slideUp {
    from { 
      opacity: 0;
      transform: translateY(20px);
    }
    to { 
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
`;

const ModalTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
`;

const ModalClose = styled.button`
  background: #f1f5f9;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
  
  &:hover {
    background: #e2e8f0;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const FormLabel = styled.label`
  display: block;
  font-weight: 600;
  color: #334155;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
`;

const FormInput = styled.input`
  width: 100%;
  padding: 0.875rem;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 0.875rem;
  color: #1e293b;
  transition: all 0.2s;
  background: #f8fafc;
  
  &:focus {
    outline: none;
    border-color: #667eea;
    background: white;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const FormTextarea = styled.textarea`
  width: 100%;
  padding: 0.875rem;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 0.875rem;
  color: #1e293b;
  min-height: 100px;
  resize: vertical;
  transition: all 0.2s;
  background: #f8fafc;
  font-family: inherit;
  
  &:focus {
    outline: none;
    border-color: #667eea;
    background: white;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
  
  &::placeholder {
    color: #94a3b8;
  }
`;

const FormButton = styled.button`
  width: 100%;
  padding: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const Alert = styled.div`
  padding: 1rem;
  border-radius: 12px;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  
  &.error {
    background: #fef2f2;
    border: 1px solid #fecaca;
    color: #dc2626;
  }
  
  &.success {
    background: #f0fdf4;
    border: 1px solid #bbf7d0;
    color: #16a34a;
  }
`;

// ========== COMPONENTE PRINCIPAL ==========
const AgendaPage = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  
  // ESTADOS - INICIALIZE COM ARRAYS VAZIOS
  const [espacos, setEspacos] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEspaco, setSelectedEspaco] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTipos, setSelectedTipos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalError, setModalError] = useState("");
  const [modalSuccess, setModalSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    espacoId: "",
    inicio: moment().format("YYYY-MM-DDTHH:mm"),
    fim: moment().add(1, "hour").format("YYYY-MM-DDTHH:mm"),
    proposito: "",
    participantes: "",
  });

  // VERIFICAÇÃO DE AUTENTICAÇÃO
  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  // CARREGA DADOS INICIAIS
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        const espacosResponse = await api.get("/api/espacos");
        const espacosData = espacosResponse.data.dados || espacosResponse.data;
        setEspacos(Array.isArray(espacosData) ? espacosData : []);
        
        const reservasResponse = await api.get("/api/reservas");
        const reservasData = reservasResponse.data.dados || reservasResponse.data;
        setReservas(Array.isArray(reservasData) ? reservasData : []);
        
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
        setEspacos([]);
        setReservas([]);
      } finally {
        setLoading(false);
      }
    };

    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated]);

  const reloadReservas = async () => {
    try {
      const response = await api.get("/api/reservas");
      const reservasData = response.data.dados || response.data;
      setReservas(Array.isArray(reservasData) ? reservasData : []);
    } catch (error) {
      console.error("Erro ao recarregar reservas:", error);
    }
  };

  // FILTRAGEM COM useMemo
  const filteredReservas = useMemo(() => {
    if (!Array.isArray(reservas)) return [];
    
    return reservas.filter((reserva) => {
      if (selectedEspaco !== "all" && reserva.espacoId !== selectedEspaco) {
        return false;
      }

      const espaco = espacos.find((e) => e._id === reserva.espacoId);
      if (selectedTipos.length > 0 && espaco && !selectedTipos.includes(espaco.tipo)) {
        return false;
      }

      if (searchTerm && !reserva.proposito?.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }

      return true;
    });
  }, [reservas, selectedEspaco, espacos, selectedTipos, searchTerm]);

  const events = useMemo(() => {
    if (!Array.isArray(filteredReservas)) return [];
    
    return filteredReservas.map((reserva) => {
      const espaco = espacos.find((e) => e._id === reserva.espacoId);
      return {
        title: `${espaco?.nome || "Espaço"}: ${reserva.proposito || ""}`,
        start: new Date(reserva.inicio),
        end: new Date(reserva.fim),
        resource: reserva,
        usuario: reserva.usuarioId,
        espaco,
      };
    });
  }, [filteredReservas, espacos]);

  const eventStyleGetter = (event) => {
    const espaco = espacos.find((e) => e._id === event.resource.espacoId);
    const tipo = espaco?.tipo || "default";

    const colors = {
      sala_reuniao: "#667eea",
      auditorio: "#764ba2",
      laboratorio: "#f56565",
      sala_aula: "#48bb78",
      escritorio: "#f59e0b",
      sala_treinamento: "#10b981",
      espaco_eventos: "#8b5cf6",
      outro: "#6b7280",
      default: "#a0aec0",
    };

    return {
      style: {
        backgroundColor: colors[tipo] || colors.default,
        borderRadius: "8px",
        border: "none",
        color: "white",
        padding: "6px 10px",
        fontSize: "0.75rem",
        fontWeight: "500",
      },
    };
  };

  const tiposUnicos = useMemo(() => {
    if (!Array.isArray(espacos)) return [];
    return [...new Set(espacos.map(e => e.tipo))];
  }, [espacos]);

  const toggleTipoFilter = (tipo) => {
    setSelectedTipos(prev => 
      prev.includes(tipo) ? prev.filter(t => t !== tipo) : [...prev, tipo]
    );
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateReservation = () => {
    if (!formData.espacoId) {
      setModalError("Selecione um espaço para reserva");
      return false;
    }

    const inicio = new Date(formData.inicio);
    const fim = new Date(formData.fim);

    if (inicio >= fim) {
      setModalError("A data de término deve ser posterior à data de início");
      return false;
    }

    if (fim.getTime() - inicio.getTime() > 4 * 60 * 60 * 1000) {
      setModalError("A reserva não pode exceder 4 horas");
      return false;
    }

    const conflito = reservas.some((reserva) => {
      if (reserva.espacoId !== formData.espacoId) return false;
      const reservaInicio = new Date(reserva.inicio);
      const reservaFim = new Date(reserva.fim);
      return inicio < reservaFim && fim > reservaInicio;
    });

    if (conflito) {
      setModalError("Já existe uma reserva neste horário para o espaço selecionado");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setModalError("");
    setModalSuccess("");
    
    if (!validateReservation()) return;
    
    setSubmitting(true);
    
    try {
      await api.post("/api/reservas", {
        espacoId: formData.espacoId,
        usuarioId: user?._id,
        inicio: formData.inicio,
        fim: formData.fim,
        proposito: formData.proposito,
      });

      setModalSuccess("Reserva realizada com sucesso!");
      setTimeout(() => {
        setShowModal(false);
        reloadReservas();
        setFormData({
          espacoId: "",
          inicio: moment().format("YYYY-MM-DDTHH:mm"),
          fim: moment().add(1, "hour").format("YYYY-MM-DDTHH:mm"),
          proposito: "",
          participantes: "",
        });
      }, 1500);
    } catch (error) {
      setModalError(error.response?.data?.message || "Erro ao fazer reserva");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getUserInitial = () => {
    if (!user?.nome) return "U";
    return user.nome.charAt(0).toUpperCase();
  };

  return (
    <PageContainer>
      {/* ========== NAVBAR PROFISSIONAL ========== */}
      <Navbar>
        <NavContent>
          <Logo>
            <CalendarIcon size={24} />
            SpaceManager Pro
          </Logo>
          
          <NavLinks>
            <NavButton className="active">
              <CalendarIcon size={18} />
              Agenda
            </NavButton>
            
            {isAdmin && (
              <NavButton onClick={() => navigate("/admin/espacos")}>
                <Settings size={18} />
                Administração
              </NavButton>
            )}
            
            <UserMenu>
              <UserButton onClick={() => setUserDropdownOpen(!userDropdownOpen)}>
                <UserAvatar>
                  {getUserInitial()}
                </UserAvatar>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontSize: "0.875rem", fontWeight: "600", color: "#1e293b" }}>
                    {user?.nome || "Usuário"}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "#64748b" }}>
                    {user?.role === "admin" ? "Administrador" : "Usuário"}
                  </div>
                </div>
                <ChevronDown size={16} />
              </UserButton>
              
              <Dropdown $open={userDropdownOpen}>
                <DropdownItem>
                  <User size={16} />
                  Meu Perfil
                </DropdownItem>
                <DropdownItem>
                  <Building size={16} />
                  Minhas Reservas
                </DropdownItem>
                {isAdmin && (
                  <DropdownItem onClick={() => navigate("/admin/espacos")}>
                    <Settings size={16} />
                    Painel Admin
                  </DropdownItem>
                )}
                <DropdownItem className="danger" onClick={handleLogout}>
                  <LogOut size={16} />
                  Sair
                </DropdownItem>
              </Dropdown>
            </UserMenu>
          </NavLinks>
        </NavContent>
      </Navbar>

      {/* ========== HEADER COM ESTATÍSTICAS ========== */}
      <Header>
        <HeaderContent>
          <Title>Gerenciamento de Espaços Inteligente</Title>
          <Subtitle>
            Visualize, reserve e gerencie espaços de forma eficiente e intuitiva
          </Subtitle>
          
          <StatsGrid>
            <StatCard>
              <StatIcon>
                <Building size={24} />
              </StatIcon>
              <StatContent>
                <StatValue>{espacos.length}</StatValue>
                <StatLabel>Espaços Disponíveis</StatLabel>
              </StatContent>
            </StatCard>
            
            <StatCard>
              <StatIcon>
                <CalendarIcon size={24} />
              </StatIcon>
              <StatContent>
                <StatValue>{reservas.length}</StatValue>
                <StatLabel>Reservas Ativas</StatLabel>
              </StatContent>
            </StatCard>
            
            <StatCard>
              <StatIcon>
                <Users size={24} />
              </StatIcon>
              <StatContent>
                <StatValue>
                  {espacos.reduce((sum, e) => sum + (e.capacidade || 0), 0)}
                </StatValue>
                <StatLabel>Capacidade Total</StatLabel>
              </StatContent>
            </StatCard>
            
            <StatCard>
              <StatIcon>
                <Check size={24} />
              </StatIcon>
              <StatContent>
                <StatValue>
                  {user?.reservasCount || "0"}
                </StatValue>
                <StatLabel>Minhas Reservas</StatLabel>
              </StatContent>
            </StatCard>
          </StatsGrid>
        </HeaderContent>
      </Header>

      {/* ========== CONTEÚDO PRINCIPAL ========== */}
      <MainContent>
        <ContentGrid>
          {/* CALENDÁRIO */}
          <CalendarContainer>
            {loading ? (
              <div style={{ textAlign: "center", padding: "3rem" }}>
                Carregando calendário...
              </div>
            ) : (
              <Calendar
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                style={{ height: 650 }}
                eventPropGetter={eventStyleGetter}
                messages={{
                  next: "Próximo",
                  previous: "Anterior", 
                  today: "Hoje",
                  month: "Mês",
                  week: "Semana",
                  day: "Dia",
                  agenda: "Agenda",
                  showMore: total => `+${total} mais`,
                }}
                onSelectEvent={(event) => {
                  // Mostrar detalhes da reserva quando clicada
                  alert(`Reserva: ${event.title}\nInício: ${moment(event.start).format("DD/MM/YYYY HH:mm")}\nFim: ${moment(event.end).format("DD/MM/YYYY HH:mm")}`);
                }}
              />
            )}
          </CalendarContainer>

          {/* SIDEBAR DE CONTROLES */}
          <Sidebar>
            {/* BUSCA */}
            <ControlCard>
              <ControlHeader>
                <ControlTitle>
                  <Search size={16} />
                  Buscar Reservas
                </ControlTitle>
              </ControlHeader>
              <SearchInput
                type="text"
                placeholder="Buscar por propósito, espaço..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </ControlCard>

            {/* FILTROS */}
            <ControlCard>
              <ControlHeader>
                <ControlTitle>
                  <Filter size={16} />
                  Filtros
                </ControlTitle>
              </ControlHeader>
              
              <div style={{ marginBottom: "1rem" }}>
                <div style={{ fontSize: "0.75rem", fontWeight: "600", color: "#64748b", marginBottom: "0.5rem" }}>
                  Espaço
                </div>
                <Select
                  value={selectedEspaco}
                  onChange={(e) => setSelectedEspaco(e.target.value)}
                >
                  <option value="all">Todos os Espaços</option>
                  {espacos.map((espaco) => (
                    <option key={espaco._id} value={espaco._id}>
                      {espaco.nome}
                    </option>
                  ))}
                </Select>
              </div>
              
              <div>
                <div style={{ fontSize: "0.75rem", fontWeight: "600", color: "#64748b", marginBottom: "0.5rem" }}>
                  Tipo de Espaço
                </div>
                <FilterTags>
                  {tiposUnicos.map((tipo) => (
                    <FilterTag
                      key={tipo}
                      $active={selectedTipos.includes(tipo)}
                      onClick={() => toggleTipoFilter(tipo)}
                    >
                      {tipo}
                    </FilterTag>
                  ))}
                  {selectedTipos.length > 0 && (
                    <FilterTag
                      onClick={() => setSelectedTipos([])}
                      style={{ background: "#dc2626", color: "white" }}
                    >
                      Limpar
                    </FilterTag>
                  )}
                </FilterTags>
              </div>
            </ControlCard>

            {/* BOTÃO DE NOVA RESERVA */}
            <ReserveButton 
              onClick={() => isAuthenticated ? setShowModal(true) : navigate("/login")}
              disabled={loading}
            >
              <Plus size={20} />
              Nova Reserva
            </ReserveButton>

            {/* STATUS */}
            <ControlCard>
              <ControlTitle>
                <Check size={16} />
                Status do Sistema
              </ControlTitle>
              <div style={{ marginTop: "1rem", fontSize: "0.875rem", color: "#475569" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <div style={{ width: "8px", height: "8px", background: "#10b981", borderRadius: "50%" }}></div>
                  Sistema operacional
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <div style={{ width: "8px", height: "8px", background: "#667eea", borderRadius: "50%" }}></div>
                  {filteredReservas.length} reservas filtradas
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <div style={{ width: "8px", height: "8px", background: "#f59e0b", borderRadius: "50%" }}></div>
                  {espacos.length} espaços disponíveis
                </div>
              </div>
            </ControlCard>
          </Sidebar>
        </ContentGrid>
      </MainContent>

      {/* ========== MODAL DE NOVA RESERVA ========== */}
      {showModal && (
        <ModalOverlay onClick={() => setShowModal(false)}>
          <ModalContainer onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <ModalTitle>Nova Reserva</ModalTitle>
              <ModalClose onClick={() => setShowModal(false)}>
                <X size={20} />
              </ModalClose>
            </ModalHeader>

            {modalError && (
              <Alert className="error">
                <AlertCircle size={18} />
                {modalError}
              </Alert>
            )}

            {modalSuccess && (
              <Alert className="success">
                <Check size={18} />
                {modalSuccess}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <FormGroup>
                <FormLabel>
                  <MapPin size={16} />
                  Espaço
                </FormLabel>
                <Select
                  name="espacoId"
                  value={formData.espacoId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selecione um espaço</option>
                  {espacos.map((espaco) => (
                    <option key={espaco._id} value={espaco._id}>
                      {espaco.nome} ({espaco.tipo}) - Capacidade:{" "}
                      {espaco.capacidade || "N/A"}
                    </option>
                  ))}
                </Select>
              </FormGroup>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <FormGroup>
                  <FormLabel>
                    <Clock size={16} />
                    Início
                  </FormLabel>
                  <FormInput
                    type="datetime-local"
                    name="inicio"
                    value={formData.inicio}
                    onChange={handleChange}
                    required
                    min={moment().format("YYYY-MM-DDTHH:mm")}
                  />
                </FormGroup>

                <FormGroup>
                  <FormLabel>
                    <Clock size={16} />
                    Fim
                  </FormLabel>
                  <FormInput
                    type="datetime-local"
                    name="fim"
                    value={formData.fim}
                    onChange={handleChange}
                    required
                    min={formData.inicio}
                  />
                </FormGroup>
              </div>

              <FormGroup>
                <FormLabel>
                  <Users size={16} />
                  Propósito
                </FormLabel>
                <FormTextarea
                  name="proposito"
                  value={formData.proposito}
                  onChange={handleChange}
                  placeholder="Descreva o motivo da reserva (reunião, aula, evento, etc.)"
                  required
                />
              </FormGroup>

              <FormGroup>
                <FormLabel>
                  <Users size={16} />
                  Número de Participantes
                </FormLabel>
                <FormInput
                  type="number"
                  name="participantes"
                  value={formData.participantes}
                  onChange={handleChange}
                  placeholder="Quantidade estimada de participantes"
                  min="1"
                />
              </FormGroup>

              <FormButton type="submit" disabled={submitting}>
                {submitting ? "Processando..." : "Confirmar Reserva"}
              </FormButton>
            </form>
          </ModalContainer>
        </ModalOverlay>
      )}
    </PageContainer>
  );
};

export default AgendaPage;