import styled from 'styled-components';

export const StyledInput = styled.input<{ $hasError?: boolean }>`
    padding: 14px 14px 2px;
    width: 100%;
    background: #fff;
    border: 1px solid ${props => (props.$hasError ? '#ef4444' : 'rgba(0, 0, 0, .15)')};
    border-radius: 4px;
    outline: none;
    font-weight: 400;
    font-size: 15px;
    line-height: 20px;
    letter-spacing: .2px;
    color: #000000f5;
    max-width: 320px;

    &:focus {
        outline: 2px solid ${props => (props.$hasError ? '#ef4444' : '#75af26')};
        border-radius: 4px;
        outline-offset: 2px;
        border-color: ${props => (props.$hasError ? '#ef4444' : '#75af26')};
    }
`;
