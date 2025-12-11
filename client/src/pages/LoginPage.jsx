import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import useAuth from '../hooks/useAuth';
import { Button } from '../components/ui/Button';
import { Input, Label, FormGroup } from '../components/ui/Input';
import { Card, CardContent, CardHeader, CardFooter } from '../components/ui/Card';
import { LogIn, Mail, Lock, AlertCircle } from 'lucide-react';

const LoginContainer = styled.div`
  min-height: calc(100vh - 64px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary[50]} 0%, ${props => props.theme.colors.secondary[50]} 100%);
`;

const LoginCard = styled(Card)`
  max-width: 400px;
  width: 100%;
  margin: 0 auto;
  border: none;
  box-shadow: ${props => props.theme.shadows.xl};
`;

const Logo = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  
  h1 {
    font-size: 1.75rem;
    color: ${props => props.theme.colors.primary[700]};
    margin-bottom: 0.25rem;
  }
  
  p {
    color: ${props => props.theme.colors.neutral[500]};
    font-size: 0.875rem;
  }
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

const Divider = styled.div`
  display: flex;
  align-items: center;
  margin: 1.5rem 0;
  color: ${props => props.theme.colors.neutral[400]};
  font-size: 0.875rem;
  
  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: ${props => props.theme.colors.neutral[200]};
  }
  
  span {
    padding: 0 1rem;
  }
`;

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await login(email, senha);
      
      // CORREÇÃO: Redireciona corretamente
      if (user.role === 'admin') {
        navigate('/admin/espacos');
      } else {
        navigate('/agenda'); // ✅ Mudou de '/' para '/agenda'
      }
    } catch (err) {
      setError(err.message || 'Erro ao fazer login. Verifique suas credenciais.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LoginContainer>
      <LoginCard>
        <CardHeader>
          <Logo>
            <h1>SpaceManager</h1>
            <p>Acesse sua conta para continuar</p>
          </Logo>
        </CardHeader>

        <CardContent>
          {error && (
            <ErrorAlert>
              <AlertCircle size={18} />
              <span>{error}</span>
            </ErrorAlert>
          )}

          <form onSubmit={handleSubmit}>
            <FormGroup>
              <Label htmlFor="email">
                <Mail size={14} /> Email
              </Label>
              <Input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label htmlFor="senha">
                <Lock size={14} /> Senha
              </Label>
              <Input
                type="password"
                id="senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="Sua senha"
                required
              />
            </FormGroup>

            <Button
              type="submit"
              disabled={loading}
              style={{ width: '100%', marginTop: '1rem' }}
            >
              <LogIn size={18} />
              {loading ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>

          <Divider>
            <span>ou</span>
          </Divider>

          <div style={{ textAlign: 'center' }}>
            <p style={{ marginBottom: '1rem', color: 'inherit' }}>
              Ainda não tem uma conta?
            </p>
            <Link to="/register">
              <Button variant="outline" style={{ width: '100%' }}>
                Criar nova conta
              </Button>
            </Link>
          </div>
        </CardContent>

        <CardFooter style={{ justifyContent: 'center' }}>
          <Link to="/esqueci-senha" style={{ fontSize: '0.875rem' }}>
            Esqueceu sua senha?
          </Link>
        </CardFooter>
      </LoginCard>
    </LoginContainer>
  );
};

export default LoginPage;