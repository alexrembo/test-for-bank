import { StyledInput } from './Input.styles';

interface InputProps {
    onBlur?: () => void;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    value: string;
    className?: string;
    hasError?: boolean;
    id?: string;
}

function Input({ value, onBlur, onChange, className, hasError, id }: InputProps) {
    return (
        <StyledInput
            id={id}
            type="text"
            defaultValue={value} 
            onBlur={onBlur}
            onChange={onChange}
            className={className}
            $hasError={hasError}
        />
    );
}

export default Input;