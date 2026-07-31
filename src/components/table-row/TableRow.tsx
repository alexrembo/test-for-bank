import EditableCell from '../editable-cell';
import type { BaseRow } from '../../app/App.types';
import Button from '../../ui/button';

const TEXTS = {
    DELETE_BUTTON: 'Видалити',
} as const;

interface TableRowProps {
    rowId: string;
    row: BaseRow;
    onSaveCell: (id: string | number, key: string, value: any) => void;
    onDelete: (id: string) => void;
}

function TableRow({ rowId, row, onDelete, onSaveCell }: TableRowProps) {
    const handleDelete = () => {
        onDelete(row.id);
    };

    return (
        <tr>
            {Object.keys(row).map(key => {
                if (key === 'id') return null;

                return (
                    <EditableCell
                        key={key}          
                        rowId={rowId}          
                        fieldKey={key}       
                        value={row[key]}
                        onSaveCell={onSaveCell} 
                    />
                )
            })}
            <td>
                <Button onClick={handleDelete}>{TEXTS.DELETE_BUTTON}</Button>
            </td>
        </tr>
    );
}

export default TableRow;