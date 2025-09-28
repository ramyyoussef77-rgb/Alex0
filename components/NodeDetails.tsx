import React from 'react';

interface InfoCardProps {
    imageUrl?: string;
    title: string;
    subtitle?: string;
    children: React.ReactNode;
    isGenerating?: boolean;
    activeVision?: 'original' | 'ancient' | 'futuristic';
    onGenerateVision?: (vision: 'ancient' | 'futuristic') => void;
    onVisionChange?: (vision: 'original' | 'ancient' | 'futuristic') => void;
    hasGeneratedVisions?: boolean;
}

const VisionButton: React.FC<{
    onClick: () => void;
    isActive: boolean;
    disabled: boolean;
    children: React.ReactNode;
}> = ({ onClick, isActive, children, disabled }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${
            isActive
                ? 'bg-sky-500 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
        } disabled:opacity-50 disabled:cursor-not-allowed`}
    >
        {children}
    </button>
);

const InfoCard: React.FC<InfoCardProps> = ({ 
    imageUrl,
    title,
    subtitle,
    children,
    isGenerating = false,
    onGenerateVision,
    onVisionChange,
    activeVision,
    hasGeneratedVisions
}) => {
    const isPlace = !!onGenerateVision;

    return (
        <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
            <div className="relative">
                {imageUrl && <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />}
                {isGenerating && (
                    <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
                         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-400"></div>
                         <span className="text-white ml-4">Generating Vision...</span>
                    </div>
                )}
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
                {subtitle && <p className="text-sm text-sky-400 mb-4">{subtitle}</p>}
                <div className="text-gray-300 text-sm">
                    {children}
                </div>
                {isPlace && onGenerateVision && onVisionChange && (
                    <div className="mt-4 pt-4 border-t border-gray-700">
                        <p className="text-xs font-bold text-gray-400 mb-2">VISION TOGGLE</p>
                        <div className="flex items-center space-x-2">
                             {hasGeneratedVisions && <VisionButton onClick={() => onVisionChange('original')} isActive={activeVision === 'original'} disabled={isGenerating}>Original</VisionButton>}
                             <VisionButton onClick={() => onGenerateVision('ancient')} isActive={activeVision === 'ancient'} disabled={isGenerating}>Ancient Echo</VisionButton>
                             <VisionButton onClick={() => onGenerateVision('futuristic')} isActive={activeVision === 'futuristic'} disabled={isGenerating}>Cyberpunk Future</VisionButton>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default InfoCard;
