import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import useAuth from '../../hooks/useAuth';
import { 
  Calendar as CalendarIcon, 
  Settings, 
  User, 
  LogOut, 
  ChevronDown,
  Menu,
  X
} from 'lucide-react';

const NavContainer = styled.nav`
  background: white;
  border-bottom: 1px solid ${props => props.theme.colors.neutral[200]};
  box-shadow: ${props => props.theme.shadows.sm};
  position: sticky;
  top: 0;
  z-index: 100;
  padding: 0 1rem;
`;

const NavContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 700;
  font-size: 1.25rem;
  color: ${props => props.theme.colors.neutral[900]};
  text-decoration: none;
  
  svg {
    color: ${props => props.theme.colors.primary[600]};
  }
  
  &:hover {
    color: ${props => props.theme.colors.neutral[900]};
    text-decoration: none;
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  
  @media (max-width: 768px) {
    display: ${props => props.$mobileOpen ? 'flex' : 'none'};
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: white;
    flex-direction: column;
    padding: 1rem;
    box-shadow: ${props => props.theme.shadows.md};
    border-top: 1px solid ${props => props.theme.colors.neutral[200]};
  }
`;

const NavLink = styled(Link)`
  color: ${props => props.$active ? props.theme.colors.primary[600] : props.theme.colors.neutral[600]};
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: ${props => props.theme.radii.lg};
  font-weight: 500;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    background: ${props => props.theme.colors.neutral[100]};
    color: ${props => props.theme.colors.neutral[900]};
    text-decoration: none;
  }
  
  &.active {
    background: ${props => props.theme.colors.primary[50]};
    color: ${props => props.theme.colors.primary[600]};
  }
`;

const UserMenu = styled.div`
  position: relative;
`;

const UserButton = styled.button`
  background: transparent;
  border: none;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: ${props => props.theme.radii.lg};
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

const UserInfo = styled.div`
  text-align: left;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const UserName = styled.div`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${props => props.theme.colors.neutral[900]};
`;

const UserRole = styled.div`
  font-size: 0.75rem;
  color: ${props => props.theme.colors.neutral[500]};
`;

const Dropdown = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border-radius: ${props => props.theme.radii.lg};
  box-shadow: ${props => props.theme.shadows.lg};
  min-width: 200px;
  margin-top: 0.5rem;
  overflow: hidden;
  border: 1px solid ${props => props.theme.colors.neutral[200]};
  display: ${props => props.$open ? 'block' : 'none'};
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
    
    &:hover {
      background: ${props => props.theme.colors.error[50]};
    }
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: transparent;
  border: none;
  color: ${props => props.theme.colors.neutral[600]};
  cursor: pointer;
  padding: 0.5rem;
  
  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setUserDropdownOpen(false);
  };

  const getUserInitial = () => {
    if (!user?.nome) return 'U';
    return user.nome.charAt(0).toUpperCase();
  };

  return (
    <NavContainer>
      <NavContent>
        <Logo to="/">
          <CalendarIcon size={24} />
          SpaceManager
        </Logo>

        <MobileMenuButton onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </MobileMenuButton>

        <NavLinks $mobileOpen={mobileMenuOpen}>
          <NavLink to="/" $active>
            <CalendarIcon size={18} />
            Agenda
          </NavLink>

          {isAdmin && (
            <NavLink to="/admin/espacos">
              <Settings size={18} />
              Administração
            </NavLink>
          )}

          {isAuthenticated ? (
            <UserMenu>
              <UserButton onClick={() => setUserDropdownOpen(!userDropdownOpen)}>
                <UserAvatar>
                  {getUserInitial()}
                </UserAvatar>
                <UserInfo>
                  <UserName>{user?.nome || 'Usuário'}</UserName>
                  <UserRole>
                    {user?.role === 'admin' ? 'Administrador' : 'Usuário'}
                  </UserRole>
                </UserInfo>
                <ChevronDown size={16} />
              </UserButton>

              <Dropdown $open={userDropdownOpen}>
                <DropdownItem onClick={() => navigate('/profile')}>
                  <User size={16} />
                  Meu Perfil
                </DropdownItem>
                <DropdownItem onClick={() => navigate('/minhas-reservas')}>
                  <CalendarIcon size={16} />
                  Minhas Reservas
                </DropdownItem>
                {isAdmin && (
                  <DropdownItem onClick={() => navigate('/admin/espacos')}>
                    <Settings size={16} />
                    Painel Admin
                  </DropdownItem>
                )}
                <DropdownItem className="danger" onClick={handleLogout}>
                  <LogOut size={16} />
                  Sair
                </DropdownItem>
              </Dropdown>
            </UserMenu>
          ) : (
            <>
              <NavLink to="/login">Entrar</NavLink>
              <NavLink to="/register" style={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white'
              }}>
                Cadastrar
              </NavLink>
            </>
          )}
        </NavLinks>
      </NavContent>
    </NavContainer>
  );
};

export default Navbar;