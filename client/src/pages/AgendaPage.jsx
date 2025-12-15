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

  .rbc-today {
    background-color: #eff6ff !important;
  }

  .rbc-header {
    padding: 10px 4px;
    font-weight: 600;
    color: #1e293b;
    border-bottom: 2px solid #e2e8f0;
  }

  .rbc-month-view {
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    overflow: hidden;
  }

  .rbc-off-range {
    color: #cbd5e1;
  }

  .rbc-off-range-bg {
    background: #f8fafc;
  }

  .rbc-day-bg {
    border-left: 1px solid #e2e8f0;
  }

  .rbc-month-row {
    border-top: 1px solid #e2e8f0;
    overflow: visible;
  }

  .rbc-event:hover {
    opacity: 0.85;
    transform: translateY(-1px);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15) !important;
  }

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
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%2394a3b8' viewBox='0 0 16 16'%3E%3Cpath d='M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z'/%3E%3C/svg%3E")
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

        // DEBUG: Verificar estrutura dos dados
        console.log("DEBUG - API Response - Espaços:", espacosRes.data);
        console.log("DEBUG - API Response - Reservas:", reservasRes.data);

        // Tentar diferentes estruturas da API
        let espacosData = espacosRes.data;
        let reservasData = reservasRes.data;

        // Verificar se os dados estão em .data.dados
        if (espacosRes.data && Array.isArray(espacosRes.data.dados)) {
          espacosData = espacosRes.data.dados;
          console.log("DEBUG - Usando estrutura: espacosRes.data.dados");
        } 
        // Verificar se os dados estão em .data.data
        else if (espacosRes.data && Array.isArray(espacosRes.data.data)) {
          espacosData = espacosRes.data.data;
          console.log("DEBUG - Usando estrutura: espacosRes.data.data");
        }
        // Verificar se é um objeto com propriedade específica
        else if (espacosRes.data && espacosRes.data.espacos && Array.isArray(espacosRes.data.espacos)) {
          espacosData = espacosRes.data.espacos;
          console.log("DEBUG - Usando estrutura: espacosRes.data.espacos");
        }

        if (reservasRes.data && Array.isArray(reservasRes.data.dados)) {
          reservasData = reservasRes.data.dados;
          console.log("DEBUG - Usando estrutura: reservasRes.data.dados");
        } 
        else if (reservasRes.data && Array.isArray(reservasRes.data.data)) {
          reservasData = reservasRes.data.data;
          console.log("DEBUG - Usando estrutura: reservasRes.data.data");
        }
        else if (reservasRes.data && reservasRes.data.reservas && Array.isArray(reservasRes.data.reservas)) {
          reservasData = reservasRes.data.reservas;
          console.log("DEBUG - Usando estrutura: reservasRes.data.reservas");
        }

        console.log("DEBUG - Espaços carregados:", espacosData);
        console.log("DEBUG - Reservas carregadas:", reservasData);

        setEspacos(Array.isArray(espacosData) ? espacosData : []);
        setReservas(Array.isArray(reservasData) ? reservasData : []);
        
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

  useEffect(() => {
    console.log("DEBUG - Dados atualizados:", {
      totalEspacos: espacos.length,
      totalReservas: reservas.length,
      espacosSample: espacos.slice(0, 2),
      reservasSample: reservas.slice(0, 2)
    });
  }, [espacos, reservas]);

  const reloadReservas = async () => {
    try {
      const res = await api.get("/api/reservas");
      
      let reservasData = res.data;
      if (res.data && Array.isArray(res.data.dados)) {
        reservasData = res.data.dados;
      } 
      else if (res.data && Array.isArray(res.data.data)) {
        reservasData = res.data.data;
      }
      else if (res.data && res.data.reservas && Array.isArray(res.data.reservas)) {
        reservasData = res.data.reservas;
      }
      
      setReservas(Array.isArray(reservasData) ? reservasData : []);
    } catch (error) {
      console.error("Erro ao recarregar reservas:", error);
    }
  };

  const filteredReservas = useMemo(() => {
    if (!Array.isArray(reservas)) {
      console.log("DEBUG - Reservas não é array:", reservas);
      return [];
    }
    
    console.log("DEBUG - Aplicando filtros:", {
      totalReservas: reservas.length,
      selectedEspaco,
      selectedTipos,
      searchTerm,
      tiposDisponiveis: [...new Set(espacos.map(e => e.tipo))]
    });
    
    const filtered = reservas.filter((reserva) => {
      if (!reserva) return false;
      
      // Debug: Verificar estrutura de cada reserva
      console.log("DEBUG - Reserva sendo filtrada:", {
        id: reserva._id,
        espacoId: reserva.espacoId,
        proposito: reserva.proposito
      });

      // Filtro por espaço específico
      if (selectedEspaco !== "all") {
        // Verificar se os IDs são consistentes
        const reservaEspacoId = reserva.espacoId?.toString();
        const selectedEspacoId = selectedEspaco.toString();
        
        console.log("DEBUG - Comparando IDs:", {
          reservaEspacoId,
          selectedEspacoId,
          igual: reservaEspacoId === selectedEspacoId
        });
        
        if (reservaEspacoId !== selectedEspacoId) {
          return false;
        }
      }
      
      // Encontrar espaço correspondente
      const espaco = espacos.find((e) => {
        const espacoId = e._id?.toString();
        const reservaEspacoId = reserva.espacoId?.toString();
        return espacoId === reservaEspacoId;
      });
      
      console.log("DEBUG - Espaço encontrado para reserva:", {
        reservaId: reserva._id,
        espacoId: reserva.espacoId,
        espacoEncontrado: espaco
      });
      
      // Filtro por tipo de espaço (só aplica se encontrou o espaço)
      if (selectedTipos.length > 0) {
        if (!espaco || !espaco.tipo || !selectedTipos.includes(espaco.tipo)) {
          console.log("DEBUG - Reserva filtrada por tipo:", {
            reservaId: reserva._id,
            tipoEspaco: espaco?.tipo,
            tiposSelecionados: selectedTipos
          });
          return false;
        }
      }
      
      // Filtro por busca textual
      if (searchTerm.trim() !== "") {
        const searchLower = searchTerm.toLowerCase();
        const matchProposito = reserva.proposito?.toLowerCase().includes(searchLower);
        const matchEspaco = espaco?.nome?.toLowerCase().includes(searchLower);
        
        console.log("DEBUG - Busca textual:", {
          searchTerm,
          matchProposito,
          matchEspaco,
          espacoNome: espaco?.nome
        });
        
        if (!matchProposito && !matchEspaco) {
          return false;
        }
      }
      
      return true;
    });
    
    console.log("DEBUG - Resultado do filtro:", {
      totalAntes: reservas.length,
      totalDepois: filtered.length,
      filtradas: filtered
    });
    
    return filtered;
  }, [reservas, selectedEspaco, espacos, selectedTipos, searchTerm]);

  useEffect(() => {
    console.log("DEBUG - Filtros ativos:", {
      selectedEspaco,
      selectedTipos,
      searchTerm,
      filteredCount: filteredReservas.length,
      totalCount: reservas.length
    });
  }, [selectedEspaco, selectedTipos, searchTerm, filteredReservas, reservas]);

  const events = useMemo(() => {
    return filteredReservas.map((reserva) => {
      const espaco = espacos.find((e) => e._id === reserva.espacoId);
      return {
        id: reserva._id,
        title: `${espaco?.nome || "Espaço"}: ${reserva.proposito || ""}`,
        start: new Date(reserva.inicio),
        end: new Date(reserva.fim),
        resource: reserva,
        espaco,
      };
    });
  }, [filteredReservas, espacos]);

  const eventStyleGetter = (event) => {
    const tipo = event.espaco?.tipo || "default";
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
        borderRadius: "6px",
        color: "white",
        padding: "4px 8px",
        fontSize: "0.75rem",
        fontWeight: "500",
        border: "none",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.12)",
      },
    };
  };

  const tiposUnicos = useMemo(() => {
    return [...new Set(espacos.map((e) => e.tipo))];
  }, [espacos]);

  const toggleTipoFilter = (tipo) => {
    setSelectedTipos((prev) =>
      prev.includes(tipo) ? prev.filter((t) => t !== tipo) : [...prev, tipo]
    );
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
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
    if (fim - inicio > 4 * 60 * 60 * 1000) {
      setModalError("A reserva não pode exceder 4 horas");
      return false;
    }
    const conflito = reservas.some((r) => {
      if (r.espacoId !== formData.espacoId) return false;
      const rInicio = new Date(r.inicio);
      const rFim = new Date(r.fim);
      return inicio < rFim && fim > rInicio;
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
        participantes: formData.participantes,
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
                  onSelectEvent={(event) => {
                    alert(
                      `Reserva Detalhada\n\n` +
                      `Espaço: ${event.espaco?.nome || "Desconhecido"}\n` +
                      `Propósito: ${event.resource?.proposito || "Não informado"}\n` +
                      `Início: ${moment(event.start).format("DD/MM/YYYY HH:mm")}\n` +
                      `Fim: ${moment(event.end).format("DD/MM/YYYY HH:mm")}`
                    );
                  }}
                />
              </GlobalCalendarStyles>
            )}
          </CalendarContainer>

          <Sidebar>
            <ControlCard>
              <ControlHeader>
                <ControlTitle><Search size={16} /> Buscar Reservas</ControlTitle>
                <span style={{
                  fontSize: '0.75rem',
                  background: '#e0e7ff',
                  color: '#4f46e5',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  fontWeight: '600'
                }}>
                  {filteredReservas.length} de {reservas.length}
                </span>
              </ControlHeader>
              <SearchInput
                type="text"
                placeholder="Buscar por propósito, espaço..."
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

              <div>
                <div style={{ fontSize: "0.75rem", fontWeight: "600", color: "#64748b", marginBottom: "0.5rem" }}>
                  Tipo de Espaço
                </div>
                <FilterTags>
                  {tiposUnicos.map((tipo) => {
                    const tipoLabels = {
                      sala_reuniao: "Sala de Reunião",
                      auditorio: "Auditório",
                      laboratorio: "Laboratório",
                      sala_aula: "Sala de Aula",
                      escritorio: "Escritório",
                      sala_treinamento: "Sala de Treinamento",
                      espaco_eventos: "Espaço de Eventos",
                      outro: "Outro"
                    };
                    
                    return (
                      <FilterTag
                        key={tipo}
                        $active={selectedTipos.includes(tipo)}
                        onClick={() => toggleTipoFilter(tipo)}
                      >
                        {tipoLabels[tipo] || tipo}
                      </FilterTag>
                    );
                  })}
                  {selectedTipos.length > 0 && (
                    <FilterTag onClick={() => setSelectedTipos([])} style={{ background: "#dc2626", color: "white" }}>
                      Limpar
                    </FilterTag>
                  )}
                </FilterTags>
              </div>
            </ControlCard>

            <ReserveButton onClick={() => setShowModal(true)} disabled={loading}>
              <Plus size={20} /> Nova Reserva
            </ReserveButton>

            <ControlCard>
              <ControlTitle><Check size={16} /> Status do Sistema</ControlTitle>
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
                <AlertCircle size={18} /> {modalError}
              </Alert>
            )}
            {modalSuccess && (
              <Alert className="success">
                <Check size={18} /> {modalSuccess}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <FormGroup>
                <FormLabel><MapPin size={16} /> Espaço</FormLabel>
                <Select name="espacoId" value={formData.espacoId} onChange={handleChange} required>
                  <option value="">Selecione um espaço</option>
                  {espacos.map((espaco) => (
                    <option key={espaco._id} value={espaco._id}>
                      {espaco.nome} ({espaco.tipo}) - Capacidade: {espaco.capacidade || "N/A"}
                    </option>
                  ))}
                </Select>
              </FormGroup>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <FormGroup>
                  <FormLabel><Clock size={16} /> Início</FormLabel>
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
                  <FormLabel><Clock size={16} /> Fim</FormLabel>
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
                <FormLabel><Users size={16} /> Propósito</FormLabel>
                <FormTextarea
                  name="proposito"
                  value={formData.proposito}
                  onChange={handleChange}
                  placeholder="Descreva o motivo da reserva"
                  required
                />
              </FormGroup>

              <FormGroup>
                <FormLabel><Users size={16} /> Número de Participantes</FormLabel>
                <FormInput
                  type="number"
                  name="participantes"
                  value={formData.participantes}
                  onChange={handleChange}
                  placeholder="Quantidade estimada"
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