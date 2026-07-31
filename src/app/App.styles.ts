import styled from 'styled-components';
import { createGlobalStyle } from 'styled-components';
import Button from '../ui/button';
import PrivatRegular from '../assets/fonts/PryvatSans-Regular.woff2'; 
import PrivatFontBold from '../assets/fonts/PryvatSans-Bold.woff2';

export const Spinner = styled.img`
    width: 200px;
    height: 200px;
    display: block;
    margin: auto;
`;


export const GlobalStyles = createGlobalStyle`
    @font-face {
        font-family: 'PryvatSans';
        src: url(${PrivatRegular}) format('woff2');
        font-weight: 400;
        font-style: normal;
        font-display: swap;
    }

    @font-face {
        font-family: 'PryvatSans';
        src: url(${PrivatFontBold}) format('woff2');
        font-weight: 700;
        font-style: normal;
        font-display: swap;
    }

    body {
        font-family: 'PrivatFont', sans-serif;
        background-color: #fff;
        margin: 0;
    }
`;

export const Title = styled.h3`
    font-weight: 700;
    font-size: 44px;
    line-height: 44px;
    letter-spacing: .1px;
    color: #000000f5;
    margin: 80px 0 16px;
`;

export const StyledButton = styled(Button)`
    margin: 36px 12px 0;
`;

