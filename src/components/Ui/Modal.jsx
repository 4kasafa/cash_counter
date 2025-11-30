import React from 'react'

function Modal({
    isOpen,
    onClose,
    children
}) {

    if (!isOpen) return null

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    }

    return (
        <div 
        onClick={handleOverlayClick}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-white rounded-lg shadow-lg p-6 relative">
                {children}
            </div>
        </div>
    )
}

export default Modal
