import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import api from '../services/api';
import useAuth from '../hooks/useAuth';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Search, 
  Filter, 
  Building, 
  Users, 
  MapPin,
  Check,
  X,
  AlertCircle,
  Home,
  Calendar as CalendarIcon,
  User,
  Shield,
  Settings,
  LogOut,
  ChevronDown,
  BarChart,
  RefreshCw
} from 'lucide-react';
import { useNavigate } from "react-router-dom";

// ========== STYLED COMPONENTS ==========
const PageContainer = styled.div`
  min-height: 100vh;
  background: ${props => props.theme.colors.neutral[50]};
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
`;

// ========== NAVBAR ==========
const Navbar = styled.nav`
  background: white;
  border-bottom: 1px solid ${props => props.theme.colors.neutral[200]};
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
  color: ${props => props.theme.colors.neutral[900]};
  
  svg {
    color: ${props => props.theme.colors.primary[600]};
  }
  
  &:hover {
    cursor: pointer;
    opacity: 0.8;
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;

const NavButton = styled.button`
  background: transparent;
  border: none;
  color: ${props => props.theme.colors.neutral[500]};
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s;
  font-size: 0.9rem;
  
  &:hover {
    background: ${props => props.theme.colors.neutral[100]};
    color: ${props => props.theme.colors.neutral[700]};
  }
  
  &.active {
    background: ${props => props.theme.colors.primary[50]};
    color: ${props => props.theme.colors.primary[600]};
  }
`;

const UserMenu = styled.div`
  position: relative;
  margin-left: 1rem;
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
    background: ${props => props.theme.colors.neutral[100]};
  }
`;

const UserAvatar = styled.div`
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary[600]} 0%, ${props => props.theme.colors.secondary[600]} 100%);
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
  min-width: 220px;
  margin-top: 0.5rem;
  overflow: hidden;
  border: 1px solid ${props => props.theme.colors.neutral[200]};
  display: ${props => props.$open ? 'block' : 'none'};
  z-index: 1000;
`;

const DropdownItem = styled.button`
  width: 100%;
  padding: 0.75rem 1rem;
  background: transparent;
  border: none;
  text-align: left;
  color: ${props => props.theme.colors.neutral[600]};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  transition: background 0.2s;
  font-size: 0.875rem;
  
  &:hover {
    background: ${props => props.theme.colors.neutral[50]};
    color: ${props => props.theme.colors.neutral[900]};
  }
  
  &.danger {
    color: ${props => props.theme.colors.error[600]};
    border-top: 1px solid ${props => props.theme.colors.neutral[200]};
    margin-top: 0.5rem;
    padding-top: 1rem;
    
    &:hover {
      background: ${props => props.theme.colors.error[50]};
    }
  }
`;

const DropdownHeader = styled.div`
  padding: 0.75rem 1rem;
  background: ${props => props.theme.colors.neutral[50]};
  border-bottom: 1px solid ${props => props.theme.colors.neutral[200]};
  font-size: 0.75rem;
  color: ${props => props.theme.colors.neutral[500]};
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

// ========== ADMIN CONTENT ==========
const AdminContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
`;

const HeaderSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
  }
`;

const TitleSection = styled.div`
  h1 {
    font-size: 1.875rem;
    font-weight: 700;
    color: ${props => props.theme.colors.neutral[900]};
    margin-bottom: 0.5rem;
  }
  
  p {
    color: ${props => props.theme.colors.neutral[600]};
    font-size: 1.125rem;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  
  @media (max-width: 768px) {
    width: 100%;
    
    button {
      flex: 1;
    }
  }
`;

const AdminGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 2rem;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const FormCard = styled.div`
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid ${props => props.theme.colors.neutral[200]};
  position: sticky;
  top: 2rem;
  height: fit-content;
`;

const FormHeader = styled.div`
  padding: 1.5rem 1.5rem 1rem;
  border-bottom: 1px solid ${props => props.theme.colors.neutral[200]};
  
  h3 {
    font-size: 1.125rem;
    font-weight: 600;
    color: ${props => props.theme.colors.neutral[900]};
    margin: 0 0 0.25rem 0;
  }
  
  p {
    font-size: 0.875rem;
    color: ${props => props.theme.colors.neutral[500]};
    margin: 0;
  }
`;

const FormContent = styled.div`
  padding: 1.5rem;
`;

const ListCard = styled.div`
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid ${props => props.theme.colors.neutral[200]};
`;

const ListHeader = styled.div`
  padding: 1.5rem 1.5rem 1rem;
  border-bottom: 1px solid ${props => props.theme.colors.neutral[200]};
  
  h3 {
    font-size: 1.125rem;
    font-weight: 600;
    color: ${props => props.theme.colors.neutral[900]};
    margin: 0 0 0.25rem 0;
  }
  
  p {
    font-size: 0.875rem;
    color: ${props => props.theme.colors.neutral[500]};
    margin: 0;
  }
`;

const ListContent = styled.div`
  padding: 1.5rem;
`;

const SearchBar = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  
  input {
    flex: 1;
    padding: 0.75rem 1rem;
    border: 2px solid ${props => props.theme.colors.neutral[200]};
    border-radius: 8px;
    font-size: 0.875rem;
    color: ${props => props.theme.colors.neutral[700]};
    transition: all 0.2s;
    
    &:focus {
      outline: none;
      border-color: ${props => props.theme.colors.primary[500]};
      box-shadow: 0 0 0 3px ${props => props.theme.colors.primary[100]};
    }
    
    &::placeholder {
      color: ${props => props.theme.colors.neutral[500]};
    }
  }
  
  button {
    padding: 0.75rem 1rem;
    background: ${props => props.theme.colors.neutral[100]};
    color: ${props => props.theme.colors.neutral[700]};
    border: 1px solid ${props => props.theme.colors.neutral[300]};
    border-radius: 8px;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transition: all 0.2s;
    
    &:hover {
      background: ${props => props.theme.colors.neutral[200]};
    }
  }
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1rem;
`;

const Label = styled.label`
  display: block;
  font-weight: 600;
  color: ${props => props.theme.colors.neutral[700]};
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid ${props => props.theme.colors.neutral[200]};
  border-radius: 8px;
  font-size: 0.875rem;
  color: ${props => props.theme.colors.neutral[700]};
  transition: all 0.2s;
  background: white;
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary[500]};
    box-shadow: 0 0 0 3px ${props => props.theme.colors.primary[100]};
  }
  
  &::placeholder {
    color: ${props => props.theme.colors.neutral[500]};
  }
  
  &:disabled {
    background: ${props => props.theme.colors.neutral[100]};
    cursor: not-allowed;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid ${props => props.theme.colors.neutral[200]};
  border-radius: 8px;
  font-size: 0.875rem;
  color: ${props => props.theme.colors.neutral[700]};
  transition: all 0.2s;
  background: white;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%2394a3b8' viewBox='0 0 16 16'%3E%3Cpath d='M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  background-size: 12px;
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary[500]};
    box-shadow: 0 0 0 3px ${props => props.theme.colors.primary[100]};
  }
  
  option {
    padding: 0.5rem;
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid ${props => props.theme.colors.neutral[200]};
  border-radius: 8px;
  font-size: 0.875rem;
  color: ${props => props.theme.colors.neutral[700]};
  min-height: 80px;
  resize: vertical;
  transition: all 0.2s;
  background: white;
  font-family: inherit;
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary[500]};
    box-shadow: 0 0 0 3px ${props => props.theme.colors.primary[100]};
  }
  
  &::placeholder {
    color: ${props => props.theme.colors.neutral[500]};
  }
  
  &:disabled {
    background: ${props => props.theme.colors.neutral[100]};
    cursor: not-allowed;
  }
`;

const Button = styled.button`
  padding: 0.75rem 1.5rem;
  background: ${props => {
    if (props.variant === 'primary') 
      return `linear-gradient(135deg, ${props.theme.colors.primary[600]} 0%, ${props.theme.colors.secondary[600]} 100%)`;
    if (props.variant === 'outline') 
      return 'transparent';
    if (props.variant === 'ghost')
      return 'transparent';
    return props.theme.colors.primary[600];
  }};
  color: ${props => {
    if (props.variant === 'outline') return props.theme.colors.neutral[700];
    if (props.variant === 'ghost') return props.theme.colors.neutral[700];
    return 'white';
  }};
  border: ${props => {
    if (props.variant === 'outline') return `1px solid ${props.theme.colors.neutral[300]}`;
    if (props.variant === 'ghost') return 'none';
    return 'none';
  }};
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.2s;
  
  &:hover {
    transform: translateY(-1px);
    box-shadow: ${props => {
      if (props.variant === 'primary') 
        return '0 4px 15px rgba(102, 126, 234, 0.3)';
      if (props.variant === 'outline') 
        return '0 2px 8px rgba(0, 0, 0, 0.1)';
      return 'none';
    }};
    background: ${props => {
      if (props.variant === 'outline') return props.theme.colors.neutral[100];
      if (props.variant === 'ghost') return props.theme.colors.neutral[100];
      return props.theme.colors.primary[700];
    }};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
  
  ${props => props.size === 'sm' && `
    padding: 0.5rem;
    font-size: 0.75rem;
    
    svg {
      width: 16px;
      height: 16px;
    }
  `}
`;

const EspacoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const EspacoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: ${props => props.theme.colors.neutral[50]};
  border: 1px solid ${props => props.theme.colors.neutral[200]};
  border-radius: 8px;
  transition: all 0.2s;
  
  &:hover {
    border-color: ${props => props.theme.colors.primary[300]};
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
`;

const EspacoIcon = styled.div`
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary[500]} 0%, ${props => props.theme.colors.secondary[500]} 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
`;

const EspacoInfo = styled.div`
  flex: 1;
  
  h4 {
    font-size: 1rem;
    font-weight: 600;
    color: ${props => props.theme.colors.neutral[900]};
    margin-bottom: 0.25rem;
  }
  
  p {
    font-size: 0.875rem;
    color: ${props => props.theme.colors.neutral[500]};
    margin-bottom: 0.25rem;
  }
`;

const EspacoMeta = styled.div`
  display: flex;
  gap: 1rem;
  font-size: 0.75rem;
  color: ${props => props.theme.colors.neutral[600]};
  
  span {
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }
`;

const ItemActions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const NoResults = styled.div`
  text-align: center;
  padding: 3rem;
  color: ${props => props.theme.colors.neutral[500]};
  
  svg {
    margin-bottom: 1rem;
    opacity: 0.5;
  }
  
  h3 {
    font-size: 1.125rem;
    margin-bottom: 0.5rem;
    color: ${props => props.theme.colors.neutral[700]};
  }
  
  p {
    font-size: 0.875rem;
  }
`;

const LoadingState = styled.div`
  text-align: center;
  padding: 3rem;
  color: ${props => props.theme.colors.neutral[500]};
`;

const ErrorAlert = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem;
  background: ${props => props.theme.colors.error[50]};
  border: 1px solid ${props => props.theme.colors.error[200]};
  border-radius: 8px;
  color: ${props => props.theme.colors.error[700]};
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
`;

const SuccessAlert = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem;
  background: ${props => props.theme.colors.success[50]};
  border: 1px solid ${props => props.theme.colors.success[200]};
  border-radius: 8px;
  color: ${props => props.theme.colors.success[700]};
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
`;

const RefreshButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: ${props => props.theme.colors.primary[50]};
  color: ${props => props.theme.colors.primary[600]};
  border: 1px solid ${props => props.theme.colors.primary[200]};
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: ${props => props.theme.colors.primary[100]};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const EspacosAdminPage = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [espacos, setEspacos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    nome: '',
    tipo: 'sala_reuniao',
    capacidade: '',
    descricao: '',
    recursos: '',
    localizacao: '',
  });
  
  const [isEditing, setIsEditing] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const tiposEspaco = [
    { value: 'sala_reuniao', label: 'Sala de Reunião' },
    { value: 'auditorio', label: 'Auditório' },
    { value: 'laboratorio', label: 'Laboratório' },
    { value: 'sala_aula', label: 'Sala de Aula' },
    { value: 'escritorio', label: 'Escritório' },
    { value: 'sala_treinamento', label: 'Sala de Treinamento' },
    { value: 'espaco_eventos', label: 'Espaço para Eventos' },
    { value: 'outro', label: 'Outro' },
  ];

  useEffect(() => {
    if (!isAdmin) return;
    fetchEspacos();
  }, [isAdmin]);

  const fetchEspacos = async () => {
    try {
      setLoading(true);
      const res = await api.get("/api/espacos");
      const data = res.data.dados || res.data;
      setEspacos(Array.isArray(data) ? data : []);
      setError("");
    } catch (error) {
      setError("Erro ao carregar espaços. Tente novamente.");
      console.error("Erro ao carregar espaços:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchEspacos();
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEdit = (espaco) => {
    setFormData({
      nome: espaco.nome || '',
      tipo: espaco.tipo || 'sala_reuniao',
      capacidade: espaco.capacidade || '',
      descricao: espaco.descricao || '',
      recursos: espaco.recursos || '',
      localizacao: espaco.localizacao || '',
    });
    setSelectedId(espaco._id);
    setIsEditing(true);
    
    // Scroll to form
    document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este espaço?\nTodas as reservas relacionadas também serão excluídas.')) return;
    
    try {
      await api.delete(`/api/espacos/${id}`);
      setSuccess('Espaço excluído com sucesso!');
      fetchEspacos();
    } catch (error) {
      setError(error.response?.data?.message || 'Erro ao excluir espaço. Tente novamente.');
      console.error('Erro ao excluir espaço:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validação básica
    if (!formData.nome.trim()) {
      setError('O nome do espaço é obrigatório');
      return;
    }

    if (!formData.capacidade || parseInt(formData.capacidade) <= 0) {
      setError('A capacidade deve ser um número positivo');
      return;
    }

    try {
      if (isEditing) {
        await api.put(`/api/espacos/${selectedId}`, formData);
        setSuccess('Espaço atualizado com sucesso!');
      } else {
        await api.post('/api/espacos', formData);
        setSuccess('Espaço criado com sucesso!');
      }

      fetchEspacos();
      resetForm();
    } catch (error) {
      setError(error.response?.data?.message || 'Erro ao salvar espaço. Tente novamente.');
      console.error('Erro ao salvar espaço:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      nome: '',
      tipo: 'sala_reuniao',
      capacidade: '',
      descricao: '',
      recursos: '',
      localizacao: '',
    });
    setSelectedId(null);
    setIsEditing(false);
  };

  const filteredEspacos = espacos.filter(espaco =>
    espaco.nome?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    espaco.tipo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (espaco.descricao && espaco.descricao.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (espaco.localizacao && espaco.localizacao.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Navegação
  const navigateToHome = () => {
    navigate("/");
  };

  const navigateToProfile = () => {
    navigate("/profile");
  };

  const navigateToAgenda = () => {
    navigate("/");
  };

  const navigateToAdminDashboard = () => {
    navigate("/admin/dashboard");
  };

  const navigateToAdminUsuarios = () => {
    navigate("/admin/usuarios");
  };

  const navigateToAdminEspacos = () => {
    navigate("/admin/espacos");
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getUserInitial = () => {
    if (!user?.nome) return 'A';
    return user.nome.charAt(0).toUpperCase();
  };

  if (!isAdmin) {
    return (
      <PageContainer>
        <Navbar>
          <NavContent>
            <Logo onClick={navigateToHome}>
              <Building size={24} />
              Sistema de Gerenciamento
            </Logo>
          </NavContent>
        </Navbar>
        <AdminContent>
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <AlertCircle size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
            <h2 style={{ marginBottom: '0.5rem' }}>Acesso Restrito</h2>
            <p style={{ color: 'var(--neutral-500)', marginBottom: '1.5rem' }}>
              Você não tem permissão para acessar esta página.
            </p>
            <Button variant="primary" onClick={navigateToHome}>
              Voltar para a página inicial
            </Button>
          </div>
        </AdminContent>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      {/* ========== NAVBAR ========== */}
      <Navbar>
        <NavContent>
          <Logo onClick={navigateToHome}>
            <Building size={24} />
            Gerenciar Espaços
          </Logo>
          
          <NavLinks>
            <NavButton onClick={navigateToAgenda}>
              <CalendarIcon size={18} />
              Agenda
            </NavButton>
            
            <NavButton onClick={navigateToProfile}>
              <User size={18} />
              Perfil
            </NavButton>
            
            <NavButton onClick={navigateToAdminDashboard}>
              <Shield size={18} />
              Admin
            </NavButton>
            
            <NavButton className="active" onClick={navigateToAdminEspacos}>
              <Building size={18} />
              Espaços
            </NavButton>
            
            <UserMenu>
              <UserButton onClick={() => setUserDropdownOpen(!userDropdownOpen)}>
                <UserAvatar>
                  {getUserInitial()}
                </UserAvatar>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontSize: "0.875rem", fontWeight: "600", color: "var(--neutral-900)" }}>
                    {user?.nome || "Admin"}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--neutral-500)" }}>
                    Administrador
                  </div>
                </div>
                <ChevronDown size={16} />
              </UserButton>
              
              <Dropdown $open={userDropdownOpen}>
                <DropdownHeader>
                  {user?.email || "admin@email.com"}
                </DropdownHeader>
                
                <DropdownItem onClick={navigateToProfile}>
                  <User size={16} />
                  Meu Perfil
                </DropdownItem>
                
                <DropdownItem onClick={navigateToAgenda}>
                  <CalendarIcon size={16} />
                  Agenda
                </DropdownItem>
                
                <DropdownHeader>
                  Administração
                </DropdownHeader>
                
                <DropdownItem onClick={navigateToAdminDashboard}>
                  <Shield size={16} />
                  Painel Admin
                </DropdownItem>
                
                <DropdownItem onClick={navigateToAdminUsuarios}>
                  <Users size={16} />
                  Gerenciar Usuários
                </DropdownItem>
                
                <DropdownItem onClick={navigateToAdminEspacos}>
                  <Building size={16} />
                  Gerenciar Espaços
                </DropdownItem>
                
                <DropdownItem className="danger" onClick={handleLogout}>
                  <LogOut size={16} />
                  Sair
                </DropdownItem>
              </Dropdown>
            </UserMenu>
          </NavLinks>
        </NavContent>
      </Navbar>

      {/* ========== ADMIN CONTENT ========== */}
      <AdminContent>
        <HeaderSection>
          <TitleSection>
            <h1>Administração de Espaços</h1>
            <p>Gerencie os espaços disponíveis para reserva</p>
          </TitleSection>
          
          <ActionButtons>
            <RefreshButton onClick={handleRefresh} disabled={refreshing}>
              <RefreshCw size={16} className={refreshing ? 'spin' : ''} />
              {refreshing ? 'Atualizando...' : 'Atualizar'}
            </RefreshButton>
            
            <Button variant="primary" onClick={resetForm}>
              <Plus size={18} />
              Novo Espaço
            </Button>
          </ActionButtons>
        </HeaderSection>

        {error && (
          <ErrorAlert>
            <AlertCircle size={18} />
            <span>{error}</span>
          </ErrorAlert>
        )}

        {success && (
          <SuccessAlert>
            <Check size={18} />
            <span>{success}</span>
          </SuccessAlert>
        )}

        <AdminGrid>
          {/* Formulário */}
          <FormCard id="form-section">
            <FormHeader>
              <h3>
                {isEditing ? 'Editar Espaço' : 'Novo Espaço'}
              </h3>
              <p>
                {isEditing 
                  ? 'Atualize as informações do espaço' 
                  : 'Preencha os dados para criar um novo espaço'
                }
              </p>
            </FormHeader>

            <FormContent>
              <form onSubmit={handleSubmit}>
                <FormGroup>
                  <Label htmlFor="nome">Nome do Espaço *</Label>
                  <Input
                    id="nome"
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    placeholder="Ex: Sala de Reunião A"
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="tipo">Tipo de Espaço *</Label>
                  <Select
                    id="tipo"
                    name="tipo"
                    value={formData.tipo}
                    onChange={handleChange}
                    required
                  >
                    {tiposEspaco.map(tipo => (
                      <option key={tipo.value} value={tipo.value}>
                        {tipo.label}
                      </option>
                    ))}
                  </Select>
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="capacidade">Capacidade (pessoas) *</Label>
                  <Input
                    type="number"
                    id="capacidade"
                    name="capacidade"
                    value={formData.capacidade}
                    onChange={handleChange}
                    placeholder="Ex: 10"
                    min="1"
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="localizacao">Localização</Label>
                  <Input
                    id="localizacao"
                    name="localizacao"
                    value={formData.localizacao}
                    onChange={handleChange}
                    placeholder="Ex: Prédio A, 2º andar"
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="recursos">Recursos Disponíveis</Label>
                  <Input
                    id="recursos"
                    name="recursos"
                    value={formData.recursos}
                    onChange={handleChange}
                    placeholder="Ex: Projetor, Wi-Fi, Ar condicionado"
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="descricao">Descrição</Label>
                  <Textarea
                    id="descricao"
                    name="descricao"
                    value={formData.descricao}
                    onChange={handleChange}
                    placeholder="Descrição detalhada do espaço..."
                    rows="3"
                  />
                </FormGroup>

                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                  <Button type="submit" variant="primary" style={{ flex: 1 }}>
                    {isEditing ? 'Atualizar Espaço' : 'Criar Espaço'}
                  </Button>
                  {isEditing && (
                    <Button type="button" variant="outline" onClick={resetForm} style={{ flex: 1 }}>
                      Cancelar
                    </Button>
                  )}
                </div>
              </form>
            </FormContent>
          </FormCard>

          {/* Lista de Espaços */}
          <ListCard>
            <ListHeader>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3>Espaços Cadastrados</h3>
                  <p>{filteredEspacos.length} de {espacos.length} espaços</p>
                </div>
              </div>
            </ListHeader>

            <ListContent>
              <SearchBar>
                <input
                  type="text"
                  placeholder="Buscar por nome, tipo, localização..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button>
                  <Search size={18} />
                  Buscar
                </button>
              </SearchBar>

              {loading ? (
                <LoadingState>
                  <div style={{ fontSize: '0.875rem' }}>Carregando espaços...</div>
                </LoadingState>
              ) : filteredEspacos.length === 0 ? (
                <NoResults>
                  <Building size={48} />
                  <h3>Nenhum espaço encontrado</h3>
                  <p>
                    {searchTerm 
                      ? 'Tente buscar com outros termos' 
                      : 'Comece criando seu primeiro espaço'
                    }
                  </p>
                  {!searchTerm && (
                    <Button variant="primary" onClick={resetForm} style={{ marginTop: '1rem' }}>
                      <Plus size={18} />
                      Criar Primeiro Espaço
                    </Button>
                  )}
                </NoResults>
              ) : (
                <EspacoList>
                  {filteredEspacos.map(espaco => (
                    <EspacoItem key={espaco._id}>
                      <EspacoIcon>
                        <Building size={24} />
                      </EspacoIcon>
                      
                      <EspacoInfo>
                        <h4>{espaco.nome}</h4>
                        <p>{espaco.descricao || 'Sem descrição'}</p>
                        <EspacoMeta>
                          <span>
                            <Users size={12} />
                            {espaco.capacidade || 'N/A'} pessoas
                          </span>
                          {espaco.localizacao && (
                            <span>
                              <MapPin size={12} />
                              {espaco.localizacao}
                            </span>
                          )}
                          <span>
                            Tipo: {tiposEspaco.find(t => t.value === espaco.tipo)?.label || espaco.tipo}
                          </span>
                        </EspacoMeta>
                      </EspacoInfo>
                      
                      <ItemActions>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => handleEdit(espaco)}
                          title="Editar espaço"
                        >
                          <Edit2 size={16} />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => handleDelete(espaco._id)}
                          style={{ color: 'var(--error-600)' }}
                          title="Excluir espaço"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </ItemActions>
                    </EspacoItem>
                  ))}
                </EspacoList>
              )}
            </ListContent>
          </ListCard>
        </AdminGrid>
      </AdminContent>

      <style jsx="true">{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </PageContainer>
  );
};

export default EspacosAdminPage;