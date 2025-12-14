import React, { useState, useEffect, useCallback } from "react";
import styled from 'styled-components';
import useAuth from '../hooks/useAuth';
import PageContainer from '../components/layout/PageContainer';
import { Button } from '../components/ui/Button';
import { Input, Label, FormGroup, Textarea, ErrorMessage } from '../components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Shield, 
  Key, 
  Camera, 
  Save, 
  X,
  CheckCircle,
  AlertCircle,
  Edit2,
  Lock,
  Building,
  Clock,
  Home,
  Calendar as CalendarIcon,
  Users,
  Settings,
  LogOut,
  ChevronDown,
  BarChart,
  Package,
  FileText
} from 'lucide-react';
import { useNavigate } from "react-router-dom";

const ProfileContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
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

// ========== PROFILE HEADER ==========
const ProfileHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid ${props => props.theme.colors.neutral[200]};
  
  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    gap: 1.5rem;
  }
`;

const AvatarContainer = styled.div`
  position: relative;
`;

const Avatar = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary[600]} 0%, ${props => props.theme.colors.secondary[600]} 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 3rem;
  font-weight: 700;
  box-shadow: ${props => props.theme.shadows.lg};
`;

const AvatarUpload = styled.label`
  position: absolute;
  bottom: 0;
  right: 0;
  width: 40px;
  height: 40px;
  background: ${props => props.theme.colors.neutral[800]};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: ${props => props.theme.colors.neutral[900]};
    transform: scale(1.1);
  }
  
  input {
    display: none;
  }
`;

const UserInfo = styled.div`
  flex: 1;
  
  h1 {
    font-size: 2rem;
    margin-bottom: 0.5rem;
    color: ${props => props.theme.colors.neutral[900]};
  }
  
  p {
    color: ${props => props.theme.colors.neutral[500]};
    margin-bottom: 0.5rem;
  }
`;

const UserMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-top: 1rem;
  
  span {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    color: ${props => props.theme.colors.neutral[600]};
  }
`;

const ProfileGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const ProfileCard = styled(Card)``;

const Section = styled.div`
  margin-bottom: 2rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  
  h2 {
    font-size: 1.25rem;
    color: ${props => props.theme.colors.neutral[900]};
    margin: 0;
  }
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Alert = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem;
  border-radius: ${props => props.theme.radii.lg};
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
  
  &.success {
    background: ${props => props.theme.colors.success[50]};
    border: 1px solid ${props => props.theme.colors.success[200]};
    color: ${props => props.theme.colors.success[700]};
  }
  
  &.error {
    background: ${props => props.theme.colors.error[50]};
    border: 1px solid ${props => props.theme.colors.error[200]};
    color: ${props => props.theme.colors.error[700]};
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
`;

const StatItem = styled.div`
  text-align: center;
  padding: 1.5rem 1rem;
  background: ${props => props.theme.colors.neutral[50]};
  border-radius: ${props => props.theme.radii.lg};
  border: 1px solid ${props => props.theme.colors.neutral[200]};
  
  .stat-value {
    font-size: 2rem;
    font-weight: 700;
    color: ${props => props.theme.colors.primary[600]};
    line-height: 1;
    margin-bottom: 0.5rem;
  }
  
  .stat-label {
    font-size: 0.75rem;
    color: ${props => props.theme.colors.neutral[500]};
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
`;

const RecentActivity = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1.5rem;
`;

const ActivityItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: ${props => props.theme.colors.neutral[50]};
  border-radius: ${props => props.theme.radii.lg};
  border: 1px solid ${props => props.theme.colors.neutral[200]};
  
  svg {
    flex-shrink: 0;
    color: ${props => props.theme.colors.primary[500]};
  }
`;

const ActivityContent = styled.div`
  flex: 1;
  
  h4 {
    font-size: 0.875rem;
    font-weight: 600;
    margin-bottom: 0.25rem;
    color: ${props => props.theme.colors.neutral[900]};
  }
  
  p {
    font-size: 0.75rem;
    color: ${props => props.theme.colors.neutral[500]};
  }
`;

const ActivityTime = styled.div`
  font-size: 0.75rem;
  color: ${props => props.theme.colors.neutral[400]};
`;

const ProfilePage = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [passwordEditing, setPasswordEditing] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    departamento: '',
    cargo: '',
    bio: '',
  });
  
  const [passwordData, setPasswordData] = useState({
    senhaAtual: '',
    novaSenha: '',
    confirmarSenha: '',
  });
  
  const [userStats, setUserStats] = useState({
    totalReservas: 0,
    reservasMes: 0,
    horasTotais: 0,
    espacosUsados: 0,
  });
  
  const [recentActivities, setRecentActivities] = useState([]);

  // Funções carregadas com useCallback para evitar problemas de dependência
  const loadUserData = useCallback(() => {
    setFormData({
      nome: user?.nome || '',
      email: user?.email || '',
      telefone: user?.telefone || '',
      departamento: user?.departamento || '',
      cargo: user?.cargo || '',
      bio: user?.bio || '',
    });
  }, [user]);

  const loadUserStats = useCallback(async () => {
    try {
      setUserStats({
        totalReservas: 24,
        reservasMes: 8,
        horasTotais: 56,
        espacosUsados: 5,
      });
    } catch (error) {
      console.error("Erro ao carregar estatísticas:", error);
    }
  }, []);

  const loadRecentActivities = useCallback(async () => {
    try {
      setRecentActivities([
        {
          id: 1,
          tipo: "reserva",
          descricao: "Reservou Sala de Reunião A",
          data: "Hoje, 10:30",
        },
        {
          id: 2,
          tipo: "reserva",
          descricao: "Cancelou reserva no Auditório",
          data: "Ontem, 15:45",
        },
        {
          id: 3,
          tipo: "atualizacao",
          descricao: "Atualizou informações do perfil",
          data: "2 dias atrás",
        },
        {
          id: 4,
          tipo: "reserva",
          descricao: "Reservou Laboratório 2",
          data: "3 dias atrás",
        },
      ]);
    } catch (error) {
      console.error("Erro ao carregar atividades:", error);
    }
  }, []);

  useEffect(() => {
    if (user) {
      loadUserData();
      loadUserStats();
      loadRecentActivities();
    }
  }, [user, loadUserData, loadUserStats, loadRecentActivities]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      setTimeout(() => {
        setSuccess("Perfil atualizado com sucesso!");
        setEditing(false);
        setLoading(false);
      }, 1000);
    } catch (error) {
      setError(error.response?.data?.message || "Erro ao atualizar perfil");
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    if (passwordData.novaSenha !== passwordData.confirmarSenha) {
      setError('As senhas não coincidem');
      setLoading(false);
      return;
    }

    if (passwordData.novaSenha.length < 6) {
      setError('A nova senha deve ter pelo menos 6 caracteres');
      setLoading(false);
      return;
    }

    try {
      setTimeout(() => {
        setSuccess("Senha alterada com sucesso!");
        setPasswordEditing(false);
        setPasswordData({
          senhaAtual: "",
          novaSenha: "",
          confirmarSenha: "",
        });
        setLoading(false);
      }, 1000);
    } catch (error) {
      setError(error.response?.data?.message || "Erro ao alterar senha");
      setLoading(false);
    }
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    console.log("Upload de avatar:", file);
  };

  const getUserInitial = () => {
    if (!user?.nome) return 'U';
    return user.nome.charAt(0).toUpperCase();
  };

  const getMemberSinceDate = () => {
    const createdAt = user?.createdAt
      ? new Date(user.createdAt)
      : new Date();
    return createdAt.toLocaleDateString("pt-BR");
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Navegação para outras páginas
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

  if (!user) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--neutral-50)' }}>
        <Navbar>
          <NavContent>
            <Logo onClick={navigateToHome}>
              <CalendarIcon size={24} />
              Sistema de Gerenciamento
            </Logo>
          </NavContent>
        </Navbar>
        <div style={{ textAlign: 'center', padding: '6rem 1rem' }}>
          <User size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
          <h2>Faça login para acessar seu perfil</h2>
          <p style={{ marginBottom: '1.5rem', color: 'var(--neutral-500)' }}>
            Você precisa estar logado para ver e editar seu perfil.
          </p>
          <Button onClick={() => navigate('/login')}>
            Fazer Login
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--neutral-50)' }}>
      {/*NAVBAR*/}
      <Navbar>
        <NavContent>
          <Logo onClick={navigateToHome}>
            <CalendarIcon size={24} />
            Sistema de Gerenciamento
          </Logo>
          
          <NavLinks>
            <NavButton onClick={navigateToAgenda}>
              <CalendarIcon size={18} />
              Agenda
            </NavButton>
            
            <NavButton className="active" onClick={navigateToProfile}>
              <User size={18} />
              Perfil
            </NavButton>
            
            {isAdmin && (
              <>
                <NavButton onClick={navigateToAdminDashboard}>
                  <Shield size={18} />
                  Admin
                </NavButton>
                
                <NavButton onClick={navigateToAdminEspacos}>
                  <Settings size={18} />
                  Espaços
                </NavButton>
              </>
            )}
            
            <UserMenu>
              <UserButton onClick={() => setUserDropdownOpen(!userDropdownOpen)}>
                <UserAvatar>
                  {getUserInitial()}
                </UserAvatar>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontSize: "0.875rem", fontWeight: "600", color: "var(--neutral-900)" }}>
                    {user?.nome || "Usuário"}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--neutral-500)" }}>
                    {user?.role === "admin" ? "Administrador" : "Usuário"}
                  </div>
                </div>
                <ChevronDown size={16} />
              </UserButton>
              
              <Dropdown $open={userDropdownOpen}>
                <DropdownHeader>
                  {user?.email || "usuario@email.com"}
                </DropdownHeader>
                
                <DropdownItem onClick={navigateToProfile}>
                  <User size={16} />
                  Meu Perfil
                </DropdownItem>
                
                <DropdownItem onClick={navigateToAgenda}>
                  <CalendarIcon size={16} />
                  Agenda
                </DropdownItem>
                
                {isAdmin && (
                  <>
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
                      <Settings size={16} />
                      Gerenciar Espaços
                    </DropdownItem>
                  </>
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

      {/*CONTEÚDO DO PERFIL*/}
      <div style={{ padding: '2rem' }}>
        <ProfileContainer>
          {success && (
            <Alert className="success">
              <CheckCircle size={18} />
              <span>{success}</span>
            </Alert>
          )}

          {error && (
            <Alert className="error">
              <AlertCircle size={18} />
              <span>{error}</span>
            </Alert>
          )}

          <ProfileHeader>
            <AvatarContainer>
              <Avatar>
                {getUserInitial()}
              </Avatar>
              <AvatarUpload>
                <Camera size={20} />
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleAvatarUpload}
                />
              </AvatarUpload>
            </AvatarContainer>
            
            <UserInfo>
              <h1>{user.nome}</h1>
              <p>{user.email}</p>
              <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Shield size={16} />
                {user.role === 'admin' ? 'Administrador' : 'Usuário'}
              </p>
              
              <UserMeta>
                {user.telefone && (
                  <span>
                    <Phone size={16} />
                    {user.telefone}
                  </span>
                )}
                {user.departamento && (
                  <span>
                    <Building size={16} />
                    {user.departamento}
                  </span>
                )}
                <span>
                  <Calendar size={16} />
                  Membro desde {getMemberSinceDate()}
                </span>
              </UserMeta>

              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem' }}>
                {editing ? (
                  <>
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setEditing(false);
                        loadUserData();
                        setError('');
                        setSuccess('');
                      }}
                    >
                      <X size={18} />
                      Cancelar
                    </Button>
                    <Button 
                      type="submit" 
                      form="profile-form"
                      disabled={loading}
                    >
                      <Save size={18} />
                      {loading ? 'Salvando...' : 'Salvar Alterações'}
                    </Button>
                  </>
                ) : (
                  <Button onClick={() => setEditing(true)}>
                    <Edit2 size={18} />
                    Editar Perfil
                  </Button>
                )}
              </div>
            </UserInfo>
          </ProfileHeader>

          <ProfileGrid>
            {/* Coluna Esquerda - Formulário e Estatísticas */}
            <div>
              <ProfileCard>
                <CardHeader>
                  <CardTitle>Informações Pessoais</CardTitle>
                  <CardDescription>
                    Atualize suas informações de contato e perfil
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <form id="profile-form" onSubmit={handleSubmit}>
                    <Section>
                      <SectionHeader>
                        <h2>Dados Básicos</h2>
                      </SectionHeader>
                      
                      <FormRow>
                        <FormGroup>
                          <Label htmlFor="nome">
                            <User size={14} /> Nome Completo
                          </Label>
                          <Input
                            id="nome"
                            name="nome"
                            value={formData.nome}
                            onChange={handleChange}
                            disabled={!editing}
                            required
                          />
                        </FormGroup>
                        
                        <FormGroup>
                          <Label htmlFor="email">
                            <Mail size={14} /> Email
                          </Label>
                          <Input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            disabled={!editing}
                            required
                          />
                        </FormGroup>
                      </FormRow>
                      
                      <FormRow>
                        <FormGroup>
                          <Label htmlFor="telefone">
                            <Phone size={14} /> Telefone
                          </Label>
                          <Input
                            id="telefone"
                            name="telefone"
                            value={formData.telefone}
                            onChange={handleChange}
                            disabled={!editing}
                            placeholder="(11) 99999-9999"
                          />
                        </FormGroup>
                        
                        <FormGroup>
                          <Label htmlFor="cargo">
                            <User size={14} /> Cargo
                          </Label>
                          <Input
                            id="cargo"
                            name="cargo"
                            value={formData.cargo}
                            onChange={handleChange}
                            disabled={!editing}
                            placeholder="Ex: Gerente, Analista"
                          />
                        </FormGroup>
                      </FormRow>
                      
                      <FormGroup>
                        <Label htmlFor="departamento">
                          <Building size={14} /> Departamento
                        </Label>
                        <Input
                          id="departamento"
                          name="departamento"
                          value={formData.departamento}
                          onChange={handleChange}
                          disabled={!editing}
                          placeholder="Ex: TI, RH, Marketing"
                        />
                      </FormGroup>
                      
                      <FormGroup>
                        <Label htmlFor="bio">Biografia</Label>
                        <Textarea
                          id="bio"
                          name="bio"
                          value={formData.bio}
                          onChange={handleChange}
                          disabled={!editing}
                          placeholder="Conte um pouco sobre você..."
                          rows="4"
                        />
                      </FormGroup>
                    </Section>
                  </form>
                </CardContent>
              </ProfileCard>
            </div>

            {/* Coluna Direita - Segurança e Atividades */}
            <div>
              {/* Segurança */}
              <ProfileCard>
                <CardHeader>
                  <CardTitle>Segurança</CardTitle>
                  <CardDescription>
                    Gerencie sua senha e segurança da conta
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  {passwordEditing ? (
                    <form onSubmit={handlePasswordSubmit}>
                      <FormGroup>
                        <Label htmlFor="senhaAtual">
                          <Key size={14} /> Senha Atual
                        </Label>
                        <Input
                          type="password"
                          id="senhaAtual"
                          name="senhaAtual"
                          value={passwordData.senhaAtual}
                          onChange={handlePasswordChange}
                          required
                        />
                      </FormGroup>
                      
                      <FormGroup>
                        <Label htmlFor="novaSenha">
                          <Lock size={14} /> Nova Senha
                        </Label>
                        <Input
                          type="password"
                          id="novaSenha"
                          name="novaSenha"
                          value={passwordData.novaSenha}
                          onChange={handlePasswordChange}
                          required
                        />
                      </FormGroup>
                      
                      <FormGroup>
                        <Label htmlFor="confirmarSenha">
                          <Lock size={14} /> Confirmar Nova Senha
                        </Label>
                        <Input
                          type="password"
                          id="confirmarSenha"
                          name="confirmarSenha"
                          value={passwordData.confirmarSenha}
                          onChange={handlePasswordChange}
                          required
                        />
                      </FormGroup>
                      
                      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                        <Button 
                          type="submit" 
                          disabled={loading}
                        >
                          {loading ? 'Alterando...' : 'Alterar Senha'}
                        </Button>
                        <Button 
                          type="button" 
                          variant="outline"
                          onClick={() => {
                            setPasswordEditing(false);
                            setPasswordData({
                              senhaAtual: '',
                              novaSenha: '',
                              confirmarSenha: '',
                            });
                            setError('');
                          }}
                        >
                          Cancelar
                        </Button>
                      </div>
                    </form>
                  ) : (
                    <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                      <Lock size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                      <h3 style={{ marginBottom: '0.5rem' }}>Senha</h3>
                      <p style={{ marginBottom: '1.5rem', color: 'var(--neutral-500)' }}>
                        Última alteração: há 30 dias
                      </p>
                      <Button onClick={() => setPasswordEditing(true)}>
                        Alterar Senha
                      </Button>
                    </div>
                  )}
                </CardContent>
              </ProfileCard>

              {/* Ações Rápidas */}
              <ProfileCard style={{ marginTop: '2rem' }}>
                <CardHeader>
                  <CardTitle>Ações Rápidas</CardTitle>
                </CardHeader>
                
                <CardContent>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <Button variant="outline" style={{ justifyContent: 'flex-start' }} onClick={navigateToAgenda}>
                      <CalendarIcon size={18} />
                      Nova Reserva
                    </Button>
                    {isAdmin && (
                      <>
                        <Button variant="outline" style={{ justifyContent: 'flex-start' }} onClick={navigateToAdminDashboard}>
                          <Shield size={18} />
                          Painel Admin
                        </Button>
                        <Button variant="outline" style={{ justifyContent: 'flex-start' }} onClick={navigateToAdminEspacos}>
                          <Settings size={18} />
                          Gerenciar Espaços
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </ProfileCard>
            </div>
          </ProfileGrid>
        </ProfileContainer>
      </div>
    </div>
  );
};

export default ProfilePage;