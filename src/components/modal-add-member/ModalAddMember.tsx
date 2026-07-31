import { useState, type FormEvent } from 'react';
import { 
    ModalTitle, 
    Form, 
    FieldWrapper, 
    FieldLabel, 
    ButtonGroup,
    StyledInput,
    ErrorText
} from './ModalAddMember.styles';
import Button from '../../ui/button';
import { columnTitlesMap } from '../../app/App.constants';

interface ModalAddMemberProps {
    onClose: () => void;
    handleAddMember: (newMember: Record<string, string>) => void;
    fieldsKeys: string[];
}

const TEXTS = {
    TITLE: 'Додати нового співробітника',
    CANCEL: 'Скасувати',
    SAVE: 'Зберегти',
    ERROR_MESSAGE: 'Введіть значення'
} as const;

export const ModalAddMember = ({ onClose, handleAddMember, fieldsKeys }: ModalAddMemberProps) => {
    const [formData, setFormData] = useState<Record<string, string>>(() => {
        return Object.fromEntries(fieldsKeys.map(key => [key, '']));
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleChange = (key: string, value: string) => {
        setFormData(prev => ({ ...prev, [key]: value }));
        
        if (value.trim()) {
            setErrors(prev => ({ ...prev, [key]: '' }));
        }
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        const newErrors: Record<string, string> = {};
        let isValid = true;

        fieldsKeys.forEach(key => {
            if (!formData[key]?.trim()) {
                newErrors[key] = TEXTS.ERROR_MESSAGE;
                isValid = false;
            }
        });

        if (!isValid) {
            setErrors(newErrors);
            return;
        }

        handleAddMember(formData);
        onClose();
    };

    return (
        <>
            <ModalTitle>{TEXTS.TITLE}</ModalTitle>
            <Form onSubmit={handleSubmit} noValidate>
                {fieldsKeys.map(key => {
                    const labelText = columnTitlesMap[key] || key;
                    const inputId = `field-${key}`;
                    const errorMessage = errors[key];

                    return (
                        <FieldWrapper key={key}>
                            <FieldLabel htmlFor={inputId}>{labelText}</FieldLabel>
                            <StyledInput 
                                id={inputId}
                                value={formData[key] || ''} 
                                onChange={(e) => handleChange(key, e.target.value)}
                                hasError={Boolean(errorMessage)}
                            />
                            {errorMessage && <ErrorText>{errorMessage}</ErrorText>}
                        </FieldWrapper>
                    );
                })}

                <ButtonGroup>
                    <Button type='button' onClick={onClose}>{TEXTS.CANCEL}</Button>
                    <Button type="submit" variant='success'>{TEXTS.SAVE}</Button>
                </ButtonGroup>
            </Form>
        </>
    );
};