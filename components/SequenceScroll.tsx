'use client';

import { useRef, useEffect, useState } from 'react';
import { useScroll, useTransform, motion } from 'motion/react';

interface SequenceScrollProps {
  onLoadComplete?: () => void;
}

export default function SequenceScroll({ onLoadComplete }: SequenceScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, 239]);

  const opacity1 = useTransform(scrollYProgress, [0, 0.05, 0.15, 0.25], [1, 1, 0, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.25, 0.3, 0.45, 0.55], [0, 1, 1, 0]);
  const opacity3 = useTransform(scrollYProgress, [0.55, 0.6, 0.75, 0.85], [0, 1, 1, 0]);
  const opacity4 = useTransform(scrollYProgress, [0.85, 0.9, 0.98, 1], [0, 1, 1, 1]);

  // Load images
  useEffect(() => {
    const loadImages = async () => {
      const imageArray: HTMLImageElement[] = [];
      const loadPromises: Promise<void>[] = [];

      for (let i = 1; i <= 240; i++) {
        const img = new Image();
        const frameNumber = i.toString().padStart(3, '0');
        img.src = `/sequence/ezgif-frame-${frameNumber}.jpg`;

        const promise = new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = reject;
        });

        loadPromises.push(promise);
        imageArray.push(img);
      }

      try {
        await Promise.all(loadPromises);
        setImages(imageArray);
        setImagesLoaded(true);
        onLoadComplete?.();
      } catch (error) {
        console.error('Error loading images:', error);
      }
    };

    loadImages();
  }, [onLoadComplete]);

  // Draw frame on canvas
  useEffect(() => {
    if (!imagesLoaded || !canvasRef.current) return;

    const unsubscribe = frameIndex.on('change', (latest) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const frame = Math.min(Math.max(0, Math.round(latest)), 239);
      setCurrentFrame(frame);

      const img = images[frame];
      if (!img || !img.complete) return;

      // Set canvas size to match window
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      ctx.scale(dpr, dpr);

      // Calculate scaling to cover the canvas
      const canvasAspect = window.innerWidth / window.innerHeight;
      const imgAspect = img.width / img.height;

      let drawWidth, drawHeight, offsetX, offsetY;

      if (canvasAspect > imgAspect) {
        drawWidth = window.innerWidth;
        drawHeight = drawWidth / imgAspect;
        offsetX = 0;
        offsetY = (window.innerHeight - drawHeight) / 2;
      } else {
        drawHeight = window.innerHeight;
        drawWidth = drawHeight * imgAspect;
        offsetX = (window.innerWidth - drawWidth) / 2;
        offsetY = 0;
      }

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    });

    return () => unsubscribe();
  }, [frameIndex, images, imagesLoaded]);

  // Handle resize
  useEffect(() => {
    if (!imagesLoaded) return;

    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const frame = currentFrame;
      const img = images[frame];
      if (!img || !img.complete) return;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      ctx.scale(dpr, dpr);

      const canvasAspect = window.innerWidth / window.innerHeight;
      const imgAspect = img.width / img.height;

      let drawWidth, drawHeight, offsetX, offsetY;

      if (canvasAspect > imgAspect) {
        drawWidth = window.innerWidth;
        drawHeight = drawWidth / imgAspect;
        offsetX = 0;
        offsetY = (window.innerHeight - drawHeight) / 2;
      } else {
        drawHeight = window.innerHeight;
        drawWidth = drawHeight * imgAspect;
        offsetX = (window.innerWidth - drawWidth) / 2;
        offsetY = 0;
      }

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [images, imagesLoaded, currentFrame]);

  return (
    <div ref={containerRef} className="relative h-[400vh]">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
        />

        {/* Text Overlays */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <motion.div
            style={{ opacity: opacity1 }}
            className="text-center px-4 max-w-5xl"
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-6 bg-gradient-to-r from-simultan-400 via-white to-gold-400 bg-clip-text text-transparent">
              SIMULTAN
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl font-light tracking-tight opacity-90">
              Simulasi Ujian Masuk Perguruan Tinggi Negeri
            </p>
          </motion.div>
        </div>

        <motion.div
          style={{ opacity: opacity2 }}
          className="absolute left-8 md:left-16 lg:left-24 top-1/2 -translate-y-1/2 pointer-events-none z-10 max-w-lg"
        >
          <p className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-tighter leading-tight">
            Latihan bukan<br />sekadar soal,<br />tapi kesiapan<br />mental
          </p>
        </motion.div>

        <motion.div
          style={{ opacity: opacity3 }}
          className="absolute right-8 md:right-16 lg:right-24 top-1/2 -translate-y-1/2 pointer-events-none z-10 max-w-lg text-right"
        >
          <p className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-tighter leading-tight">
            Rasakan<br />atmosfer ujian<br />sebelum hari<br />penentuan
          </p>
        </motion.div>

        <motion.div
          style={{ opacity: opacity4 }}
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 px-4"
        >
          <p className="text-2xl md:text-4xl lg:text-5xl font-medium tracking-tighter mb-8 text-center max-w-3xl leading-tight">
            Persiapkan dirimu<br />untuk masa depan yang gemilang
          </p>
          <button className="pointer-events-auto px-10 py-5 bg-gradient-to-r from-simultan-600 to-simultan-500 hover:from-simultan-700 hover:to-simultan-600 text-white rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 magnetic-button shadow-2xl shadow-simultan-500/50">
            Ikuti SIMULTAN Sekarang
          </button>
        </motion.div>
      </div>
    </div>
  );
}
