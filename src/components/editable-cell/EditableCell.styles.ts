import styled, { keyframes, css } from 'styled-components';

const successFlash = keyframes`
    0% {
        background-color: #d1fae5;
        border-color: #10b981;
    }
    100% {
        background-color: #fff;
        border-color: rgba(0, 0, 0, .15);
    }
`;

export const CellWrapper = styled.td`
    position: relative;
    padding-bottom: 16px !important;
`;

export const ErrorText = styled.span`
    position: absolute;
    bottom: 2px;
    left: 14px;
    font-size: 11px;
    color: #ef4444;
    line-height: 12px;
`;

export const AnimatedWrapper = styled.div<{ $isSaved?: boolean }>`
    display: contents;
    
    ${({ $isSaved }) => $isSaved && css`
        input {
            animation: ${successFlash} 1s ease-in-out;
        }
    `}
`;