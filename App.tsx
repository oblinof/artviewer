import React, { useState, useEffect, useCallback } from 'react';
import { IMAGE_URLS } from './constants';
import type { ImageState } from './types';
import DraggableImage from './components/DraggableImage';
import ImageModal from './components/ImageModal';

const App: React.FC = () => {
  const [images, setImages] = useState<ImageState[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [highestZIndex, setHighestZIndex] = useState<number>(IMAGE_URLS.length);
  const [draggingState, setDraggingState] = useState<{ id: number; offsetX: number; offsetY: number } | null>(null);

  useEffect(() => {
    const initialImages = IMAGE_URLS.map((src, index) => {
      // The images are w-40, which is 10rem or 160px.
      // We want to ensure the entire image is visible.
      const imageSize = 160; // Approximate size for calculation

      // Calculate max positions to keep images fully in view.
      const maxX = window.innerWidth - imageSize;
      const maxY = window.innerHeight - imageSize;

      return {
        id: index + 1,
        src,
        position: {
          x: Math.random() * (maxX > 0 ? maxX : 0),
          y: Math.random() * (maxY > 0 ? maxY : 0),
        },
        zIndex: index + 1,
        rotation: Math.random() * 40 - 20,
      };
    });
    setImages(initialImages);
  }, []);

  const handleMouseDown = useCallback((id: number, e: React.MouseEvent<HTMLImageElement>) => {
    const image = images.find(img => img.id === id);
    if (!image) return;

    e.preventDefault();

    const newZIndex = highestZIndex + 1;
    setHighestZIndex(newZIndex);

    setImages(prevImages =>
      prevImages.map(img =>
        img.id === id ? { ...img, zIndex: newZIndex } : img
      )
    );

    const imageElement = e.currentTarget.getBoundingClientRect();
    setDraggingState({
      id,
      offsetX: e.clientX - imageElement.left,
      offsetY: e.clientY - imageElement.top,
    });
  }, [images, highestZIndex]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!draggingState) return;
    
    e.preventDefault();

    setImages(prevImages =>
      prevImages.map(img => {
        if (img.id === draggingState.id) {
          return {
            ...img,
            position: {
              x: e.clientX - draggingState.offsetX,
              y: e.clientY - draggingState.offsetY,
            },
          };
        }
        return img;
      })
    );
  }, [draggingState]);

  const handleMouseUp = useCallback(() => {
    setDraggingState(null);
  }, []);
  
  useEffect(() => {
    if (draggingState) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [draggingState, handleMouseMove, handleMouseUp]);

  const handleDoubleClick = (src: string) => {
    setSelectedImage(src);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <main
      className="relative h-screen w-screen overflow-hidden font-sans crt-effect"
    >
      <style>{`
        .crt-effect {
            background-color: #1a1a1a;
            position: relative;
            animation: flicker 0.15s infinite;
        }

        .crt-effect::before {
            content: " ";
            display: block;
            position: absolute;
            top: 0;
            left: 0;
            bottom: 0;
            right: 0;
            background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
            z-index: 2;
            background-size: 100% 2px, 3px 100%;
            pointer-events: none;
        }

        .crt-effect::after {
            content: " ";
            display: block;
            position: absolute;
            top: 0;
            left: 0;
            bottom: 0;
            right: 0;
            background: rgba(18, 16, 16, 0.1);
            opacity: 0;
            z-index: 2;
            pointer-events: none;
            animation: scanline 2s linear infinite;
        }

        @keyframes flicker {
            0% { opacity: 1; }
            50% { opacity: 0.95; }
            100% { opacity: 1; }
        }

        @keyframes scanline {
            0% { transform: translateY(0); }
            100% { transform: translateY(100%); }
        }
      `}</style>
      <h1 className="absolute top-4 left-1/2 -translate-x-1/2 text-green-400 text-4xl tracking-wider select-none pointer-events-none [text-shadow:0_0_8px_rgba(50,205,50,0.7)]">
        metamodel art
      </h1>
      {images.map(image => (
        <DraggableImage
          key={image.id}
          image={image}
          onMouseDown={handleMouseDown}
          onDoubleClick={handleDoubleClick}
          isDragging={draggingState?.id === image.id}
        />
      ))}
      {selectedImage && <ImageModal src={selectedImage} onClose={closeModal} />}
    </main>
  );
};

export default App;