import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import GlobalStyles from './styles/GlobalStyles';
import { theme } from './styles/theme';
import { AuthProvider } from './hooks/useAuth';

// Layout Components
import Footer from './components/layout/Footer';

// Pages
import AgendaPage from './pages/AgendaPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import EspacosAdminPage from './pages/EspacosAdminPage';
import PrivateRoute from './components/auth/PrivateRoute';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';

// NOVAS PÁGINAS DE ADMIN (precisa criar)
import DashboardAdminPage from './pages/DashboardAdminPage';
import UsuariosAdminPage from './pages/UsuariosAdminPage';

// Componente Layout Principal
const MainLayout = ({ children }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <main style={{ flex: 1 }}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <AuthProvider>
        <Router>
          <Routes>
            {/* Rotas Públicas com Layout Completo */}
            <Route path="/" element={
              <MainLayout>
                <AgendaPage />
              </MainLayout>
            } />
            
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Rotas Protegidas para Usuários Comuns */}
            <Route path="/dashboard" element={
              <PrivateRoute>
                <MainLayout>
                  <DashboardPage />
                </MainLayout>
              </PrivateRoute>
            } />

            <Route path="/profile" element={
              <PrivateRoute>
                <MainLayout>
                  <ProfilePage />
                </MainLayout>
              </PrivateRoute>
            } />

            {/* ROTAS DE ADMINISTRAÇÃO */}
            <Route path="/admin/dashboard" element={
              <PrivateRoute adminOnly={true}>
                <MainLayout>
                  <DashboardAdminPage />
                </MainLayout>
              </PrivateRoute>
            } />

            <Route path="/admin/usuarios" element={
              <PrivateRoute adminOnly={true}>
                <MainLayout>
                  <UsuariosAdminPage />
                </MainLayout>
              </PrivateRoute>
            } />

            <Route path="/admin/espacos" element={
              <PrivateRoute adminOnly={true}>
                <MainLayout>
                  <EspacosAdminPage />
                </MainLayout>
              </PrivateRoute>
            } />

            {/* Rota 404 */}
            <Route path="*" element={
              <MainLayout>
                <div style={{ 
                  textAlign: 'center', 
                  padding: '4rem 1rem',
                  minHeight: '50vh',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>404</h1>
                  <h2 style={{ marginBottom: '1rem' }}>Página não encontrada</h2>
                  <p style={{ marginBottom: '2rem', maxWidth: '400px' }}>
                    A página que você está procurando não existe ou foi movida.
                  </p>
                  <a href="/" style={{
                    padding: '0.75rem 1.5rem',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    borderRadius: '0.5rem',
                    textDecoration: 'none',
                    fontWeight: '600'
                  }}>
                    Voltar para a página inicial
                  </a>
                </div>
              </MainLayout>
            } />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;