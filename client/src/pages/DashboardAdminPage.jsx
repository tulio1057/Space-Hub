import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Users, Building, Calendar, BarChart3, Settings, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import api from '../services/api';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
`;

const Header = styled.div`
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 1.875rem;
  font-weight: 700;
  color: ${props => props.theme.colors.neutral[900]};
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  color: ${props => props.theme.colors.neutral[600]};
  font-size: 1.125rem;
`;

const WelcomeCard = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 1rem;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
`;

const WelcomeText = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

const WelcomeDescription = styled.p`
  opacity: 0.9;
  margin-bottom: 1.5rem;
`;

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
`;

const AdminCard = styled(Link)`
  background: white;
  border-radius: 0.75rem;
  padding: 1.5rem;
  text-decoration: none;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
  border: 1px solid ${props => props.theme.colors.neutral[200]};
  display: flex;
  flex-direction: column;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    border-color: ${props => props.theme.colors.primary[300]};
  }
`;

const CardIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 0.75rem;
  background: ${props => props.theme.colors.primary[100]};
  color: ${props => props.theme.colors.primary[600]};
  margin-bottom: 1rem;
`;

const CardContent = styled.div`
  flex: 1;
`;

const CardTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: ${props => props.theme.colors.neutral[900]};
  margin-bottom: 0.5rem;
`;

const CardDescription = styled.p`
  color: ${props => props.theme.colors.neutral[600]};
  font-size: 0.875rem;
  line-height: 1.5;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
  margin-top: 2rem;
`;

const StatCard = styled.div`
  background: white;
  border-radius: 0.75rem;
  padding: 1.25rem;
  border: 1px solid ${props => props.theme.colors.neutral[200]};
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: ${props => props.theme.colors.neutral[900]};
  margin-bottom: 0.25rem;
`;

const StatLabel = styled.div`
  font-size: 0.875rem;
  color: ${props => props.theme.colors.neutral[600]};
  font-weight: 500;
`;

const QuickActions = styled.div`
  margin-top: 2rem;
  padding: 1.5rem;
  background: ${props => props.theme.colors.neutral[50]};
  border-radius: 0.75rem;
`;

const QuickActionsTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: ${props => props.theme.colors.neutral[900]};
  margin-bottom: 1rem;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const ActionButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  background: white;
  border: 1px solid ${props => props.theme.colors.neutral[300]};
  border-radius: 0.5rem;
  text-decoration: none;
  color: ${props => props.theme.colors.neutral[700]};
  font-weight: 500;
  transition: all 0.2s;
  
  &:hover {
    background: ${props => props.theme.colors.primary[50]};
    border-color: ${props => props.theme.colors.primary[300]};
    color: ${props => props.theme.colors.primary[600]};
  }
`;

const DashboardAdminPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalUsuarios: 0,
    totalEspacos: 0,
    totalReservas: 0,
    reservasHoje: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // Você pode criar um endpoint específico para stats ou buscar separadamente
      const [usuariosRes, espacosRes, reservasRes] = await Promise.all([
        api.get('/api/usuarios'),
        api.get('/api/espacos'),
        api.get('/api/reservas'),
      ]);

      setStats({
        totalUsuarios: usuariosRes.data.contagem || 0,
        totalEspacos: espacosRes.data.contagem || 0,
        totalReservas: reservasRes.data.contagem || 0,
        reservasHoje: 0, // Você pode calcular isso se tiver data nas reservas
      });
    } catch (error) {
      console.error('Erro ao buscar estatísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container>
        <div>Carregando estatísticas...</div>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <Title>Painel Administrativo</Title>
        <Subtitle>Gerencie todo o sistema de espaços e reservas</Subtitle>
      </Header>

      <WelcomeCard>
        <WelcomeText>
          Bem-vindo, {user?.nome || 'Administrador'}! 👋
        </WelcomeText>
        <WelcomeDescription>
          Você está no painel de controle do sistema. Aqui você pode gerenciar usuários, espaços, reservas e muito mais.
        </WelcomeDescription>
        <ActionButton to="/" style={{ background: 'white', color: '#667eea' }}>
          <Home size={16} />
          Voltar para o site principal
        </ActionButton>
      </WelcomeCard>

      <CardsGrid>
        <AdminCard to="/admin/usuarios">
          <CardIcon>
            <Users size={24} />
          </CardIcon>
          <CardContent>
            <CardTitle>Gerenciar Usuários</CardTitle>
            <CardDescription>
              Visualize todos os usuários registrados, edite informações, altere permissões ou remova contas.
            </CardDescription>
          </CardContent>
        </AdminCard>

        <AdminCard to="/admin/espacos">
          <CardIcon>
            <Building size={24} />
          </CardIcon>
          <CardContent>
            <CardTitle>Gerenciar Espaços</CardTitle>
            <CardDescription>
              Adicione novos espaços, edite informações existentes, defina disponibilidade e recursos.
            </CardDescription>
          </CardContent>
        </AdminCard>

        <AdminCard to="/admin/reservas">
          <CardIcon>
            <Calendar size={24} />
          </CardIcon>
          <CardContent>
            <CardTitle>Gerenciar Reservas</CardTitle>
            <CardDescription>
              Visualize todas as reservas, resolva conflitos de agendamento e gerencie cancelamentos.
            </CardDescription>
          </CardContent>
        </AdminCard>

        <AdminCard to="/admin">
          <CardIcon>
            <Settings size={24} />
          </CardIcon>
          <CardContent>
            <CardTitle>Configurações</CardTitle>
            <CardDescription>
              Configure opções do sistema, gerencie permissões e acesse logs do sistema.
            </CardDescription>
          </CardContent>
        </AdminCard>
      </CardsGrid>

      <div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>
          Estatísticas do Sistema
        </h2>
        <StatsGrid>
          <StatCard>
            <StatValue>{stats.totalUsuarios}</StatValue>
            <StatLabel>Usuários Registrados</StatLabel>
          </StatCard>
          <StatCard>
            <StatValue>{stats.totalEspacos}</StatValue>
            <StatLabel>Espaços Cadastrados</StatLabel>
          </StatCard>
          <StatCard>
            <StatValue>{stats.totalReservas}</StatValue>
            <StatLabel>Reservas Totais</StatLabel>
          </StatCard>
          <StatCard>
            <StatValue>{stats.reservasHoje}</StatValue>
            <StatLabel>Reservas Hoje</StatLabel>
          </StatCard>
        </StatsGrid>
      </div>

      <QuickActions>
        <QuickActionsTitle>Ações Rápidas</QuickActionsTitle>
        <ActionButtons>
          <ActionButton to="/admin/usuarios">
            <Users size={16} />
            Adicionar Novo Usuário
          </ActionButton>
          <ActionButton to="/admin/espacos">
            <Building size={16} />
            Adicionar Novo Espaço
          </ActionButton>
          <ActionButton to="/admin/reservas">
            <Calendar size={16} />
            Ver Reservas Pendentes
          </ActionButton>
          <ActionButton to="/admin">
            <BarChart3 size={16} />
            Gerar Relatório
          </ActionButton>
        </ActionButtons>
      </QuickActions>
    </Container>
  );
};

export default DashboardAdminPage;