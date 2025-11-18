import React, { useEffect } from 'react';

interface ImageModalProps {
  src: string;
  onClose: () => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ src, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 font-sans"
      onClick={onClose}
    >
      <div 
        className="bg-[#c0c0c0] p-1"
        style={{
          boxShadow: 'inset -1px -1px #0a0a0a, inset 1px 1px #fff, inset -2px -2px #808080, inset 2px 2px #dfdfdf',
        }}
        onClick={(e) => e.stopPropagation()} 
      >
        <div className="bg-[#000080] text-white flex justify-between items-center px-1 py-0.5">
          <span className="text-sm">art viewer</span>
          <button 
            onClick={onClose} 
            className="bg-[#c0c0c0] w-4 h-4 text-xs font-bold text-black"
            style={{
              boxShadow: 'inset -1px -1px #0a0a0a, inset 1px 1px #fff, inset -2px -2px #808080, inset 2px 2px #dfdfdf',
              lineHeight: '0.75rem',
            }}
          >
            X
          </button>
        </div>
        <div className="p-1">
          <img
            src={src}
            alt="Enlarged evidence"
            className="max-w-[80vw] max-h-[75vh] object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default ImageModal;