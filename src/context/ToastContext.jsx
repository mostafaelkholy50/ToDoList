import { createContext } from "react";
import { useState } from 'react';
import Toast from '../components/Toast';
import { useContext } from "react";

export const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
    const [openToast, setOpenToast] = useState(false);
    const [message, setMessage] = useState('');
    function showToast(message) {
        setMessage(message);
        setOpenToast(true);
        setTimeout(() => {
            setOpenToast(false);
        }, 3000);
    }
    return <ToastContext.Provider value={{ showToast }}>
        <Toast open={openToast} message={message} />
        {children}
    </ToastContext.Provider>;
};

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error("useToast must be used within a ToastProvider");
    }
    return context;
};