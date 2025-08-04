import React, { createContext, useContext, useState } from 'react';
import { Modal, Box } from '@mui/material';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: {
        xs: '90%',
        sm: '80%',
        md: '70%',
        lg: '60%',
        xl: '50%'
    },
    maxWidth: '750px',
    maxHeight: '90vh',              // limit height
    overflowY: 'auto',              // allow scrolling
    bgcolor: 'background.paper',
    borderRadius: '22px',
    border: '1px solid #00000033',
    p: {
        xs: 2,
        sm: 3
    },
    boxShadow: 24,
    outline: 'none',                // prevent focus outline
    '::-webkit-scrollbar': {
        display: 'none'
    },
};

const ModalContext = createContext(undefined);

export const ModalProvider = ({ children }) => {
    const [open, setOpen] = useState(false);
    const [modalContent, setModalContent] = useState(null);

    const showModal = (content) => {
        setModalContent(content);
        setOpen(true);
    };

    const hideModal = () => {
        setOpen(false);
        setModalContent(null);
    };

    return (
        <ModalContext.Provider value={{ showModal, hideModal }}>
            {children}
            <Modal open={open} onClose={hideModal} sx={'lg'}>
                <Box sx={style}>
                    {modalContent}
                </Box>
            </Modal>
        </ModalContext.Provider>
    );
};

export const useModal = () => {
    const context = useContext(ModalContext);
    if (!context) throw new Error('useModal must be used within a ModalProvider');
    return context;
};
