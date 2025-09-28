import React, { useState, useRef, useEffect } from 'react';
import type { Message } from '../App';
import type { Language } from '../types';
import { CloseIcon } from './icons';

interface ChatModalProps {
    isOpen: boolean;
    onClose: () => void;
    messages: Message[];
    onSendMessage: (text: string) => void;
    isBotTyping: boolean;
    language: Language;
}

const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose, messages, onSendMessage, isBotTyping, language }) => {
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSendMessage(inputValue);
        setInputValue('');
    };
    
    const placeholders = {
        en: "Ask about Alexandria...",
        ar: "اسأل عن الإسكندرية..."
    };
    
    const titles = {
        en: "AI Assistant",
        ar: "المساعد الذكي"
    };

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center transition-opacity"
            onClick={onClose}
        >
            <div 
                className="bg-gray-800 text-white rounded-lg shadow-2xl w-full max-w-lg h-[80vh] flex flex-col mx-4"
                onClick={e => e.stopPropagation()}
                dir={language === 'ar' ? 'rtl' : 'ltr'}
            >
                <header className="flex items-center justify-between p-4 border-b border-gray-700">
                    <h2 className="text-lg font-bold text-sky-400">{titles[language]}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white" aria-label="Close chat">
                        <CloseIcon />
                    </button>
                </header>

                <div className="flex-1 p-4 overflow-y-auto">
                    <div className="space-y-4">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`px-4 py-2 rounded-2xl max-w-sm md:max-w-md ${
                                    msg.sender === 'user'
                                    ? 'bg-sky-600 rounded-br-none'
                                    : 'bg-gray-700 rounded-bl-none'
                                }`}>
                                    <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                                </div>
                            </div>
                        ))}
                        {isBotTyping && (
                            <div className="flex items-end gap-2 justify-start">
                                <div className="px-4 py-3 rounded-2xl max-w-sm md:max-w-md bg-gray-700 rounded-bl-none">
                                   <div className="flex items-center justify-center space-x-1">
                                        <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                                        <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                                        <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse"></div>
                                   </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </div>

                <footer className="p-4 border-t border-gray-700">
                    <form onSubmit={handleSubmit} className="flex items-center gap-2">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder={placeholders[language]}
                            className="flex-1 w-full bg-gray-700 text-white px-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-sky-500"
                            disabled={isBotTyping}
                        />
                        <button 
                            type="submit" 
                            className="bg-sky-600 text-white p-2 rounded-full hover:bg-sky-700 disabled:bg-gray-600"
                            disabled={isBotTyping}
                            aria-label="Send message"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                        </button>
                    </form>
                </footer>
            </div>
        </div>
    );
};

export default ChatModal;