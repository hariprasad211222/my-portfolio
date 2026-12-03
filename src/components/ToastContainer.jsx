import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export default function ToastContainer() {
    const { toasts } = usePortfolio();

    return (
        <div className="toast-container" aria-live="polite">
            {toasts.map((toast) => (
                <div key={toast.id} className="toast">
                    <span className="toast-icon">&#9889;</span>
                    <span>{toast.message}</span>
                </div>
            ))}
        </div>
    );
}
