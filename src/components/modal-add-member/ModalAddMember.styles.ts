import styled from 'styled-components';
import Input from '../../ui/input';

export const ModalTitle = styled.h3`
    margin: 0 0 16px 0;
    font-size: 18px;
    font-weight: 600;
    color: #111827;
`;

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 16px;
    max-height: 800px;
    overflow: auto;
`;

export const FieldWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    height: 105px;
`;

export const FieldLabel = styled.label`
    font-size: 12px;
    font-weight: 500;
    color: #4b5563;
`;

export const ButtonGroup = styled.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 8px;
`;

export const StyledInput = styled(Input)`
    width: auto;
    max-width: initial;
`;

export const ErrorText = styled.span`
  font-size: 11px;
  color: #ef4444;
  margin-top: 2px;
`;