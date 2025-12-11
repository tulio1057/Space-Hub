import styled from 'styled-components';

export const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 0.875rem;
  border: 2px solid ${props => props.error ? props.theme.colors.error[300] : props.theme.colors.neutral[200]};
  border-radius: ${props => props.theme.radii.lg};
  background: white;
  color: ${props => props.theme.colors.neutral[800]};
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: ${props => props.error ? props.theme.colors.error[500] : props.theme.colors.primary[500]};
    box-shadow: 0 0 0 3px ${props => props.error 
      ? props.theme.colors.error[100] 
      : props.theme.colors.primary[100]
    };
  }
  
  &:disabled {
    background: ${props => props.theme.colors.neutral[100]};
    cursor: not-allowed;
  }
  
  &::placeholder {
    color: ${props => props.theme.colors.neutral[400]};
  }
`;

export const Textarea = styled.textarea`
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 0.875rem;
  border: 2px solid ${props => props.error ? props.theme.colors.error[300] : props.theme.colors.neutral[200]};
  border-radius: ${props => props.theme.radii.lg};
  background: white;
  color: ${props => props.theme.colors.neutral[800]};
  transition: all 0.2s ease;
  resize: vertical;
  min-height: 100px;
  font-family: inherit;
  
  &:focus {
    outline: none;
    border-color: ${props => props.error ? props.theme.colors.error[500] : props.theme.colors.primary[500]};
    box-shadow: 0 0 0 3px ${props => props.error 
      ? props.theme.colors.error[100] 
      : props.theme.colors.primary[100]
    };
  }
`;

export const Select = styled.select`
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 0.875rem;
  border: 2px solid ${props => props.error ? props.theme.colors.error[300] : props.theme.colors.neutral[200]};
  border-radius: ${props => props.theme.radii.lg};
  background: white;
  color: ${props => props.theme.colors.neutral[800]};
  transition: all 0.2s ease;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%2394a3b8' viewBox='0 0 16 16'%3E%3Cpath d='M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 12px;
  
  &:focus {
    outline: none;
    border-color: ${props => props.error ? props.theme.colors.error[500] : props.theme.colors.primary[500]};
    box-shadow: 0 0 0 3px ${props => props.error 
      ? props.theme.colors.error[100] 
      : props.theme.colors.primary[100]
    };
  }
  
  &:disabled {
    background: ${props => props.theme.colors.neutral[100]};
    cursor: not-allowed;
  }
`;

export const Label = styled.label`
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  color: ${props => props.theme.colors.neutral[700]};
  margin-bottom: 0.375rem;
`;

export const FormGroup = styled.div`
  margin-bottom: 1rem;
`;

export const ErrorMessage = styled.span`
  display: block;
  font-size: 0.75rem;
  color: ${props => props.theme.colors.error[600]};
  margin-top: 0.25rem;
`;