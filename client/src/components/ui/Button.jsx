import styled from 'styled-components';

const ButtonBase = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 600;
  font-size: 0.875rem;
  padding: 0.625rem 1.25rem;
  border-radius: ${props => props.theme.radii.lg};
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  outline: none;
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const Button = styled(ButtonBase)`
  background: ${props => {
    if (props.variant === 'secondary') return props.theme.colors.secondary[600];
    if (props.variant === 'outline') return 'transparent';
    if (props.variant === 'ghost') return 'transparent';
    return props.theme.colors.primary[600];
  }};
  
  color: ${props => {
    if (props.variant === 'outline') return props.theme.colors.primary[600];
    if (props.variant === 'ghost') return props.theme.colors.neutral[700];
    return 'white';
  }};
  
  border: ${props => 
    props.variant === 'outline' 
      ? `2px solid ${props.theme.colors.primary[600]}` 
      : 'none'
  };
  
  &:hover:not(:disabled) {
    background: ${props => {
      if (props.variant === 'secondary') return props.theme.colors.secondary[700];
      if (props.variant === 'outline') return props.theme.colors.primary[50];
      if (props.variant === 'ghost') return props.theme.colors.neutral[100];
      return props.theme.colors.primary[700];
    }};
  }
  
  &:active:not(:disabled) {
    transform: translateY(1px);
  }
`;

export const IconButton = styled(ButtonBase)`
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  border-radius: ${props => props.theme.radii.full};
  background: ${props => props.theme.colors.neutral[100]};
  color: ${props => props.theme.colors.neutral[700]};
  
  &:hover:not(:disabled) {
    background: ${props => props.theme.colors.neutral[200]};
  }
`;