import React from 'react';
import styled from 'styled-components';
import { Building, Mail, Phone, MapPin } from 'lucide-react';

const FooterContainer = styled.footer`
  background: ${props => props.theme.colors.neutral[900]};
  color: white;
  padding: 3rem 1rem 1.5rem;
  margin-top: auto;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const FooterSection = styled.div`
  h3 {
    font-size: 1.125rem;
    font-weight: 600;
    margin-bottom: 1rem;
    color: white;
  }
  
  p {
    color: ${props => props.theme.colors.neutral[300]};
    line-height: 1.6;
    margin-bottom: 0.75rem;
  }
`;

const FooterLink = styled.a`
  display: block;
  color: ${props => props.theme.colors.neutral[300]};
  text-decoration: none;
  margin-bottom: 0.5rem;
  transition: color 0.2s;
  
  &:hover {
    color: ${props => props.theme.colors.primary[300]};
    text-decoration: underline;
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  margin-bottom: 1rem;
  color: ${props => props.theme.colors.neutral[300]};
  
  svg {
    flex-shrink: 0;
    margin-top: 0.125rem;
  }
`;

const FooterBottom = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding-top: 1.5rem;
  border-top: 1px solid ${props => props.theme.colors.neutral[700]};
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const Copyright = styled.p`
  color: ${props => props.theme.colors.neutral[400]};
  font-size: 0.875rem;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  
  a {
    color: ${props => props.theme.colors.neutral[400]};
    transition: color 0.2s;
    
    &:hover {
      color: ${props => props.theme.colors.primary[300]};
    }
  }
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <h3>SpaceManager</h3>
          <p>
            Sistema de gerenciamento de espaços profissionais.
            Gerencie reservas, espaços e usuários de forma eficiente e intuitiva.
          </p>
          <ContactItem>
            <Building size={18} />
            <span>Empresa XYZ</span>
          </ContactItem>
        </FooterSection>

        <FooterSection>
          <h3>Links Rápidos</h3>
          <FooterLink href="/">Agenda</FooterLink>
          <FooterLink href="/minhas-reservas">Minhas Reservas</FooterLink>
          <FooterLink href="/espacos">Espaços Disponíveis</FooterLink>
          <FooterLink href="/sobre">Sobre o Sistema</FooterLink>
        </FooterSection>

        <FooterSection>
          <h3>Contato</h3>
          <ContactItem>
            <MapPin size={18} />
            <span>Rua Exemplo, 123 - Centro, Cidade - Estado</span>
          </ContactItem>
          <ContactItem>
            <Phone size={18} />
            <span>(11) 99999-9999</span>
          </ContactItem>
          <ContactItem>
            <Mail size={18} />
            <span>contato@spacemanager.com</span>
          </ContactItem>
        </FooterSection>

        <FooterSection>
          <h3>Suporte</h3>
          <FooterLink href="/ajuda">Central de Ajuda</FooterLink>
          <FooterLink href="/faq">Perguntas Frequentes</FooterLink>
          <FooterLink href="/contato">Fale Conosco</FooterLink>
          <FooterLink href="/politica">Política de Privacidade</FooterLink>
        </FooterSection>
      </FooterContent>

      <FooterBottom>
        <Copyright>
          © {new Date().getFullYear()} SpaceManager. Todos os direitos reservados.
        </Copyright>
        <SocialLinks>
          <a href="#" aria-label="Facebook">FB</a>
          <a href="#" aria-label="Instagram">IG</a>
          <a href="#" aria-label="LinkedIn">IN</a>
          <a href="#" aria-label="Twitter">TW</a>
        </SocialLinks>
      </FooterBottom>
    </FooterContainer>
  );
};

export default Footer;