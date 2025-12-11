import React from 'react';
import styled from 'styled-components';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';

const Container = styled.div`
  min-height: calc(100vh - 64px);
  background: ${props => props.theme.colors.neutral[50]};
  padding: 2rem 1rem;
  
  @media (max-width: 768px) {
    padding: 1.5rem 0.75rem;
  }
`;

const Content = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.div`
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: ${props => props.theme.colors.neutral[900]};
  margin-bottom: 0.5rem;
  
  @media (max-width: 768px) {
    font-size: 1.75rem;
  }
`;

const Subtitle = styled.p`
  color: ${props => props.theme.colors.neutral[500]};
  font-size: 1rem;
  margin-bottom: 1.5rem;
`;

const PageContainer = ({ 
  children, 
  title, 
  subtitle, 
  actions,
  maxWidth = '1200px'
}) => {
  return (
    <Container>
      <Content style={{ maxWidth }}>
        {(title || subtitle || actions) && (
          <Header>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div>
                {title && <Title>{title}</Title>}
                {subtitle && <Subtitle>{subtitle}</Subtitle>}
              </div>
              {actions && (
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  {actions}
                </div>
              )}
            </div>
          </Header>
        )}
        
        {children}
      </Content>
    </Container>
  );
};

export default PageContainer;