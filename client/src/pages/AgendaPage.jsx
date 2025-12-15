import { useState, useEffect, useMemo } from "react";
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
  User as UserIcon,
  Building,
  Settings,
  LogOut,
  ChevronDown,
  Shield,
  Menu,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const localizer = momentLocalizer(moment);
moment.locale("pt-br");

const PageContainer = styled.div`
  min-height: 100vh;
  background: #f8fafc;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
`;

const Navbar = styled.nav`
  background: white;
  border-bottom: 1px solid #e2e8f0;
  padding: 0 1rem;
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
  cursor: pointer;

  svg {
    color: #667eea;
  }

  &:hover {
    opacity: 0.8;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: transparent;
  border: none;
  color: #475569;
  cursor: pointer;
  padding: 0.5rem;

  @media (max-width: 1024px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;

  @media (max-width: 1024px) {
    position: fixed;
    top: 70px;
    left: ${({ $open }) => ($open ? "0" : "-100%")};
    width: 100%;
    height: calc(100vh - 70px);
    background: white;
    flex-direction: column;
    justify-content: flex-start;
    padding: 2rem 1rem;
    transition: left 0.3s ease;
    box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
    z-index: 99;
    overflow-y: auto;
  }
`;

const NavButton = styled.button`
  background: transparent;
  border: none;
  color: #64748b;
  font-weight: 500;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s;
  font-size: 0.975rem;
  white-space: nowrap;

  &:hover {
    background: #f1f5f9;
    color: #334155;
  }

  &.active {
    background: #e0e7ff;
    color: #4f46e5;
  }

  @media (max-width: 1024px) {
    width: 100%;
    justify-content: flex-start;
    padding: 1rem;
    font-size: 1.1rem;
  }
`;

const UserMenu = styled.div`
  position: relative;

  @media (max-width: 1024px) {
    width: 100%;
    margin-top: 1rem;
    border-top: 1px solid #e2e8f0;
    padding-top: 1rem;
  }
`;

const UserButton = styled.button`
  background: transparent;
  border: none;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
  width: 100%;
  justify-content: flex-start;

  &:hover {
    background: #f1f5f9;
  }

  @media (max-width: 1024px) {
    padding: 1rem;
  }
`;

const UserAvatar = styled.div`
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 1.1rem;
`;

const Dropdown = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  min-width: 220px;
  margin-top: 0.5rem;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  display: ${({ $open }) => ($open ? "block" : "none")};
  z-index: 1000;

  @media (max-width: 1024px) {
    position: static;
    width: 100%;
    box-shadow: none;
    border: none;
    margin-top: 0;
    border-top: 1px solid #e2e8f0;
  }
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
  font-size: 0.875rem;

  &:hover {
    background: #f8fafc;
    color: #1e293b;
  }

  &.danger {
    color: #dc2626;
    border-top: 1px solid #e2e8f0;
    margin-top: 0.5rem;
    padding-top: 1rem;

    &:hover {
      background: #fef2f2;
    }
  }

  @media (max-width: 1024px) {
    padding: 1rem;
  }
`;

const DropdownHeader = styled.div`
  padding: 0.75rem 1rem;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  font-size: 0.75rem;
  color: #64748b;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;

  @media (max-width: 1024px) {
    display: none;
  }
`;

const Header = styled.header`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 3rem 1rem;
  color: white;

  @media (max-width: 768px) {
    padding: 2rem 1rem;
  }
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

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.125rem;
  opacity: 0.9;
  margin: 0 0 2rem 0;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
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
`;

const StatLabel = styled.div`
  font-size: 0.875rem;
  opacity: 0.8;
  margin-top: 0.25rem;
`;

const MainContent = styled.main`
  max-width: 1400px;
  margin: -2rem auto 4rem;
  padding: 0 1rem;

  @media (max-width: 768px) {
    margin: -1.5rem auto 3rem;
  }
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 2rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const CalendarContainer = styled.div`
  background: white;
  border-radius: 20px;
  padding: 1.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid #e2e8f0;

  .rbc-calendar {
    min-height: 600px;
  }

  @media (max-width: 768px) {
    padding: 1rem;

    .rbc-calendar {
      min-height: 500px;
    }
  }
`;

const GlobalCalendarStyles = styled.div`
  /* Estilos dos eventos (caixinhas coloridas) */
  .rbc-event {
    padding: 4px 8px !important;
    border-radius: 6px !important;
    font-size: 0.75rem !important;
    font-weight: 500 !important;
    border: none !important;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12) !important;
    cursor: pointer !important;
    transition: all 0.2s ease !important;
  }

  .rbc-event-label {
    display: none !important;
  }

  .rbc-event-content {
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    color: white !important;
  }

  .rbc-selected {
    opacity: 0.9 !important;
  }

  .rbc-selected .rbc-event-content {
    color: white !important;
  }

  /* Dia atual */
  .rbc-today {
    background-color: #eff6ff !important;
  }

  /* Cabeçalhos dos dias */
  .rbc-header {
    padding: 10px 4px;
    font-weight: 600;
    color: #1e293b;
    border-bottom: 2px solid #e2e8f0;
  }

  /* Container do mês */
  .rbc-month-view {
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    overflow: hidden;
  }

  /* Dias fora do mês atual */
  .rbc-off-range {
    color: #cbd5e1;
  }

  .rbc-off-range-bg {
    background: #f8fafc;
  }

  /* Células do calendário */
  .rbc-day-bg {
    border-left: 1px solid #e2e8f0;
  }

  .rbc-month-row {
    border-top: 1px solid #e2e8f0;
    overflow: visible;
  }

  /* Hover nos eventos */
  .rbc-event:hover {
    opacity: 0.85;
    transform: translateY(-1px);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15) !important;
  }

  /* Botão "mais eventos" */
  .rbc-show-more {
    background: #f1f5f9;
    color: #667eea;
    font-weight: 600;
    padding: 4px 8px;
    border-radius: 6px;
    margin: 2px;
    font-size: 0.75rem;
  }

  .rbc-show-more:hover {
    background: #e0e7ff;
    color: #4f46e5;
  }
`;

const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media (max-width: 1024px) {
    order: -1;
  }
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
  background: #f8fafc
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%2394a3b8' viewBox='0 0 16 16'%3E%3Cpath d='M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z'/%3E%3C/svg%3E" )
    no-repeat 12px center;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #667eea;
    background-color: white;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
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
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%2394a3b8' viewBox='0 0 16 16'%3E%3Cpath d='M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z'/%3E%3C/svg%3E" );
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
  background: ${({ $active }) => ($active ? "#e0e7ff" : "#f1f5f9")};
  color: ${({ $active }) => ($active ? "#4f46e5" : "#64748b")};
  border: none;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${({ $active }) => ($active ? "#c7d2fe" : "#e2e8f0")};
  }
`;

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

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
`;

const ModalContainer = styled.div`
  background: white;
  border-radius: 24px;
  padding: 2rem;
  width: 100%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);

  @media (max-width: 640px) {
    padding: 1.5rem;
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
  background: #f8fafc;
  transition: all 0.2s;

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
  background: #f8fafc;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: #667eea;
    background: white;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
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

const AgendaPage = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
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

  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentView, setCurrentView] = useState("month");

  const [formData, setFormData] = useState({
    espacoId: "",
    inicio: moment().format("YYYY-MM-DDTHH:mm"),
    fim: moment().add(1, "hour").format("YYYY-MM-DDTHH:mm"),
    proposito: "",
    participantes: "",
  });

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isAuthenticated) navigate("/login");
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [espacosRes, reservasRes] = await Promise.all([
          api.get("/api/espacos"),
          api.get("/api/reservas"),
        ]);

        setEspacos(Array.isArray(espacosRes.data.dados) ? espacosRes.data.dados : espacosRes.data);
        setReservas(Array.isArray(reservasRes.data.dados) ? reservasRes.data.dados : reservasRes.data);
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
        setEspacos([]);
        setReservas([]);
      } finally {
        setLoading(false);
      }
    };

    if (isAuthenticated) fetchData();
  }, [isAuthenticated]);

  const reloadReservas = async () => {
    try {
      const res = await api.get("/api/reservas");
      setReservas(Array.isArray(res.data.dados) ? res.data.dados : res.data);
    } catch (error) {
      console.error("Erro ao recarregar reservas:", error);
    }
  };

  const filteredReservas = useMemo(() => {
    if (!Array.isArray(reservas)) return [];
    
    // Lógica de correção do filtro:
    const allAvailableTypes = new Set(espacos.map(e => e.tipo)).size;
    const shouldFilterByType = selectedTipos.length > 0 && selectedTipos.length < allAvailableTypes;

    return reservas.filter((reserva) => {
      // Filtro por espaço específico
      if (selectedEspaco !== "all" && reserva.espacoId !== selectedEspaco) {
        return false;
      }
      
      // Filtro por tipo de espaço (Lógica Corrigida)
      if (shouldFilterByType) {
        const espaco = espacos.find((e) => e._id === reserva.espacoId);
        // Se o espaço não for encontrado OU o tipo do espaço não estiver nos tipos selecionados,
        // a reserva é filtrada.
        if (!espaco || !selectedTipos.includes(espaco.tipo)) {
          return false;
        }
      }
      
      // Filtro por busca textual
      if (searchTerm) {
        const espaco = espacos.find((e) => e._id === reserva.espacoId);
        const searchLower = searchTerm.toLowerCase();
        const matchProposito = reserva.proposito?.toLowerCase().includes(searchLower);
        const matchEspaco = espaco?.nome?.toLowerCase().includes(searchLower);
        
        if (!matchProposito && !matchEspaco) {
          return false;
        }
      }
      
      return true;
    });
  }, [reservas, selectedEspaco, espacos, selectedTipos, searchTerm]);

  const events = useMemo(() => {
    return filteredReservas.map((reserva) => {
      const espaco = espacos.find((e) => e._id === reserva.espacoId);
      return {
        id: reserva._id,
        title: `${espaco?.nome || "Espaço Desconhecido"} - ${reserva.proposito}`,
        start: new Date(reserva.inicio),
        end: new Date(reserva.fim),
        resource: reserva,
        espaco: espaco,
      };
    });
  }, [filteredReservas, espacos]);

  const eventStyleGetter = (event) => {
    let backgroundColor = "#667eea"; // Cor padrão
    
    // Lógica de correção das cores: torna a comparação case-insensitive e remove espaços
    const tipo = event.espaco?.tipo?.trim().toLowerCase();

    if (tipo === "sala de reunião") {
      backgroundColor = "#38bdf8"; // Azul claro
    } else if (tipo === "auditório") {
      backgroundColor = "#f472b6"; // Rosa
    } else if (tipo === "laboratório") {
      backgroundColor = "#f59e0b"; // Amarelo
    } else if (tipo === "sala de aula") {
      backgroundColor = "#10b981"; // Verde
    }

    return {
      style: {
        backgroundColor,
      },
    };
  };

  const handleSelectSlot = ({ start, end }) => {
    if (!isAdmin) {
      alert("Apenas administradores podem criar reservas diretamente no calendário.");
      return;
    }
    setFormData({
      ...formData,
      inicio: moment(start).format("YYYY-MM-DDTHH:mm"),
      fim: moment(end).format("YYYY-MM-DDTHH:mm"),
    });
    setShowModal(true);
  };

  const handleSelectEvent = (event) => {
    // Lógica de visualização de detalhes do evento
    alert(
      `Reserva Detalhada\n\n` +
      `Espaço: ${event.espaco?.nome || "Desconhecido"}\n` +
      `Propósito: ${event.resource?.proposito || "Não informado"}\n` +
      `Início: ${moment(event.start).format("DD/MM/YYYY HH:mm")}\n` +
      `Fim: ${moment(event.end).format("DD/MM/YYYY HH:mm")}`
    );
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setModalError("");
    setModalSuccess("");

    try {
      // Validação básica
      if (!formData.espacoId || !formData.proposito || !formData.participantes) {
        setModalError("Todos os campos são obrigatórios.");
        return;
      }

      // Lógica de correção do erro 400:
      // Criamos um novo objeto de payload com apenas os campos necessários,
      // garantindo que os tipos de dados estejam corretos (datas como ISO string e participantes como número).
      const payload = {
        espacoId: formData.espacoId,
        proposito: formData.proposito,
        participantes: parseInt(formData.participantes, 10),
        inicio: moment(formData.inicio).toISOString(),
        fim: moment(formData.fim).toISOString(),
      };

      await api.post("/api/reservas", payload);
      setModalSuccess("Reserva criada com sucesso!");
      setShowModal(false);
      reloadReservas();
    } catch (error) {
      console.error("Erro ao criar reserva:", error);
      // Tentativa de extrair uma mensagem de erro mais legível do servidor
      const serverMessage = error.response?.data?.mensagem || error.response?.data?.error || "Erro desconhecido.";
      setModalError(`Erro ao criar reserva: ${serverMessage}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const availableTipos = useMemo(() => {
    const tipos = espacos.map((e) => e.tipo).filter(Boolean);
    return [...new Set(tipos)];
  }, [espacos]);

  const handleTipoToggle = (tipo) => {
    setSelectedTipos((prev) =>
      prev.includes(tipo) ? prev.filter((t) => t !== tipo) : [...prev, tipo]
    );
  };

  const getUserInitial = () => (user?.nome ? user.nome.charAt(0).toUpperCase() : "U");

  const CustomToolbar = (toolbar) => {
    const goToBack = () => toolbar.onNavigate("PREV");
    const goToNext = () => toolbar.onNavigate("NEXT");
    const goToCurrent = () => toolbar.onNavigate("TODAY");
    const goToView = (view) => toolbar.onView(view);

    const label = () => {
      const date = moment(toolbar.date);
      switch (toolbar.view) {
        case "month":
          return date.format("MMMM YYYY");
        case "week":
          return `Semana ${date.format("w")}, ${date.format("YYYY")}`;
        case "day":
          return date.format("DD MMMM YYYY");
        default:
          return date.format("MMMM YYYY");
      }
    };

    const navigationButtonStyle = {
      padding: "0.5rem 1rem",
      background: "#f1f5f9",
      border: "1px solid #e2e8f0",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "0.875rem",
      fontWeight: "600",
      color: "#475569",
      transition: "all 0.2s",
    };

    const todayButtonStyle = {
      ...navigationButtonStyle,
      background: "#667eea",
      border: "none",
      color: "white",
      boxShadow: "0 2px 4px rgba(102, 126, 234, 0.3)",
    };

    const viewButtonStyle = (isActive) => ({
      padding: "0.5rem 1rem",
      background: isActive ? "#e0e7ff" : "#f1f5f9",
      border: `1px solid ${isActive ? "#c7d2fe" : "#e2e8f0"}`,
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "0.875rem",
      fontWeight: "600",
      color: isActive ? "#4f46e5" : "#475569",
      textTransform: "capitalize",
      transition: "all 0.2s",
    });

    return (
      <div
        style={{
          marginBottom: "1.5rem",
          padding: "1rem",
          background: "#f8fafc",
          borderRadius: "12px",
          border: "1px solid #e2e8f0",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <button onClick={goToBack} style={navigationButtonStyle}>
                ← Anterior
              </button>
              <button onClick={goToCurrent} style={todayButtonStyle}>
                Hoje
              </button>
              <button onClick={goToNext} style={navigationButtonStyle}>
                Próximo →
              </button>
            </div>

            <div
              style={{
                fontSize: "1.25rem",
                fontWeight: "700",
                color: "#1e293b",
                textAlign: "center",
              }}
            >
              {label()}
            </div>
          </div>

          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "center" }}>
            {["month", "week", "day", "agenda"].map((view) => (
              <button
                key={view}
                onClick={() => goToView(view)}
                style={viewButtonStyle(toolbar.view === view)}
              >
                {view === "month" ? "Mês" : view === "week" ? "Semana" : view === "day" ? "Dia" : "Agenda"}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <PageContainer>
      <Navbar>
        <NavContent>
          <Logo onClick={() => navigate("/")}>
            <CalendarIcon size={24} />
            SpaceHub
          </Logo>

          <MobileMenuButton onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu size={28} />
          </MobileMenuButton>

          <NavLinks $open={mobileMenuOpen}>
            <NavButton className="active" onClick={() => navigate("/")}>
              <CalendarIcon size={18} /> Agenda
            </NavButton>
            <NavButton onClick={() => navigate("/profile")}>
              <UserIcon size={18} /> Perfil
            </NavButton>
            {isAdmin && (
              <>
                <NavButton onClick={() => navigate("/admin/dashboard")}>
                  <Shield size={18} /> Admin
                </NavButton>
                <NavButton onClick={() => navigate("/admin/espacos")}>
                  <Settings size={18} /> Espaços
                </NavButton>
              </>
            )}

            <UserMenu>
              <UserButton onClick={() => setUserDropdownOpen(!userDropdownOpen)}>
                <UserAvatar>{getUserInitial()}</UserAvatar>
                <div style={{ textAlign: "left", flex: 1 }}>
                  <div style={{ fontWeight: "600", color: "#1e293b" }}>{user?.nome || "Usuário"}</div>
                  <div style={{ fontSize: "0.875rem", color: "#64748b" }}>
                    {user?.role === "admin" ? "Administrador" : "Usuário"}
                  </div>
                </div>
                <ChevronDown size={16} />
              </UserButton>

              <Dropdown $open={userDropdownOpen}>
                <DropdownHeader>{user?.email || "usuario@email.com"}</DropdownHeader>
                <DropdownItem onClick={() => navigate("/profile")}>
                  <UserIcon size={16} /> Meu Perfil
                </DropdownItem>
                {isAdmin && (
                  <>
                    <DropdownHeader>Administração</DropdownHeader>
                    <DropdownItem onClick={() => navigate("/admin/dashboard")}>
                      <Shield size={16} /> Painel Admin
                    </DropdownItem>
                    <DropdownItem onClick={() => navigate("/admin/usuarios")}>
                      <UserIcon size={16} /> Gerenciar Usuários
                    </DropdownItem>
                    <DropdownItem onClick={() => navigate("/admin/espacos")}>
                      <Settings size={16} /> Gerenciar Espaços
                    </DropdownItem>
                  </>
                )}
                <DropdownItem className="danger" onClick={handleLogout}>
                  <LogOut size={16} /> Sair
                </DropdownItem>
              </Dropdown>
            </UserMenu>
          </NavLinks>
        </NavContent>
      </Navbar>

      <Header>
        <HeaderContent>
          <Title>Gerenciamento de Espaços Inteligente</Title>
          <Subtitle>Visualize, reserve e gerencie espaços de forma eficiente e intuitiva</Subtitle>
          <StatsGrid>
            <StatCard>
              <StatIcon><Building size={24} /></StatIcon>
              <StatContent>
                <StatValue>{espacos.length}</StatValue>
                <StatLabel>Espaços Disponíveis</StatLabel>
              </StatContent>
            </StatCard>
            <StatCard>
              <StatIcon><CalendarIcon size={24} /></StatIcon>
              <StatContent>
                <StatValue>{reservas.length}</StatValue>
                <StatLabel>Reservas Ativas</StatLabel>
              </StatContent>
            </StatCard>
            <StatCard>
              <StatIcon><Users size={24} /></StatIcon>
              <StatContent>
                <StatValue>{espacos.reduce((sum, e) => sum + (e.capacidade || 0), 0)}</StatValue>
                <StatLabel>Capacidade Total</StatLabel>
              </StatContent>
            </StatCard>
          </StatsGrid>
        </HeaderContent>
      </Header>

      <MainContent>
        <ContentGrid>
          <CalendarContainer>
            {loading ? (
              <div style={{ textAlign: "center", padding: "3rem" }}>Carregando calendário...</div>
            ) : (
              <GlobalCalendarStyles>
                <Calendar
                  localizer={localizer}
                  events={events}
                  startAccessor="start"
                  endAccessor="end"
                  style={{ height: "100%" }}
                  date={currentDate}
                  view={currentView}
                  onNavigate={setCurrentDate}
                  onView={setCurrentView}
                  components={{ toolbar: CustomToolbar }}
                  eventPropGetter={eventStyleGetter}
                  messages={{
                    next: "Próximo",
                    previous: "Anterior",
                    today: "Hoje",
                    month: "Mês",
                    week: "Semana",
                    day: "Dia",
                    agenda: "Agenda",
                    showMore: (total) => `+${total} mais`,
                  }}
                  onSelectEvent={handleSelectEvent}
                  selectable
                  onSelectSlot={handleSelectSlot}
                />
              </GlobalCalendarStyles>
            )}
          </CalendarContainer>

          <Sidebar>
            <ControlCard>
              <ControlHeader>
                <ControlTitle><Search size={16} /> Buscar Reservas</ControlTitle>
              </ControlHeader>
              <SearchInput
                type="text"
                placeholder="Buscar por propósito, nome do espaço..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </ControlCard>

            <ControlCard>
              <ControlHeader>
                <ControlTitle><Filter size={16} /> Filtros</ControlTitle>
              </ControlHeader>
              <div style={{ marginBottom: "1rem" }}>
                <div style={{ fontSize: "0.75rem", fontWeight: "600", color: "#64748b", marginBottom: "0.5rem" }}>
                  Espaço
                </div>
                <Select value={selectedEspaco} onChange={(e) => setSelectedEspaco(e.target.value)}>
                  <option value="all">Todos os Espaços</option>
                  {espacos.map((espaco) => (
                    <option key={espaco._id} value={espaco._id}>
                      {espaco.nome}
                    </option>
                  ))}
                </Select>
              </div>

              <div style={{ marginBottom: "1rem" }}>
                <div style={{ fontSize: "0.75rem", fontWeight: "600", color: "#64748b", marginBottom: "0.5rem" }}>
                  Tipo de Espaço
                </div>
                <FilterTags>
                  {availableTipos.map((tipo) => (
                    <FilterTag
                      key={tipo}
                      $active={selectedTipos.includes(tipo)}
                      onClick={() => handleTipoToggle(tipo)}
                    >
                      {tipo}
                    </FilterTag>
                  ))}
                </FilterTags>
              </div>
            </ControlCard>

            <ControlCard>
              <ReserveButton onClick={() => setShowModal(true)}>
                <Plus size={20} /> Nova Reserva
              </ReserveButton>
            </ControlCard>
          </Sidebar>
        </ContentGrid>
      </MainContent>

      {showModal && (
        <ModalOverlay>
          <ModalContainer>
            <ModalHeader>
              <ModalTitle>Criar Nova Reserva</ModalTitle>
              <ModalClose onClick={() => setShowModal(false)}>
                <X size={24} />
              </ModalClose>
            </ModalHeader>

            {modalError && (
              <Alert className="error">
                <AlertCircle size={20} />
                {modalError}
              </Alert>
            )}
            {modalSuccess && (
              <Alert className="success">
                <Check size={20} />
                {modalSuccess}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <FormGroup>
                <FormLabel htmlFor="espacoId">Espaço</FormLabel>
                <Select
                  id="espacoId"
                  name="espacoId"
                  value={formData.espacoId}
                  onChange={handleFormChange}
                  required
                >
                  <option value="">Selecione um Espaço</option>
                  {espacos.map((espaco) => (
                    <option key={espaco._id} value={espaco._id}>
                      {espaco.nome} ({espaco.tipo})
                    </option>
                  ))}
                </Select>
              </FormGroup>

              <FormGroup>
                <FormLabel htmlFor="inicio">Início</FormLabel>
                <FormInput
                  type="datetime-local"
                  id="inicio"
                  name="inicio"
                  value={formData.inicio}
                  onChange={handleFormChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <FormLabel htmlFor="fim">Fim</FormLabel>
                <FormInput
                  type="datetime-local"
                  id="fim"
                  name="fim"
                  value={formData.fim}
                  onChange={handleFormChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <FormLabel htmlFor="proposito">Propósito da Reserva</FormLabel>
                <FormTextarea
                  id="proposito"
                  name="proposito"
                  value={formData.proposito}
                  onChange={handleFormChange}
                  placeholder="Ex: Reunião de equipe, Workshop de UX, Aula de laboratório"
                  required
                />
              </FormGroup>

              <FormGroup>
                <FormLabel htmlFor="participantes">Número de Participantes</FormLabel>
                <FormInput
                  type="number"
                  id="participantes"
                  name="participantes"
                  value={formData.participantes}
                  onChange={handleFormChange}
                  placeholder="Ex: 10"
                  min="1"
                  required
                />
              </FormGroup>

              <FormButton type="submit" disabled={submitting}>
                {submitting ? "Reservando..." : "Confirmar Reserva"}
              </FormButton>
            </form>
          </ModalContainer>
        </ModalOverlay>
      )}
    </PageContainer>
  );
};

export default AgendaPage;