import { useEffect, useState } from 'react';
import Input from '../../ui/input';
import { ErrorText, CellWrapper, AnimatedWrapper } from './EditableCell.styles';

const TEXTS = {
    ERROR_MESSAGE: 'Введіть значення'
} as const;

interface EditableCellProps {
    rowId: string;
    fieldKey: string;
    value: string;
    onSaveCell: (id: string, key: string, value: string) => void;
}

function EditableCell({ rowId, fieldKey, value, onSaveCell }: EditableCellProps) {
    const [currentValue, setCurrentValue] = useState(value);
    const [isSavedSuccess, setSavedSuccess] = useState(false);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        setCurrentValue(value);
    }, [value]);


    const handleBlur = () => {
        setSavedSuccess(false);
        const trimmedValue = currentValue.trim();

        if (!trimmedValue) {
            setHasError(true);
            setCurrentValue(value);
            return;
        }

        if (trimmedValue !== value) {
            onSaveCell(rowId, fieldKey, trimmedValue);
            setSavedSuccess(true);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSavedSuccess(false);
        setCurrentValue(e.target.value);
        if (e.target.value.trim()) {
            setHasError(false);
        }
    };


    return (
        <CellWrapper>
            <AnimatedWrapper $isSaved={isSavedSuccess}>
                <Input
                    value={currentValue} 
                    onChange={handleChange}
                    onBlur={handleBlur}
                    hasError={hasError}
                />
                {hasError && <ErrorText>{TEXTS.ERROR_MESSAGE}</ErrorText>}
            </AnimatedWrapper>
        </CellWrapper>
    );
}

export default EditableCell;
