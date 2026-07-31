import type { ReactNode, MouseEvent } from 'react';
import { Overlay, ModalContainer } from './ModalOverlay.styles';

interface ModalOverlayProps {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
}

const ModalOverlay = ({ isOpen, onClose, children }: ModalOverlayProps) => {
    if (!isOpen) return null;

    const handleOverlayClick = (e: MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <Overlay onClick={handleOverlayClick}>
            <ModalContainer>
                {children}
            </ModalContainer>
        </Overlay>
    );
};

export default ModalOverlay;