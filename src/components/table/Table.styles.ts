import styled from 'styled-components';

export const StyledTable = styled.table`
    width: 100%;
    border-collapse: separate; 
    border-spacing: 0;
    margin: 48px 0 0;
    padding: 0 12px;

    th {
        background-color: rgb(248, 249, 250);
        padding: 12px 0;
        color: #4b5563;
        font-weight: 600;
        font-size: 14px;
        font-family: 'PryvatSans', sans-serif;
    }

    td {
        display: flex;
        align-items: center;
        padding: 0;
    }

    tr {
        display: grid;
        grid-template-columns: 2fr 2fr 2fr 2fr 200px;
        gap: 12px; 
        align-items: center;
        margin-bottom: 8px;
    }
`;