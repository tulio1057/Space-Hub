import styled from 'styled-components';

export const Card = styled.div`
  background: white;
  border-radius: ${props => props.theme.radii.xl};
  padding: ${props => props.padding || '1.5rem'};
  border: 1px solid ${props => props.theme.colors.neutral[200]};
  box-shadow: ${props => props.theme.shadows.md};
  transition: box-shadow 0.2s ease, transform 0.2s ease;
  
  &:hover {
    box-shadow: ${props => props.theme.shadows.lg};
    ${props => props.hoverable && 'transform: translateY(-2px);'}
  }
`;

export const CardHeader = styled.div`
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid ${props => props.theme.colors.neutral[200]};
`;

export const CardTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: ${props => props.theme.colors.neutral[900]};
  margin: 0;
`;

export const CardDescription = styled.p`
  color: ${props => props.theme.colors.neutral[500]};
  font-size: 0.875rem;
  margin-top: 0.25rem;
`;

export const CardContent = styled.div`
  margin-top: 1rem;
`;

export const CardFooter = styled.div`
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid ${props => props.theme.colors.neutral[200]};
  display: flex;
  justify-content: ${props => props.justify || 'flex-end'};
  gap: 0.75rem;
`;
