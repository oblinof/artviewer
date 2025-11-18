import React from 'react';
import type { ImageState } from '../types';

interface DraggableImageProps {
  image: ImageState;
  onMouseDown: (id: number, e: React.MouseEvent<HTMLImageElement>) => void;
  onDoubleClick: (src: string) => void;
  isDragging: boolean;
}

const DraggableImage: React.FC<DraggableImageProps> = ({ image, onMouseDown, onDoubleClick, isDragging }) => {
  return (
    <img
      src={image.src}
      alt={`Evidence ${image.id}`}
      onMouseDown={(e) => onMouseDown(image.id, e)}
      onDoubleClick={() => onDoubleClick(image.src)}
      className={`absolute w-40 h-auto p-1 bg-[#c0c0c0] select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
      style={{
        left: `${image.position.x}px`,
        top: `${image.position.y}px`,
        zIndex: image.zIndex,
        transform: `rotate(${image.rotation}deg) ${isDragging ? 'scale(1.05)' : 'scale(1)'}`,
        boxShadow: 'inset -1px -1px #0a0a0a, inset 1px 1px #fff, inset -2px -2px #808080, inset 2px 2px #dfdfdf',
      }}
      draggable={false}
    />
  );
};

export default DraggableImage;