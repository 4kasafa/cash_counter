import React, { useState, useContext } from 'react';
import Modal from '../Ui/Modal';
import { SquarePen } from 'lucide-react';
import { LanguageContext } from '../../contexts/LanguageContext';

function TitleCard({ data, onSave }) {
    const { language } = useContext(LanguageContext);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Temporary form state is still managed locally within the modal
    const [draft, setDraft] = useState(data);
    const [error, setError] = useState('');

    const date = new Date().toLocaleDateString(language, {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });

    const handleOpenModal = () => {
        setDraft(data); // Sync draft with current data when opening
        setError('');
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setError('');
    };

    const handleChange = (key, value) => {
        setDraft(prev => ({ ...prev, [key]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!draft.title.trim()) {
            setError('Title cannot be empty!');
            return;
        }
        onSave(draft); // Pass the new data up to the parent
        handleCloseModal();
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 relative mb-5">
            <button
                onClick={handleOpenModal}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
                <SquarePen size={20} />
            </button>

            <h1 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-200">{data.title}</h1>

            {data.showDate && (
                <p className="text-center text-gray-600 dark:text-gray-400 mt-2">{date}</p>
            )}

            {data.notes && (
                <p className="text-gray-800 dark:text-gray-200 mt-4 whitespace-pre-wrap">
                    {data.notes}
                </p>
            )}

            {isModalOpen && (
                <Modal isOpen={true} onClose={handleCloseModal}>
                    <form onSubmit={handleSubmit} className="p-4 space-y-4">
                        <h2 className="text-xl font-bold mb-4 dark:text-gray-200">Edit Details</h2>
                        <div>
                            <input
                                type="text"
                                value={draft.title}
                                onChange={e => handleChange('title', e.target.value)}
                                className={`w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600 ${
                                    error ? 'border-red-500' : 'border-gray-300'
                                }`}
                                placeholder="Title"
                            />
                            {error && (
                                <p className="text-red-500 text-sm mt-1">{error}</p>
                            )}
                        </div>

                        <label className="flex items-center space-x-2 dark:text-gray-200">
                            <span>Show Date</span>
                            <input
                                type="checkbox"
                                checked={draft.showDate}
                                onChange={e => handleChange('showDate', e.target.checked)}
                                className="form-checkbox h-5 w-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                            />
                        </label>

                        <label className="flex flex-col space-y-1 dark:text-gray-200">
                            <span>Notes</span>
                            <textarea
                                value={draft.notes}
                                onChange={e => handleChange('notes', e.target.value)}
                                className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600"
                                rows="3"
                            />
                        </label>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
                        >
                            Save
                        </button>
                    </form>
                </Modal>
            )}
        </div>
    );
}

export default TitleCard;
