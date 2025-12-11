import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { Shield, Home, Users, Building, Calendar, BarChart3, LogOut } from 'lucide-react';
import useAuth from '../../hooks/useAuth';

const Navbar = styled.nav`
  background: ${props => props.theme.colors.neutral[900]};
  color: white;
  padding: 0.75rem 1rem;
`;

const NavContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const NavBrand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: white;
  font-weight: 600;
  font-size: 1.125rem;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;

const NavLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.375rem;
  color: ${props => props.theme.colors.neutral[300]};
  text-decoration: none;
  padding: 0.5rem 0.75rem;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  transition: all 0.2s;
  
  &:hover {
    color: white;
    background: ${props => props.theme.colors.neutral[800]};
  }
  
  &.active {
    color: white;
    background: ${props => props.theme.colors.primary[600]};
  }
`;

const LogoutButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.375rem;
  background: ${props => props.theme.colors.error[600]};
  color: white;
  border: none;
  padding: 0.5rem 0.75rem;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  cursor: pointer;
  transition: background 0.2s;
  
  &:hover {
    background: ${props => props.theme.colors.error[700]};
  }
`;

const AdminNavbar = () => {
  const { logout, user } = useAuth();

  if (!user || user.role !== 'admin') return null;

  return (
    <Navbar>
      <NavContent>
        <NavBrand to="/admin/dashboard">
          <Shield size={20} />
          <span>Admin Panel</span>
        </NavBrand>
        
        <NavLinks>
          <NavLink to="/admin/dashboard">
            <Home size={16} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/admin/usuarios">
            <Users size={16} />
            <span>Usuários</span>
          </NavLink>
          <NavLink to="/admin/espacos">
            <Building size={16} />
            <span>Espaços</span>
          </NavLink>
          <NavLink to="/admin/reservas">
            <Calendar size={16} />
            <span>Reservas</span>
          </NavLink>
          <NavLink to="/admin/relatorios">
            <BarChart3 size={16} />
            <span>Relatórios</span>
          </NavLink>
          <NavLink to="/">
            <Home size={16} />
            <span>Site Principal</span>
          </NavLink>
          <LogoutButton onClick={logout}>
            <LogOut size={16} />
            <span>Sair</span>
          </LogoutButton>
        </NavLinks>
      </NavContent>
    </Navbar>
  );
};

export default AdminNavbar;