import { useRef, useState } from 'react';
import {
    Button,
    DialogTitle,
    DialogActions,
    Modal,
    ModalDialog,
    Stack,
} from '@mui/joy';
import { IService } from '../../../types/interfaces';
import ProductFormContent from './ProductFormContent';

interface ProductFormProps {
    product: IService | null;
    open: boolean;
    onClose: () => void;
    onSave: (data: IService | null, isNew: boolean) => void;
}

export default function ProductForm({ product, open, onClose, onSave }: ProductFormProps) {
    const saveRef = useRef<(() => void) | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    const [canSave, setCanSave] = useState(false);

    const handleSave = (data: IService, isNew: boolean) => {
        onSave(data, isNew);
        onClose();
    };

    const title = product?.id
        ? 'Editar producto o servicio'
        : 'Agregar producto o servicio';

    return (
        <Modal open={open} onClose={onClose} sx={{ zIndex: 999999, overflow: 'visible' }}>
            <ModalDialog
                sx={{
                    width: { xs: '90%', sm: 720 },
                    maxWidth: '100%',
                    maxHeight: '90vh',
                    overflow: 'auto',
                }}
            >
                <DialogTitle>{title}</DialogTitle>
                <Stack direction="column" spacing={2}>
                    <ProductFormContent
                        product={product}
                        active={open}
                        variant="modal"
                        onSave={handleSave}
                        saveRef={saveRef}
                        onSavingChange={setIsSaving}
                        onValidChange={setCanSave}
                    />
                </Stack>
                <DialogActions>
                    <Button variant="outlined" color="danger" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button
                        onClick={() => saveRef.current?.()}
                        loading={isSaving}
                        disabled={!canSave}
                    >
                        Guardar
                    </Button>
                </DialogActions>
            </ModalDialog>
        </Modal>
    );
}
