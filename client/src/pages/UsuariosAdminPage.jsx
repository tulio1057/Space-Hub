import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { 
  Users, 
  Edit, 
  Trash2, 
  Shield, 
  User, 
  Search, 
  Plus,
  Home,
  Calendar as CalendarIcon,
  Building,
  LogOut,
  ChevronDown,
  BarChart,
  Settings,
  RefreshCw,
  AlertCircle,
  Check,
  X,
  Mail,
  Phone,
  Clock,
  Eye,
  EyeOff,
  Save,
  Loader
} from 'lucide-react';
import useAuth from '../hooks/useAuth';
import api from '../services/api';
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
    display: flex;
    align-items: center;
    gap: 0.75rem;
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

const SearchBox = styled.div`
  display: flex;
  align-items: center;
  background: white;
  border: 1px solid ${props => props.theme.colors.neutral[300]};
  border-radius: 0.5rem;
  padding: 0.75rem 1rem;
  width: 100%;
  max-width: 400px;
  margin-bottom: 1.5rem;
  transition: all 0.2s;
  
  &:focus-within {
    border-color: ${props => props.theme.colors.primary[500]};
    box-shadow: 0 0 0 3px ${props => props.theme.colors.primary[100]};
  }
`;

const SearchInput = styled.input`
  border: none;
  outline: none;
  flex: 1;
  font-size: 0.875rem;
  background: transparent;
  color: ${props => props.theme.colors.neutral[700]};
  
  &::placeholder {
    color: ${props => props.theme.colors.neutral[500]};
  }
`;

const Table = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid ${props => props.theme.colors.neutral[200]};
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 2fr 2fr 1fr 1fr 1fr;
  background: ${props => props.theme.colors.neutral[50]};
  padding: 1rem 1.5rem;
  border-bottom: 2px solid ${props => props.theme.colors.neutral[200]};
  font-weight: 600;
  color: ${props => props.theme.colors.neutral[700]};
  font-size: 0.875rem;
  
  @media (max-width: 1024px) {
    grid-template-columns: 2fr 2fr 1fr 1fr;
    .data-cadastro {
      display: none;
    }
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
    .tipo, .data-cadastro {
      display: none;
    }
  }
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 2fr 1fr 1fr 1fr;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid ${props => props.theme.colors.neutral[200]};
  transition: background 0.2s;
  
  &:hover {
    background: ${props => props.theme.colors.neutral[50]};
  }
  
  &:last-child {
    border-bottom: none;
  }
  
  @media (max-width: 1024px) {
    grid-template-columns: 2fr 2fr 1fr 1fr;
    .data-cadastro-cell {
      display: none;
    }
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
    .tipo-cell, .data-cadastro-cell {
      display: none;
    }
  }
`;

const TableCell = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  
  @media (max-width: 768px) {
    &:first-child {
      grid-column: span 2;
    }
  }
`;

const UserInfo = styled.div`
  h4 {
    font-size: 0.875rem;
    font-weight: 600;
    color: ${props => props.theme.colors.neutral[900]};
    margin-bottom: 0.25rem;
  }
  
  p {
    font-size: 0.75rem;
    color: ${props => props.theme.colors.neutral[500]};
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }
`;

const RoleBadge = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.375rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  background: ${props => 
    props.role === 'admin' 
      ? props.theme.colors.primary[100] 
      : props.theme.colors.neutral[100]
  };
  color: ${props => 
    props.role === 'admin' 
      ? props.theme.colors.primary[700] 
      : props.theme.colors.neutral[700]
  };
  border: 1px solid ${props => 
    props.role === 'admin' 
      ? props.theme.colors.primary[200] 
      : props.theme.colors.neutral[300]
  };
  cursor: ${props => props.$disabled ? 'default' : 'pointer'};
  transition: all 0.2s;
  
  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  &:disabled {
    opacity: 0.6;
  }
`;

const ActionButtonsCell = styled.div`
  display: flex;
  gap: 0.5rem;
  
  @media (max-width: 768px) {
    grid-column: span 2;
    justify-content: flex-end;
    margin-top: 0.5rem;
  }
`;

const ActionButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: ${props => props.theme.colors.neutral[600]};
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: ${props => props.theme.colors.neutral[100]};
    color: ${props => props.theme.colors.neutral[900]};
  }
  
  &.delete:hover {
    background: ${props => props.theme.colors.error[100]};
    color: ${props => props.theme.colors.error[600]};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    background: transparent;
  }
`;

const LoadingState = styled.div`
  text-align: center;
  padding: 3rem;
  color: ${props => props.theme.colors.neutral[500]};
  
  svg {
    margin-bottom: 1rem;
    opacity: 0.5;
  }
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

const StatsContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
`;

const StatCard = styled.div`
  background: white;
  border-radius: 8px;
  padding: 1rem;
  border: 1px solid ${props => props.theme.colors.neutral[200]};
  min-width: 120px;
  
  .stat-value {
    font-size: 1.5rem;
    font-weight: 700;
    color: ${props => props.theme.colors.neutral[900]};
    margin-bottom: 0.25rem;
  }
  
  .stat-label {
    font-size: 0.75rem;
    color: ${props => props.theme.colors.neutral[500]};
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
`;

const UsuariosAdminPage = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [search, setSearch] = useState('');
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!isAdmin) return;
    fetchUsuarios();
  }, [isAdmin]);

  const fetchUsuarios = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/usuarios');
      const data = response.data.dados || response.data;
      setUsuarios(Array.isArray(data) ? data : []);
      setError('');
    } catch (err) {
      setError('Erro ao carregar usuários. Verifique se você tem permissão de administrador.');
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchUsuarios();
  };

  const handleDelete = async (id, nome) => {
    if (id === user._id) {
      setError('Você não pode excluir sua própria conta!');
      return;
    }

    if (window.confirm(`Tem certeza que deseja excluir o usuário "${nome}"?\nEsta ação não pode ser desfeita.`)) {
      try {
        await api.delete(`/api/usuarios/${id}`);
        setSuccess(`Usuário "${nome}" excluído com sucesso!`);
        fetchUsuarios();
      } catch (err) {
        setError(err.response?.data?.erro || 'Erro ao excluir usuário. Tente novamente.');
        console.error(err);
      }
    }
  };

  const handleToggleRole = async (id, currentRole, nome) => {
    if (id === user._id) {
      setError('Você não pode alterar sua própria permissão!');
      return;
    }

    const newRole = currentRole === 'admin' ? 'cliente' : 'admin';
    const roleText = newRole === 'admin' ? 'Administrador' : 'Cliente';
    
    if (window.confirm(`Alterar "${nome}" para ${roleText}?`)) {
      try {
        await api.put(`/api/usuarios/${id}`, { role: newRole });
        setSuccess(`Permissão de "${nome}" alterada para ${roleText}!`);
        fetchUsuarios();
      } catch (err) {
        setError(err.response?.data?.erro || 'Erro ao alterar permissão. Tente novamente.');
        console.error(err);
      }
    }
  };

  const handleEditUser = (usuario) => {
    setEditingUser({
      ...usuario,
      novaSenha: ''
    });
  };

  const handleSaveUser = async () => {
    if (!editingUser) return;

    try {
      const updateData = {
        nome: editingUser.nome,
        email: editingUser.email,
        role: editingUser.role
      };

      if (editingUser.novaSenha && editingUser.novaSenha.trim() !== '') {
        updateData.senha = editingUser.novaSenha;
      }

      await api.put(`/api/usuarios/${editingUser._id}`, updateData);
      setSuccess(`Usuário "${editingUser.nome}" atualizado com sucesso!`);
      setEditingUser(null);
      fetchUsuarios();
    } catch (err) {
      setError(err.response?.data?.erro || 'Erro ao atualizar usuário. Tente novamente.');
      console.error(err);
    }
  };

  const filteredUsuarios = usuarios.filter(usuario =>
    usuario.nome?.toLowerCase().includes(search.toLowerCase()) ||
    usuario.email?.toLowerCase().includes(search.toLowerCase()) ||
    usuario.role?.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total: usuarios.length,
    admins: usuarios.filter(u => u.role === 'admin').length,
    clientes: usuarios.filter(u => u.role === 'cliente').length,
    ativos: usuarios.length // Você pode adicionar lógica para usuários ativos
  };

  // Navegação
  const navigateToHome = () => {
    navigate("/");
  };

  const navigateToDashboard = () => {
    navigate("/dashboard");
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

  const navigateToRegister = () => {
    navigate("/register");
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
              <Shield size={24} />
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
            <Users size={24} />
            Gerenciar Usuários
          </Logo>
          
          <NavLinks>
            <NavButton onClick={navigateToAgenda}>
              <CalendarIcon size={18} />
              Agenda
            </NavButton>
            
            <NavButton onClick={navigateToDashboard}>
              <Home size={18} />
              Dashboard
            </NavButton>
            
            <NavButton onClick={navigateToProfile}>
              <User size={18} />
              Perfil
            </NavButton>
            
            <NavButton onClick={navigateToAdminDashboard}>
              <Shield size={18} />
              Admin
            </NavButton>
            
            <NavButton className="active" onClick={navigateToAdminUsuarios}>
              <Users size={18} />
              Usuários
            </NavButton>
            
            <NavButton onClick={navigateToAdminEspacos}>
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
                
                <DropdownItem onClick={navigateToDashboard}>
                  <Home size={16} />
                  Dashboard Geral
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

      {/*ADMIN CONTENT*/} 
      <AdminContent>
        <HeaderSection>
          <TitleSection>
            <h1>
              <Users size={28} />
              Gerenciamento de Usuários
            </h1>
            <p>Gerencie os usuários do sistema</p>
          </TitleSection>
          
          <ActionButtons>
            <RefreshButton onClick={handleRefresh} disabled={refreshing}>
              <RefreshCw size={16} className={refreshing ? 'spin' : ''} />
              {refreshing ? 'Atualizando...' : 'Atualizar'}
            </RefreshButton>
            
            <Button variant="primary" onClick={navigateToRegister}>
              <Plus size={18} />
              Novo Usuário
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

        {/* Estatísticas */}
        <StatsContainer>
          <StatCard>
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total de Usuários</div>
          </StatCard>
          
          <StatCard>
            <div className="stat-value">{stats.admins}</div>
            <div className="stat-label">Administradores</div>
          </StatCard>
          
          <StatCard>
            <div className="stat-value">{stats.clientes}</div>
            <div className="stat-label">Clientes</div>
          </StatCard>
          
          <StatCard>
            <div className="stat-value">{stats.ativos}</div>
            <div className="stat-label">Ativos</div>
          </StatCard>
        </StatsContainer>

        <SearchBox>
          <Search size={18} color="var(--neutral-500)" />
          <SearchInput
            type="text"
            placeholder="Buscar por nome, email ou tipo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </SearchBox>

        {loading ? (
          <LoadingState>
            <Loader size={48} />
            <div>Carregando usuários...</div>
          </LoadingState>
        ) : filteredUsuarios.length === 0 ? (
          <NoResults>
            <Users size={48} />
            <h3>Nenhum usuário encontrado</h3>
            <p>
              {search 
                ? 'Tente buscar com outros termos' 
                : 'Comece adicionando seu primeiro usuário'
              }
            </p>
            {!search && (
              <Button variant="primary" onClick={navigateToRegister} style={{ marginTop: '1rem' }}>
                <Plus size={18} />
                Adicionar Usuário
              </Button>
            )}
          </NoResults>
        ) : (
          <Table>
            <TableHeader>
              <div>Nome</div>
              <div>Email</div>
              <div className="tipo">Tipo</div>
              <div className="data-cadastro">Data de Cadastro</div>
              <div>Ações</div>
            </TableHeader>

            {filteredUsuarios.map((usuario) => (
              <TableRow key={usuario._id}>
                <TableCell>
                  <UserInfo>
                    <h4>
                      {usuario.nome}
                      {user._id === usuario._id && (
                        <span style={{ fontSize: '0.75rem', color: 'var(--primary-600)', marginLeft: '0.5rem' }}>
                          (Você)
                        </span>
                      )}
                    </h4>
                    {usuario.telefone && (
                      <p>
                        <Phone size={12} />
                        {usuario.telefone}
                      </p>
                    )}
                  </UserInfo>
                </TableCell>
                
                <TableCell>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Mail size={12} color="var(--neutral-500)" />
                    {usuario.email}
                  </div>
                </TableCell>
                
                <TableCell className="tipo-cell">
                  <RoleBadge 
                    role={usuario.role}
                    onClick={() => handleToggleRole(usuario._id, usuario.role, usuario.nome)}
                    $disabled={user._id === usuario._id}
                    title={user._id !== usuario._id ? 'Clique para alterar permissão' : 'Você não pode alterar sua própria permissão'}
                  >
                    {usuario.role === 'admin' ? <Shield size={12} /> : <User size={12} />}
                    {usuario.role === 'admin' ? 'Administrador' : 'Cliente'}
                  </RoleBadge>
                </TableCell>
                
                <TableCell className="data-cadastro-cell">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem' }}>
                    <Clock size={12} color="var(--neutral-500)" />
                    {usuario.createdAt ? new Date(usuario.createdAt).toLocaleDateString('pt-BR') : 'N/A'}
                  </div>
                </TableCell>
                
                <ActionButtonsCell>
                  <ActionButton 
                    title="Alterar Permissão"
                    onClick={() => handleToggleRole(usuario._id, usuario.role, usuario.nome)}
                    disabled={user._id === usuario._id}
                  >
                    <Shield size={18} />
                  </ActionButton>
                  
                  <ActionButton 
                    title="Editar Usuário" 
                    onClick={() => handleEditUser(usuario)}
                  >
                    <Edit size={18} />
                  </ActionButton>
                  
                  <ActionButton 
                    title="Excluir Usuário" 
                    className="delete"
                    onClick={() => handleDelete(usuario._id, usuario.nome)}
                    disabled={user._id === usuario._id}
                  >
                    <Trash2 size={18} />
                  </ActionButton>
                </ActionButtonsCell>
              </TableRow>
            ))}
          </Table>
        )}

        <div style={{ marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--neutral-500)' }}>
          Total: {filteredUsuarios.length} usuário{filteredUsuarios.length !== 1 ? 's' : ''}
        </div>
      </AdminContent>

      {/* Modal de Edição */}
      {editingUser && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000,
          padding: '1rem'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '2rem',
            width: '100%',
            maxWidth: '500px',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Editar Usuário</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <Label>Nome</Label>
                <Input
                  value={editingUser.nome}
                  onChange={(e) => setEditingUser({...editingUser, nome: e.target.value})}
                  placeholder="Nome completo"
                />
              </div>
              
              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  value={editingUser.email}
                  onChange={(e) => setEditingUser({...editingUser, email: e.target.value})}
                  placeholder="Email"
                />
              </div>
              
              <div>
                <Label>Nova Senha (deixe em branco para não alterar)</Label>
                <div style={{ position: 'relative' }}>
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={editingUser.novaSenha}
                    onChange={(e) => setEditingUser({...editingUser, novaSenha: e.target.value})}
                    placeholder="Nova senha"
                  />
                  <button 
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: 'var(--neutral-500)'
                    }}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              
              <div>
                <Label>Tipo de Usuário</Label>
                <Select
                  value={editingUser.role}
                  onChange={(e) => setEditingUser({...editingUser, role: e.target.value})}
                  disabled={editingUser._id === user._id}
                >
                  <option value="cliente">Cliente</option>
                  <option value="admin">Administrador</option>
                </Select>
                {editingUser._id === user._id && (
                  <p style={{ fontSize: '0.75rem', color: 'var(--neutral-500)', marginTop: '0.25rem' }}>
                    Você não pode alterar seu próprio tipo
                  </p>
                )}
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <Button variant="primary" onClick={handleSaveUser} style={{ flex: 1 }}>
                <Save size={18} />
                Salvar Alterações
              </Button>
              <Button variant="outline" onClick={() => setEditingUser(null)} style={{ flex: 1 }}>
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      )}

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
  
  &:disabled {
    background-color: ${props => props.theme.colors.neutral[100]};
    cursor: not-allowed;
  }
`;

export default UsuariosAdminPage;