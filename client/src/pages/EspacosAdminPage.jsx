import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import api from '../services/api';
import useAuth from '../hooks/useAuth';
import PageContainer from '../components/layout/PageContainer';
import { Button } from '../components/ui/Button';
import { Input, Label, FormGroup, Select, Textarea } from '../components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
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
  AlertCircle
} from 'lucide-react';

const AdminGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 2rem;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const FormCard = styled(Card)`
  position: sticky;
  top: 2rem;
  height: fit-content;
`;

const ListCard = styled(Card)``;

const SearchBar = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  
  input {
    flex: 1;
  }
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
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
  border-radius: ${props => props.theme.radii.lg};
  transition: all 0.2s;
  
  &:hover {
    border-color: ${props => props.theme.colors.primary[300]};
    box-shadow: ${props => props.theme.shadows.sm};
  }
`;

const EspacoIcon = styled.div`
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary[500]} 0%, ${props => props.theme.colors.secondary[500]} 100%);
  border-radius: ${props => props.theme.radii.lg};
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

const ActionButtons = styled.div`
  display: flex;
  gap: 0.5rem;
  
  button {
    padding: 0.5rem;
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
  border-radius: ${props => props.theme.radii.lg};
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
  border-radius: ${props => props.theme.radii.lg};
  color: ${props => props.theme.colors.success[700]};
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
`;

const FormActions = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-top: 1.5rem;
  
  button {
    flex: 1;
  }
`;

const EspacosAdminPage = () => {
  const { isAdmin } = useAuth();
  const [espacos, setEspacos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  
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
      setEspacos(res.data.dados || res.data);
      setError("");
    } catch (error) {
      setError("Erro ao carregar espaços. Tente novamente.");
      console.error("Erro ao carregar espaços:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEdit = (espaco) => {
    setFormData({
      nome: espaco.nome,
      tipo: espaco.tipo,
      capacidade: espaco.capacidade || '',
      descricao: espaco.descricao || '',
      recursos: espaco.recursos || '',
      localizacao: espaco.localizacao || '',
    });
    setSelectedId(espaco._id);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este espaço?')) return;
    
    try {
      await api.delete(`/api/espacos/${id}`);
      setSuccess('Espaço excluído com sucesso!');
      fetchEspacos();
    } catch (error) {
      setError('Erro ao excluir espaço. Tente novamente.');
      console.error('Erro ao excluir espaço:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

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
    espaco.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    espaco.tipo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (espaco.descricao && espaco.descricao.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (!isAdmin) {
    return (
      <PageContainer>
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <AlertCircle size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
          <h2>Acesso Restrito</h2>
          <p>Você não tem permissão para acessar esta página.</p>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer
      title="Administração de Espaços"
      subtitle="Gerencie os espaços disponíveis para reserva"
      actions={
        <Button onClick={resetForm}>
          <Plus size={18} />
          Novo Espaço
        </Button>
      }
    >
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
        <FormCard>
          <CardHeader>
            <CardTitle>
              {isEditing ? 'Editar Espaço' : 'Novo Espaço'}
            </CardTitle>
            <CardDescription>
              {isEditing 
                ? 'Atualize as informações do espaço' 
                : 'Preencha os dados para criar um novo espaço'
              }
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit}>
              <FormGroup>
                <Label htmlFor="nome">Nome do Espaço</Label>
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
                <Label htmlFor="tipo">Tipo de Espaço</Label>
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
                <Label htmlFor="capacidade">Capacidade</Label>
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
                <Label htmlFor="recursos">Recursos</Label>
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

              <FormActions>
                <Button type="submit">
                  {isEditing ? 'Atualizar' : 'Criar'}
                </Button>
                {isEditing && (
                  <Button type="button" variant="outline" onClick={resetForm}>
                    Cancelar
                  </Button>
                )}
              </FormActions>
            </form>
          </CardContent>
        </FormCard>

        {/* Lista de Espaços */}
        <ListCard>
          <CardHeader>
            <CardTitle>Espaços Cadastrados</CardTitle>
            <CardDescription>
              {filteredEspacos.length} de {espacos.length} espaços
            </CardDescription>
          </CardHeader>

          <CardContent>
            <SearchBar>
              <Input
                type="text"
                placeholder="Buscar por nome, tipo ou descrição..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button variant="outline">
                <Filter size={18} />
                Filtrar
              </Button>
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
                        <span>
                          <MapPin size={12} />
                          {espaco.localizacao || 'Local não informado'}
                        </span>
                        <span>
                          Tipo: {tiposEspaco.find(t => t.value === espaco.tipo)?.label || espaco.tipo}
                        </span>
                      </EspacoMeta>
                    </EspacoInfo>
                    
                    <ActionButtons>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleEdit(espaco)}
                      >
                        <Edit2 size={16} />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleDelete(espaco._id)}
                        style={{ color: 'var(--error-600)' }}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </ActionButtons>
                  </EspacoItem>
                ))}
              </EspacoList>
            )}
          </CardContent>
        </ListCard>
      </AdminGrid>
    </PageContainer>
  );
};

export default EspacosAdminPage;