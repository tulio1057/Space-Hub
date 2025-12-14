import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { 
  Users, 
  Building, 
  Calendar, 
  BarChart3, 
  Settings, 
  Home,
  Shield,
  User,
  LogOut,
  ChevronDown,
  Clock,
  TrendingUp,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  XCircle,
  Menu // Novo ícone para hamburger
} from 'lucide-react';
import useAuth from '../hooks/useAuth';
import api from '../services/api';
import { useNavigate } from "react-router-dom";
import moment from "moment";

// ========== STYLED COMPONENTS RESPONSIVOS ==========
const PageContainer = styled.div`
  min-height: 100vh;
  background: #f8fafc;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
`;

// ========== NAVBAR RESPONSIVA ==========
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
    left: ${props => props.$open ? '0' : '-100%'};
    width: 100%;
    height: calc(100vh - 70px);
    background: white;
    flex-direction: column;
    justify-content: flex-start;
    padding: 2rem 1rem;
    transition: left 0.3s ease;
    box-shadow: 0 10px 15px rgba(0,0,0,0.1);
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
  display: ${props => props.$open ? 'block' : 'none'};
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

// ========== CONTAINER PRINCIPAL ==========
const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem 1rem;

  @media (max-width: 768px) {
    padding: 1.5rem 1rem;
  }
`;

const HeaderSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 1.875rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 1.6rem;
  }
`;

const Subtitle = styled.p`
  color: #64748b;
  font-size: 1.125rem;
  margin: 0.5rem 0 0;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const WelcomeCard = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 1rem;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);

  @media (max-width: 640px) {
    padding: 1.5rem;
  }
`;

const WelcomeText = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: white;

  @media (max-width: 640px) {
    font-size: 1.35rem;
  }
`;

const WelcomeDescription = styled.p`
  opacity: 0.9;
  margin-bottom: 1.5rem;
  font-size: 1rem;
`;

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const AdminCard = styled.div`
  background: white;
  border-radius: 0.75rem;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
  border: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    border-color: #c7d2fe;
  }
`;

const CardIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 0.75rem;
  background: #e0e7ff;
  color: #4f46e5;
  margin-bottom: 1rem;
`;

const CardTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 0.5rem;
`;

const CardDescription = styled.p`
  color: #64748b;
  font-size: 0.875rem;
  line-height: 1.5;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
  margin-top: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  background: white;
  border-radius: 0.75rem;
  padding: 1.25rem;
  border: 1px solid #e2e8f0;
  border-left: 4px solid ${props => props.$color === 'primary' ? '#667eea' : props.$color === 'secondary' ? '#764ba2' : props.$color === 'success' ? '#10b981' : '#f59e0b'};
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.25rem;
`;

const StatLabel = styled.div`
  font-size: 0.875rem;
  color: #64748b;
  font-weight: 500;
`;

const StatChange = styled.div`
  font-size: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  margin-top: 0.5rem;
  color: #16a34a;
`;

const QuickActions = styled.div`
  margin-top: 2rem;
  padding: 1.5rem;
  background: #f8fafc;
  border-radius: 0.75rem;
`;

const QuickActionsTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 1rem;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;

  @media (max-width: 640px) {
    flex-direction: column;
  }
`;

const ActionButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #475569;
  font-weight: 500;
  transition: all 0.2s;
  cursor: pointer;

  &:hover {
    background: #e0e7ff;
    border-color: #c7d2fe;
    color: #4f46e5;
  }

  @media (max-width: 640px) {
    width: 100%;
    justify-content: center;
  }
`;

const RefreshButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: #e0e7ff;
  color: #4f46e5;
  border: 1px solid #c7d2fe;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #c7d2fe;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const RecentReservations = styled.div`
  margin-top: 3rem;
`;

const ReservationsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const ReservationsTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0;

  @media (max-width: 640px) {
    font-size: 1.35rem;
  }
`;

const ReservationsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const ReservationCard = styled.div`
  background: white;
  border-radius: 0.75rem;
  padding: 1rem;
  border: 1px solid #e2e8f0;
`;

const ReservationTitle = styled.h4`
  font-size: 0.975rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 0.5rem;
`;

const ReservationInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.825rem;
  color: #64748b;
  margin-bottom: 0.25rem;
`;

const ReservationStatus = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.5rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 500;

  &.confirmed {
    background: #f0fdf4;
    color: #16a34a;
  }

  &.pending {
    background: #fffbeb;
    color: #f59e0b;
  }

  &.cancelled {
    background: #fef2f2;
    color: #dc2626;
  }
`;

// ========== COMPONENTE PRINCIPAL ==========
const DashboardAdminPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [stats, setStats] = useState({
    totalUsuarios: 0,
    totalEspacos: 0,
    totalReservas: 0,
    reservasHoje: 0,
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [recentReservas, setRecentReservas] = useState([]);

  // Fecha menu mobile ao redimensionar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) setMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [reservasRes, espacosRes, usuariosRes] = await Promise.allSettled([
        api.get('/api/reservas'),
        api.get('/api/espacos'),
        api.get('/api/usuarios')
      ]);

      let reservas = [], espacos = [], usuarios = [];

      if (reservasRes.status === 'fulfilled') {
        reservas = reservasRes.value.data.dados || reservasRes.value.data || [];
      }
      if (espacosRes.status === 'fulfilled') {
        espacos = espacosRes.value.data.dados || espacosRes.value.data || [];
      }
      if (usuariosRes.status === 'fulfilled') {
        usuarios = usuariosRes.value.data.dados || usuariosRes.value.data || [];
      }

      const hoje = moment().startOf('day');
      const reservasHoje = reservas.filter(r => moment(r.inicio).isSame(hoje, 'day')).length;

      const reservasEnriquecidas = reservas.map(reserva => {
        const usuario = usuarios.find(u => u._id === reserva.usuarioId);
        const espaco = espacos.find(e => e._id === reserva.espacoId);
        return {
          ...reserva,
          usuarioNome: usuario?.nome || usuario?.email || 'Usuário não encontrado',
          espacoNome: espaco?.nome || 'Espaço não encontrado',
        };
      }).sort((a, b) => moment(b.inicio).valueOf() - moment(a.inicio).valueOf());

      setStats({
        totalUsuarios: usuarios.length,
        totalEspacos: espacos.length,
        totalReservas: reservas.length,
        reservasHoje,
      });

      setRecentReservas(reservasEnriquecidas.slice(0, 6));
    } catch (error) {
      console.error('Erro ao buscar dados:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchDashboardData();
  };

  const formatDateTime = (dateString) => moment(dateString).format('DD/MM HH:mm');

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmada': return <CheckCircle size={14} />;
      case 'pendente': return <AlertCircle size={14} />;
      case 'cancelada': return <XCircle size={14} />;
      default: return <Clock size={14} />;
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'confirmada': return 'confirmed';
      case 'pendente': return 'pending';
      case 'cancelada': return 'cancelled';
      default: return 'confirmed';
    }
  };

  const getUserInitial = () => user?.nome ? user.nome.charAt(0).toUpperCase() : 'A';

  if (loading && !refreshing) {
    return (
      <PageContainer>
        <Navbar>
          <NavContent>
            <Logo onClick={() => navigate("/")}>
              <Shield size={24} />
              Painel Administrativo
            </Logo>
          </NavContent>
        </Navbar>
        <Container>
          <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
            <div>Carregando painel administrativo...</div>
          </div>
        </Container>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      {/* NAVBAR */}
      <Navbar>
        <NavContent>
          <Logo onClick={() => navigate("/")}>
            <Shield size={24} />
            Painel Administrativo
          </Logo>

          <MobileMenuButton onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu size={28} />
          </MobileMenuButton>

          <NavLinks $open={mobileMenuOpen}>
            <NavButton onClick={() => navigate("/")}>
              <Calendar size={18} /> Agenda
            </NavButton>
            <NavButton onClick={() => navigate("/profile")}>
              <User size={18} /> Perfil
            </NavButton>
            <NavButton className="active" onClick={() => navigate("/admin/dashboard")}>
              <Shield size={18} /> Admin
            </NavButton>
            <NavButton onClick={() => navigate("/admin/espacos")}>
              <Building size={18} /> Espaços
            </NavButton>

            <UserMenu>
              <UserButton onClick={() => setUserDropdownOpen(!userDropdownOpen)}>
                <UserAvatar>{getUserInitial()}</UserAvatar>
                <div style={{ textAlign: "left", flex: 1 }}>
                  <div style={{ fontWeight: "600", color: "#1e293b" }}>
                    {user?.nome || "Admin"}
                  </div>
                  <div style={{ fontSize: "0.875rem", color: "#64748b" }}>
                    Administrador
                  </div>
                </div>
                <ChevronDown size={16} />
              </UserButton>

              <Dropdown $open={userDropdownOpen}>
                <DropdownHeader>{user?.email || "admin@email.com"}</DropdownHeader>
                <DropdownItem onClick={() => navigate("/profile")}>
                  <User size={16} /> Meu Perfil
                </DropdownItem>
                <DropdownItem onClick={() => navigate("/")}>
                  <Calendar size={16} /> Agenda
                </DropdownItem>
                <DropdownHeader>Administração</DropdownHeader>
                <DropdownItem onClick={() => navigate("/admin/dashboard")}>
                  <Shield size={16} /> Painel Admin
                </DropdownItem>
                <DropdownItem onClick={() => navigate("/admin/usuarios")}>
                  <Users size={16} /> Gerenciar Usuários
                </DropdownItem>
                <DropdownItem onClick={() => navigate("/admin/espacos")}>
                  <Building size={16} /> Gerenciar Espaços
                </DropdownItem>
                <DropdownItem className="danger" onClick={() => { logout(); navigate("/login"); }}>
                  <LogOut size={16} /> Sair
                </DropdownItem>
              </Dropdown>
            </UserMenu>
          </NavLinks>
        </NavContent>
      </Navbar>

      {/* CONTEÚDO PRINCIPAL */}
      <Container>
        <HeaderSection>
          <div>
            <Title>Painel Administrativo</Title>
            <Subtitle>Gerencie todo o sistema de espaços e reservas</Subtitle>
          </div>
          <RefreshButton onClick={handleRefresh} disabled={refreshing}>
            <RefreshCw size={16} style={{ animation: refreshing ? 'spin 1s linear infinite' : 'none' }} />
            {refreshing ? 'Atualizando...' : 'Atualizar'}
          </RefreshButton>
        </HeaderSection>

        <WelcomeCard>
          <WelcomeText>Bem-vindo, {user?.nome || 'Administrador'}! 👋</WelcomeText>
          <WelcomeDescription>
            Você está no painel de controle do sistema. Aqui você pode gerenciar usuários, espaços, reservas e muito mais.
          </WelcomeDescription>
          <ActionButton onClick={() => navigate("/")}>
            <Home size={16} />
            Voltar para o site principal
          </ActionButton>
        </WelcomeCard>

        <CardsGrid>
          <AdminCard onClick={() => navigate("/admin/usuarios")}>
            <CardIcon><Users size={24} /></CardIcon>
            <CardTitle>Gerenciar Usuários</CardTitle>
            <CardDescription>Visualize, edite ou remova contas de usuários do sistema.</CardDescription>
          </AdminCard>

          <AdminCard onClick={() => navigate("/admin/espacos")}>
            <CardIcon><Building size={24} /></CardIcon>
            <CardTitle>Gerenciar Espaços</CardTitle>
            <CardDescription>Adicione, edite ou configure espaços disponíveis para reserva.</CardDescription>
          </AdminCard>

          <AdminCard onClick={() => navigate("/")}>
            <CardIcon><Calendar size={24} /></CardIcon>
            <CardTitle>Gerenciar Reservas</CardTitle>
            <CardDescription>Visualize e gerencie todas as reservas do sistema.</CardDescription>
          </AdminCard>

          <AdminCard onClick={() => alert('Configurações do sistema - Em desenvolvimento')}>
            <CardIcon><Settings size={24} /></CardIcon>
            <CardTitle>Configurações</CardTitle>
            <CardDescription>Configure opções gerais e permissões do sistema.</CardDescription>
          </AdminCard>
        </CardsGrid>

        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem', color: '#1e293b' }}>
            Estatísticas do Sistema
          </h2>
          <StatsGrid>
            <StatCard $color="primary">
              <StatValue>{stats.totalUsuarios}</StatValue>
              <StatLabel>Usuários Registrados</StatLabel>
              <StatChange><TrendingUp size={14} /> Ativos no sistema</StatChange>
            </StatCard>
            <StatCard $color="secondary">
              <StatValue>{stats.totalEspacos}</StatValue>
              <StatLabel>Espaços Cadastrados</StatLabel>
              <StatChange><TrendingUp size={14} /> Disponíveis</StatChange>
            </StatCard>
            <StatCard $color="success">
              <StatValue>{stats.totalReservas}</StatValue>
              <StatLabel>Reservas Totais</StatLabel>
              <StatChange><TrendingUp size={14} /> Realizadas</StatChange>
            </StatCard>
            <StatCard $color="warning">
              <StatValue>{stats.reservasHoje}</StatValue>
              <StatLabel>Reservas Hoje</StatLabel>
              <StatChange><TrendingUp size={14} /> Para hoje</StatChange>
            </StatCard>
          </StatsGrid>
        </div>

        <QuickActions>
          <QuickActionsTitle>Ações Rápidas</QuickActionsTitle>
          <ActionButtons>
            <ActionButton onClick={() => navigate("/admin/usuarios?action=create")}>
              <Users size={16} /> Adicionar Novo Usuário
            </ActionButton>
            <ActionButton onClick={() => navigate("/admin/espacos?action=create")}>
              <Building size={16} /> Adicionar Novo Espaço
            </ActionButton>
            <ActionButton onClick={() => navigate("/")}>
              <Calendar size={16} /> Ver Reservas Pendentes
            </ActionButton>
            <ActionButton onClick={() => alert('Relatório gerado com sucesso!')}>
              <BarChart3 size={16} /> Gerar Relatório
            </ActionButton>
          </ActionButtons>
        </QuickActions>

        <RecentReservations>
          <ReservationsHeader>
            <ReservationsTitle>Reservas Recentes</ReservationsTitle>
            <ActionButton onClick={() => navigate("/")}>
              Ver Todas as Reservas
            </ActionButton>
          </ReservationsHeader>

          <ReservationsGrid>
            {recentReservas.slice(0, 4).map(reserva => (
              <ReservationCard key={reserva._id}>
                <ReservationTitle>{reserva.espacoNome}</ReservationTitle>
                <ReservationInfo><User size={14} /> {reserva.usuarioNome}</ReservationInfo>
                <ReservationInfo><Calendar size={14} /> {formatDateTime(reserva.inicio)} - {moment(reserva.fim).format('HH:mm')}</ReservationInfo>
                <ReservationInfo>
                  <ReservationStatus className={getStatusClass(reserva.status || 'confirmada')}>
                    {getStatusIcon(reserva.status || 'confirmada')}
                    {reserva.status || 'confirmada'}
                  </ReservationStatus>
                </ReservationInfo>
                {reserva.proposito && (
                  <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', fontStyle: 'italic', color: '#64748b' }}>
                    "{reserva.proposito}"
                  </div>
                )}
              </ReservationCard>
            ))}
          </ReservationsGrid>
        </RecentReservations>
      </Container>

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </PageContainer>
  );
};

export default DashboardAdminPage;