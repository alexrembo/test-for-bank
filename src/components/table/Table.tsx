import { StyledTable } from './Table.styles';
import type { BaseRow } from '../../app/App.types';
import TableRow from '../table-row';
import { columnTitlesMap } from '../../app/App.constants';

interface TableProps {
    rowsMap: Map<string, BaseRow> | null;
    rowIds: string[] | null;
    onDelete: (id: string) => void;
    onSaveCell: (id: string, key: string, value: string) => void;
}

function Table({ rowsMap, rowIds, onDelete, onSaveCell }: TableProps) {
    if (!rowsMap || !rowIds || rowIds.length === 0) {
        return null;
    }

    const sampleRow = rowsMap.get(rowIds[0]);

    return (
        <StyledTable>
            <thead>
                <tr>
                    {Object.keys(sampleRow).map(header => {
                        if (header === 'id') return null;

                        return (
                            <th key={header}>
                                {columnTitlesMap[header] || header}
                            </th>
                        )
                    })}
                </tr>
            </thead>
            <tbody>
                {rowIds.map(id => {
                    const row = rowsMap.get(id);

                    return (
                        <TableRow 
                            key={id} 
                            rowId={id}          
                            row={row}
                            onSaveCell={onSaveCell}
                            onDelete={onDelete}
                        />
                    )
                })}
            </tbody>
        </StyledTable>
    );
}



export default Table;
