import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Users, Edit, Trash2, Shield, User, Search, Plus } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import api from '../services/api';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const Title = styled.h1`
  font-size: 1.875rem;
  font-weight: 700;
  color: ${props => props.theme.colors.neutral[900]};
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const SearchBox = styled.div`
  display: flex;
  align-items: center;
  background: white;
  border: 1px solid ${props => props.theme.colors.neutral[300]};
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  width: 300px;
`;

const SearchInput = styled.input`
  border: none;
  outline: none;
  flex: 1;
  font-size: 0.875rem;
  
  &::placeholder {
    color: ${props => props.theme.colors.neutral[500]};
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: white;
  border-radius: 0.75rem;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const TableHeader = styled.thead`
  background: ${props => props.theme.colors.neutral[50]};
`;

const TableHeaderCell = styled.th`
  padding: 1rem 1.5rem;
  text-align: left;
  font-weight: 600;
  color: ${props => props.theme.colors.neutral[700]};
  border-bottom: 2px solid ${props => props.theme.colors.neutral[200]};
`;

const TableRow = styled.tr`
  &:hover {
    background: ${props => props.theme.colors.neutral[50]};
  }
`;

const TableCell = styled.td`
  padding: 1rem 1.5rem;
  border-bottom: 1px solid ${props => props.theme.colors.neutral[200]};
`;

const RoleBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.75rem;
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
`;

const ActionButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  border: none;
  border-radius: 0.375rem;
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
`;

const AddButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  background: ${props => props.theme.colors.primary[600]};
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  
  &:hover {
    background: ${props => props.theme.colors.primary[700]};
  }
`;

const Loading = styled.div`
  text-align: center;
  padding: 3rem;
  color: ${props => props.theme.colors.neutral[600]};
`;

const ErrorMessage = styled.div`
  background: ${props => props.theme.colors.error[100]};
  color: ${props => props.theme.colors.error[700]};
  padding: 1rem;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
`;

const UsuariosAdminPage = () => {
  const { user } = useAuth();
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const fetchUsuarios = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/usuarios');
      setUsuarios(response.data.dados);
      setError('');
    } catch (err) {
      setError('Erro ao carregar usuários. Verifique se você tem permissão de administrador.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, nome) => {
    if (window.confirm(`Tem certeza que deseja excluir o usuário "${nome}"?`)) {
      try {
        await api.delete(`/api/usuarios/${id}`);
        fetchUsuarios();
      } catch (err) {
        alert('Erro ao excluir usuário: ' + (err.response?.data?.erro || err.message));
      }
    }
  };

  const handleToggleRole = async (id, currentRole, nome) => {
    const newRole = currentRole === 'admin' ? 'cliente' : 'admin';
    
    if (window.confirm(`Alterar "${nome}" para ${newRole === 'admin' ? 'Administrador' : 'Cliente'}?`)) {
      try {
        await api.put(`/api/usuarios/${id}`, { role: newRole });
        fetchUsuarios();
      } catch (err) {
        alert('Erro ao alterar permissão: ' + (err.response?.data?.erro || err.message));
      }
    }
  };

  const filteredUsuarios = usuarios.filter(usuario =>
    usuario.nome.toLowerCase().includes(search.toLowerCase()) ||
    usuario.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <Container>
        <Loading>Carregando usuários...</Loading>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <Title>
          <Users size={28} />
          Gerenciamento de Usuários
        </Title>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <SearchBox>
            <Search size={18} color="#6b7280" />
            <SearchInput
              type="text"
              placeholder="Buscar por nome ou email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </SearchBox>
          
          <AddButton onClick={() => window.location.href = '/register'}>
            <Plus size={18} />
            Novo Usuário
          </AddButton>
        </div>
      </Header>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      <Table>
        <TableHeader>
          <tr>
            <TableHeaderCell>Nome</TableHeaderCell>
            <TableHeaderCell>Email</TableHeaderCell>
            <TableHeaderCell>Tipo</TableHeaderCell>
            <TableHeaderCell>Data de Cadastro</TableHeaderCell>
            <TableHeaderCell>Ações</TableHeaderCell>
          </tr>
        </TableHeader>
        <tbody>
          {filteredUsuarios.map((usuario) => (
            <TableRow key={usuario._id}>
              <TableCell>
                <div style={{ fontWeight: '500' }}>{usuario.nome}</div>
                {user._id === usuario._id && (
                  <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>(Você)</div>
                )}
              </TableCell>
              <TableCell>{usuario.email}</TableCell>
              <TableCell>
                <RoleBadge 
                  role={usuario.role}
                  onClick={() => handleToggleRole(usuario._id, usuario.role, usuario.nome)}
                  style={{ cursor: user._id !== usuario._id ? 'pointer' : 'default' }}
                  title={user._id !== usuario._id ? 'Clique para alterar permissão' : 'Você não pode alterar sua própria permissão'}
                >
                  {usuario.role === 'admin' ? <Shield size={12} /> : <User size={12} />}
                  {usuario.role === 'admin' ? 'Administrador' : 'Cliente'}
                </RoleBadge>
              </TableCell>
              <TableCell>
                {new Date(usuario.createdAt).toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric'
                })}
              </TableCell>
              <TableCell>
                <ActionButton 
                  title="Alterar Permissão"
                  onClick={() => handleToggleRole(usuario._id, usuario.role, usuario.nome)}
                  disabled={user._id === usuario._id}
                >
                  <Shield size={18} />
                </ActionButton>
                
                <ActionButton 
                  title="Editar" 
                  onClick={() => {/* Implementar edição */}}
                >
                  <Edit size={18} />
                </ActionButton>
                
                <ActionButton 
                  title="Excluir" 
                  className="delete"
                  onClick={() => handleDelete(usuario._id, usuario.nome)}
                  disabled={user._id === usuario._id}
                >
                  <Trash2 size={18} />
                </ActionButton>
              </TableCell>
            </TableRow>
          ))}
        </tbody>
      </Table>

      {filteredUsuarios.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
          {search ? 'Nenhum usuário encontrado para esta busca.' : 'Nenhum usuário cadastrado.'}
        </div>
      )}

      <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
        Total: {filteredUsuarios.length} usuário{filteredUsuarios.length !== 1 ? 's' : ''}
      </div>
    </Container>
  );
};

export default UsuariosAdminPage;