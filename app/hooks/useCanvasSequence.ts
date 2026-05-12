'use client';

import { useEffect, useCallback } from 'react';
import { MotionValue } from 'framer-motion';

interface UseCanvasSequenceProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  images: HTMLImageElement[];
  progress: MotionValue<number>;
}

export function useCanvasSequence({ canvasRef, images, progress }: UseCanvasSequenceProps) {
  const render = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = images[index];
    if (!img) return;

    const devicePixelRatio = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = width * devicePixelRatio;
    canvas.height = height * devicePixelRatio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.scale(devicePixelRatio, devicePixelRatio);
    ctx.imageSmoothingEnabled = true;

    const imgRatio = img.width / img.height;
    const canvasRatio = width / height;
    let drawWidth, drawHeight, offsetX, offsetY;

    if (imgRatio > canvasRatio) {
      drawHeight = height;
      drawWidth = height * imgRatio;
      offsetX = (width - drawWidth) / 2;
      offsetY = 0;
    } else {
      drawWidth = width;
      drawHeight = width / imgRatio;
      offsetX = 0;
      offsetY = (height - drawHeight) / 2;
    }

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, [canvasRef, images]);

  useEffect(() => {
    if (images.length === 0) return;
    
    const unsubscribe = progress.on('change', (v) => {
      const frameIndex = Math.floor(v * (images.length - 1));
      const clampedIndex = Math.max(0, Math.min(frameIndex, images.length - 1));
      requestAnimationFrame(() => render(clampedIndex));
    });

    // Initial render
    const initialFrame = Math.floor(progress.get() * (images.length - 1));
    render(Math.max(0, Math.min(initialFrame, images.length - 1)));

    return () => unsubscribe();
  }, [progress, images, render]);

  useEffect(() => {
    const handleResize = () => {
      const frameIndex = Math.floor(progress.get() * (images.length - 1));
      render(Math.max(0, Math.min(frameIndex, images.length - 1)));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [images, progress, render]);
}
