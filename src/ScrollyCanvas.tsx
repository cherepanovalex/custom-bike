import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface FrameCanvasProps {
  onLoaded: () => void;
  onProgress: (pct: number) => void;
}

const FRAME_COUNT = 240;
const ZOOM_FACTOR = 0.8;

export const ScrollyCanvas: React.FC<FrameCanvasProps> = ({ onLoaded, onProgress }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  
  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const preload = () => {
      for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        const numStr = String(i).padStart(3, '0');
        img.src = `/screens/ezgif-frame-${numStr}.jpg`;
        
        img.onload = () => {
          loadedCount++;
          const pct = Math.floor((loadedCount / FRAME_COUNT) * 100);
          onProgress(pct);
          if (loadedCount === FRAME_COUNT) {
            onLoaded();
            drawFrame(0); // Draw first frame
          }
        };
        img.onerror = () => {
          // If any frame fails, just increment to avoid endless loading
          loadedCount++;
          if (loadedCount === FRAME_COUNT) {
            onLoaded();
          }
        };
        framesRef.current.push(img);
      }
    };
    preload();
  }, [onLoaded, onProgress]);

  // Object-fit: cover drawing
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Safety check
    if (index < 0) index = 0;
    if (index >= FRAME_COUNT) index = FRAME_COUNT - 1;
    
    const img = framesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    // Use actual window size for drawing canvas pixel sizing to avoid blurriness
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.naturalWidth / img.naturalHeight;

    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    
    if (imgRatio > canvasRatio) {
      drawHeight = canvas.width / imgRatio;
    } else {
      drawWidth = canvas.height * imgRatio;
    }

    // Apply zoom factor
    drawWidth *= ZOOM_FACTOR;
    drawHeight *= ZOOM_FACTOR;

    // Center image
    const x = (canvas.width - drawWidth) / 2;
    const y = (canvas.height - drawHeight) / 2;

    ctx.drawImage(img, x, y, drawWidth, drawHeight);
  };

  // Scroll logic
  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll fraction
      const html = document.documentElement;
      const docHeight = html.scrollHeight - window.innerHeight;
      let scrollFraction = 0;
      if (docHeight > 0) {
        scrollFraction = window.scrollY / docHeight;
      }
      if (scrollFraction < 0) scrollFraction = 0;
      if (scrollFraction > 1) scrollFraction = 1;

      const frameIndex = Math.floor(scrollFraction * (FRAME_COUNT - 1));
      
      if (frameIndex !== currentFrameRef.current) {
        currentFrameRef.current = frameIndex;
        // Use requestAnimationFrame for buttery smooth rendering
        requestAnimationFrame(() => drawFrame(frameIndex));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Handle Window Resize
    const handleResize = () => {
      requestAnimationFrame(() => drawFrame(currentFrameRef.current));
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Parallax logic
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const xPos = (e.clientX / window.innerWidth - 0.5) * 20; // -10px to +10px
      const yPos = (e.clientY / window.innerHeight - 0.5) * 20;

      if (containerRef.current) {
        gsap.to(containerRef.current, {
          x: -xPos,
          y: -yPos,
          scale: 1.05,
          duration: 0.8,
          ease: 'power2.out',
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    // Initial scale so edges never appear
    if (containerRef.current) {
      gsap.set(containerRef.current, { scale: 1.05 });
    }

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="canvas-container">
      <div className="scrolly-canvas" ref={containerRef}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
};
