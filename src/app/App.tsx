import { useEffect, useState } from 'react'
import Table from '../components/table';
import type { BaseRow } from './App.types';
import { GlobalStyles, Spinner, Title, StyledButton } from './App.styles';
import { fetchPrivateTeamData } from './App.utils';
import ModalOverlay from '../ui/modal-overlay';
import ModalAddMember from '../components/modal-add-member';

const TEXTS = {
    TITLE: 'Таблиця співробітників Приватбанку',
    ADD_MEMBER_BUTTON: 'Додати нового співробітника'
} as const;

function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoading, setLoading] = useState(false);
    const [rowsMap, setRowsMap] = useState<Map<string, BaseRow> | null>(null);
    const [rowIds, setRowIds] = useState<string[] | null>(null);

    const firstRowKey = rowIds && rowIds.length > 0 ? rowIds[0] : null;
    const sampleRow = firstRowKey && rowsMap ? rowsMap.get(firstRowKey) : null;

    const fieldsKeys = sampleRow ? Object.keys(sampleRow).filter(key => key !== 'id') : [];

    useEffect(() => {
        let isMounted = true;

        const loadData = async () => {
            setLoading(true);
            try {
                const { data } = await fetchPrivateTeamData();
                
                if (!isMounted) return; 

                const rows = new Map(data.map(item => [item.id, item]));
                const ids = data.map(item => item.id);
                
                setRowsMap(rows);
                setRowIds(ids);
            } catch (error) {
                console.error('Failed to fetch team data:', error);
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadData();

        return () => {
            isMounted = false;
        };
    }, [])

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const onDelete = (idToDelete: string) => {
        setRowsMap(prev => {
            if (!prev) return null;
            const newRowsMap = new Map(prev); 
            newRowsMap.delete(idToDelete);
            return newRowsMap;
        });

        setRowIds(prev => prev ? prev.filter(id => id !== idToDelete) : null);
    }

    const onSaveCell = (id: string, key: string, value: string) => {
        setRowsMap(prev => {
            if (!prev) return null;
            const newRowsMap = new Map(prev); 
            const currentRow = newRowsMap.get(id);

            if (currentRow) {
                newRowsMap.set(id, { ...currentRow, [key]: value });
            }

            return newRowsMap;
        });
    }

    const handleAddNewMember = (newMemberData: Record<string, string>) => {
        const maxId = rowIds.reduce((max, idStr) => {
            const num = Number(idStr);
            return !isNaN(num) && num > max ? num : max;
        }, 0);

        const newId = String(maxId + 1);

        const newRow = { id: newId, ...newMemberData };

        setRowsMap(prevMap => {
            const newMap = new Map(prevMap);
            newMap.set(newId, newRow);
            return newMap;
        });

        setRowIds(prevIds => [...prevIds, newId]);
    };

    return (
        <>
            <GlobalStyles />
            <Title>{TEXTS.TITLE}</Title>
            <StyledButton disabled={isLoading || !(rowIds && rowIds.length)} variant="success" onClick={handleOpenModal}>
                {TEXTS.ADD_MEMBER_BUTTON}
            </StyledButton>
            {isModalOpen && (
                <ModalOverlay isOpen={isModalOpen} onClose={handleCloseModal}>
                    <ModalAddMember 
                        fieldsKeys={fieldsKeys}
                        onClose={handleCloseModal} 
                        handleAddMember={handleAddNewMember} 
                    />
                </ModalOverlay>
            )}
            {isLoading
                ? <Spinner src="/src/assets/180-ring-with-bg.svg" alt="Spinner" />
                : <Table onSaveCell={onSaveCell} rowsMap={rowsMap} rowIds={rowIds} onDelete={onDelete} />
            }
        </>
    );
}
export default App;