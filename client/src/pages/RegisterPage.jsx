import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import api from '../services/api';
import { Button } from '../components/ui/Button';
import { Input, Label, FormGroup, ErrorMessage } from '../components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { UserPlus, User, Mail, Lock, CheckCircle, AlertCircle } from 'lucide-react';

const RegisterContainer = styled.div`
  min-height: calc(100vh - 64px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary[50]} 0%, ${props => props.theme.colors.secondary[50]} 100%);
`;

const RegisterCard = styled(Card)`
  max-width: 500px;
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

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const PasswordRequirements = styled.div`
  margin-top: 0.5rem;
  padding: 0.75rem;
  background: ${props => props.theme.colors.neutral[50]};
  border-radius: ${props => props.theme.radii.lg};
  border: 1px solid ${props => props.theme.colors.neutral[200]};
  
  h4 {
    font-size: 0.875rem;
    margin-bottom: 0.5rem;
    color: ${props => props.theme.colors.neutral[700]};
  }
  
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    
    li {
      font-size: 0.75rem;
      color: ${props => props.theme.colors.neutral[600]};
      margin-bottom: 0.25rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      
      &.valid {
        color: ${props => props.theme.colors.success[600]};
      }
      
      &.invalid {
        color: ${props => props.theme.colors.neutral[500]};
      }
    }
  }
`;

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: '',
    confirmarSenha: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validatePassword = (password) => {
    const requirements = {
      length: password.length >= 6,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
    };
    return requirements;
  };

  const passwordRequirements = validatePassword(formData.senha);
  const isPasswordValid = Object.values(passwordRequirements).every(Boolean);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (formData.senha !== formData.confirmarSenha) {
      setError('As senhas não coincidem!');
      return;
    }

    if (!isPasswordValid) {
      setError('A senha não atende aos requisitos de segurança.');
      return;
    }

    setLoading(true);

    try {
      const response = await api.post('/api/usuarios/register', {
        nome: formData.nome,
        email: formData.email,
        senha: formData.senha
      });

      if (response.status === 201) {
        setSuccess('Cadastro realizado com sucesso! Redirecionando para login...');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Erro ao cadastrar. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <RegisterContainer>
      <RegisterCard>
        <CardHeader>
          <Logo>
            <h1>Criar Conta</h1>
            <p>Junte-se ao SpaceManager gratuitamente</p>
          </Logo>
        </CardHeader>

        <CardContent>
          {error && (
            <ErrorAlert>
              <AlertCircle size={18} />
              <span>{error}</span>
            </ErrorAlert>
          )}

          {success && (
            <SuccessAlert>
              <CheckCircle size={18} />
              <span>{success}</span>
            </SuccessAlert>
          )}

          <form onSubmit={handleSubmit}>
            <FormGroup>
              <Label htmlFor="nome">
                <User size={14} /> Nome Completo
              </Label>
              <Input
                type="text"
                id="nome"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                placeholder="Seu nome completo"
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
                placeholder="seu@email.com"
                required
              />
            </FormGroup>

            <FormRow>
              <FormGroup>
                <Label htmlFor="senha">
                  <Lock size={14} /> Senha
                </Label>
                <Input
                  type="password"
                  id="senha"
                  name="senha"
                  value={formData.senha}
                  onChange={handleChange}
                  placeholder="Mínimo 6 caracteres"
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="confirmarSenha">
                  <Lock size={14} /> Confirmar Senha
                </Label>
                <Input
                  type="password"
                  id="confirmarSenha"
                  name="confirmarSenha"
                  value={formData.confirmarSenha}
                  onChange={handleChange}
                  placeholder="Confirme sua senha"
                  required
                />
              </FormGroup>
            </FormRow>

            {formData.senha && (
              <PasswordRequirements>
                <h4>Requisitos da senha:</h4>
                <ul>
                  <li className={passwordRequirements.length ? 'valid' : 'invalid'}>
                    {passwordRequirements.length ? '✓' : '○'} Mínimo 6 caracteres
                  </li>
                  <li className={passwordRequirements.uppercase ? 'valid' : 'invalid'}>
                    {passwordRequirements.uppercase ? '✓' : '○'} Pelo menos uma letra maiúscula
                  </li>
                  <li className={passwordRequirements.lowercase ? 'valid' : 'invalid'}>
                    {passwordRequirements.lowercase ? '✓' : '○'} Pelo menos uma letra minúscula
                  </li>
                  <li className={passwordRequirements.number ? 'valid' : 'invalid'}>
                    {passwordRequirements.number ? '✓' : '○'} Pelo menos um número
                  </li>
                </ul>
              </PasswordRequirements>
            )}

            <Button
              type="submit"
              disabled={loading || !isPasswordValid}
              style={{ width: '100%', marginTop: '1.5rem' }}
            >
              <UserPlus size={18} />
              {loading ? 'Criando conta...' : 'Criar Conta'}
            </Button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <p style={{ color: 'inherit' }}>
              Já tem uma conta?{' '}
              <Link to="/login" style={{ fontWeight: '600' }}>
                Faça login
              </Link>
            </p>
          </div>
        </CardContent>
      </RegisterCard>
    </RegisterContainer>
  );
};

export default RegisterPage;