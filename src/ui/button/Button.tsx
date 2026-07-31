import type { ReactNode, MouseEvent } from 'react';
import { StyledButton } from './Button.styles';

interface ButtonProps {
    children: ReactNode;
    onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
    disabled?: boolean;
    variant?: 'secondary' | 'success';
    className?: string;
    type?: 'button' | 'reset' | 'submit';
}

function Button({ 
    children, 
    onClick, 
    variant = 'secondary', 
    disabled = false,
    className,
    type = 'button'
}: ButtonProps) {
    return (
        <StyledButton 
            type={type}
            disabled={disabled} 
            $variant={variant}
            onClick={onClick}
            className={className}
        >
            <span>{children}</span>
        </StyledButton>
    );
}

export default Button;

