'use client';

import { useState, useEffect, useRef } from 'react';

export function useImagePreloader(urls: string[]) {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const loadedCount = useRef(0);

  useEffect(() => {
    let mounted = true;
    const preloadedImages: HTMLImageElement[] = [];

    const loadImage = (url: string) => {
      return new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.src = url;
        img.onload = () => resolve(img);
        img.onerror = () => reject();
      });
    };

    const loadAll = async () => {
      try {
        const promises = urls.map(async (url) => {
          const img = await loadImage(url);
          loadedCount.current++;
          if (mounted) {
            setProgress((loadedCount.current / urls.length) * 100);
          }
          return img;
        });

        const results = await Promise.all(promises);
        if (mounted) {
          setImages(results);
          setLoading(false);
        }
      } catch (error) {
        console.error('Failed to preload images', error);
        if (mounted) setLoading(false);
      }
    };

    loadAll();

    return () => {
      mounted = false;
    };
  }, [urls]);

  return { images, loading, progress };
}
