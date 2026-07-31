import styled, { css } from 'styled-components';

interface StyledButtonProps {
    $variant: 'secondary' | 'success';
}

export const StyledButton = styled.button<StyledButtonProps>`
    border-radius: 4px;
    letter-spacing: .273438px;
    text-transform: uppercase;
    padding: 13px 0;
    width: 100%;
    max-width: 320px;
    border: none;
    cursor: pointer;
    transition: all .2s ease;

    ${({ $variant }) => $variant === 'secondary' && css`
        background: #517a8a14;
        color: #000000f5;

        &:hover:not(:disabled) {
            background: #1e25272e;
        }
    `}

    ${({ $variant }) => $variant === 'success' && css`
        background: #75af26;
        color: #ffffff;

        &:hover:not(:disabled) {
            background: #5a9310;
        }
    `}

    span {
        font-weight: 700;
        font-size: 16px;
        line-height: 24px;
    }

    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        filter: grayscale(20%);
    }
`;