import React, { useState, useEffect } from "react";
import styled from 'styled-components';
import Api from '../services/api';
import useAuth from '../hooks/useAuth';
import PageContainer from '../components/layout/PageContainer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  Calendar, 
  Users, 
  Clock, 
  TrendingUp, 
  TrendingDown,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Building,
  User,
  ChevronRight
} from 'lucide-react';

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled(Card)`
  border-left: 4px solid ${props => {
    if (props.$color === 'primary') return props.theme.colors.primary[500];
    if (props.$color === 'secondary') return props.theme.colors.secondary[500];
    if (props.$color === 'success') return props.theme.colors.success[500];
    if (props.$color === 'warning') return props.theme.colors.warning[500];
    return props.theme.colors.neutral[300];
  }};
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: ${props => props.theme.colors.neutral[900]};
  line-height: 1;
`;

const StatLabel = styled.div`
  font-size: 0.875rem;
  color: ${props => props.theme.colors.neutral[500]};
  margin-top: 0.25rem;
`;

const StatChange = styled.div`
  font-size: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  margin-top: 0.5rem;
  
  &.positive {
    color: ${props => props.theme.colors.success[600]};
  }
  
  &.negative {
    color: ${props => props.theme.colors.error[600]};
  }
`;

const RecentActivity = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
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

const QuickActions = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalReservas: 0,
    reservasHoje: 0,
    espacosOcupados: 0,
    taxaOcupacao: 0,
  });
  
  const [recentReservas, setRecentReservas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Aqui você implementaria as chamadas à API
      // Por enquanto, vamos usar dados mockados
      
      // Dados mockados para exemplo
      setStats({
        totalReservas: 42,
        reservasHoje: 8,
        espacosOcupados: 5,
        taxaOcupacao: 62.5,
      });

      setRecentReservas([
        { id: 1, usuario: 'João Silva', espaco: 'Sala de Reunião A', hora: '10:00 - 11:00', status: 'confirmada' },
        { id: 2, usuario: 'Maria Santos', espaco: 'Auditório', hora: '14:00 - 16:00', status: 'pendente' },
        { id: 3, usuario: 'Pedro Oliveira', espaco: 'Laboratório 2', hora: '09:00 - 12:00', status: 'confirmada' },
        { id: 4, usuario: 'Ana Costa', espaco: 'Sala de Treinamento', hora: '13:00 - 15:00', status: 'cancelada' },
      ]);
    } catch (error) {
      console.error('Erro ao carregar dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmada': return <CheckCircle size={20} color="var(--success-600)" />;
      case 'pendente': return <AlertTriangle size={20} color="var(--warning-600)" />;
      case 'cancelada': return <XCircle size={20} color="var(--error-600)" />;
      default: return <Clock size={20} />;
    }
  };

  if (loading) {
    return (
      <PageContainer title="Dashboard">
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          Carregando dashboard...
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer
      title={`Bem-vindo, ${user?.nome || 'Usuário'}!`}
      subtitle="Veja as métricas e atividades recentes do sistema"
    >
      <DashboardGrid>
        <StatCard $color="primary">
          <CardContent>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <StatValue>{stats.totalReservas}</StatValue>
                <StatLabel>Total de Reservas</StatLabel>
                <StatChange className="positive">
                  <TrendingUp size={12} />
                  +12% este mês
                </StatChange>
              </div>
              <Calendar size={32} color="var(--primary-500)" />
            </div>
          </CardContent>
        </StatCard>

        <StatCard $color="secondary">
          <CardContent>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <StatValue>{stats.reservasHoje}</StatValue>
                <StatLabel>Reservas Hoje</StatLabel>
                <StatChange className="positive">
                  <TrendingUp size={12} />
                  +2 desde ontem
                </StatChange>
              </div>
              <Clock size={32} color="var(--secondary-500)" />
            </div>
          </CardContent>
        </StatCard>

        <StatCard $color="success">
          <CardContent>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <StatValue>{stats.espacosOcupados}</StatValue>
                <StatLabel>Espaços Ocupados</StatLabel>
                <StatChange className="positive">
                  <TrendingUp size={12} />
                  65% de ocupação
                </StatChange>
              </div>
              <Building size={32} color="var(--success-500)" />
            </div>
          </CardContent>
        </StatCard>

        <StatCard $color="warning">
          <CardContent>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <StatValue>{stats.taxaOcupacao}%</StatValue>
                <StatLabel>Taxa de Ocupação</StatLabel>
                <StatChange className="negative">
                  <TrendingDown size={12} />
                  -5% em relação à semana passada
                </StatChange>
              </div>
              <TrendingUp size={32} color="var(--warning-500)" />
            </div>
          </CardContent>
        </StatCard>
      </DashboardGrid>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
        <Card>
          <CardHeader>
            <CardTitle>Atividades Recentes</CardTitle>
            <CardDescription>Últimas reservas realizadas no sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <RecentActivity>
              {recentReservas.map(reserva => (
                <ActivityItem key={reserva.id}>
                  {getStatusIcon(reserva.status)}
                  <ActivityContent>
                    <h4>{reserva.usuario} - {reserva.espaco}</h4>
                    <p>{reserva.hora}</p>
                  </ActivityContent>
                  <ActivityTime>Hoje</ActivityTime>
                  <ChevronRight size={16} color="var(--neutral-400)" />
                </ActivityItem>
              ))}
            </RecentActivity>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ações Rápidas</CardTitle>
            <CardDescription>Atalhos para tarefas comuns</CardDescription>
          </CardHeader>
          <CardContent>
            <QuickActions>
              <Button variant="outline" style={{ justifyContent: 'flex-start' }}>
                <Calendar size={18} />
                Nova Reserva
              </Button>
              <Button variant="outline" style={{ justifyContent: 'flex-start' }}>
                <Building size={18} />
                Ver Espaços
              </Button>
              <Button variant="outline" style={{ justifyContent: 'flex-start' }}>
                <User size={18} />
                Meu Perfil
              </Button>
              <Button variant="outline" style={{ justifyContent: 'flex-start' }}>
                <Users size={18} />
                Gerenciar Usuários
              </Button>
            </QuickActions>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Próximas Reservas</CardTitle>
          <CardDescription>Suas próximas reservas agendadas</CardDescription>
        </CardHeader>
        <CardContent>
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <Calendar size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
            <h3 style={{ marginBottom: '0.5rem' }}>Nenhuma reserva agendada</h3>
            <p style={{ marginBottom: '1.5rem', color: 'var(--neutral-500)' }}>
              Você ainda não possui reservas para os próximos dias.
            </p>
            <Button>
              <Calendar size={18} />
              Fazer uma reserva
            </Button>
          </div>
        </CardContent>
      </Card>
    </PageContainer>
  );
};

export default DashboardPage;