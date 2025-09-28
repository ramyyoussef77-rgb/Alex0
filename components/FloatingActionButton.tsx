import React from 'react';
import { ChatIcon } from './icons';

interface FloatingActionButtonProps {
    onClick: () => void;
}

const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="absolute bottom-8 right-8 bg-sky-600 text-white p-4 rounded-full shadow-lg hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-opacity-50 transform hover:scale-110 transition-transform duration-200"
            aria-label="Open AI Chat"
        >
            <ChatIcon />
        </button>
    );
};

export default FloatingActionButton;