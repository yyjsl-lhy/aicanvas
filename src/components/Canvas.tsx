'use client';

import { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';

interface CanvasProps {
  width: number;
  height: number;
  brushSize?: number;
  brushColor?: string;
}

export interface CanvasRef {
  clearCanvas: () => void;
  exportCanvas: (format: 'png' | 'jpeg' | 'webp') => void;
}

const CanvasComponent = forwardRef<CanvasRef, CanvasProps>(({ width, height, brushSize = 5, brushColor = '#000000' }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set canvas dimensions
    canvas.width = width;
    canvas.height = height;
    
    // Set initial drawing styles
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.strokeStyle = brushColor;
  }, [width, height]);

  // Update brush size and color when props change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.lineWidth = brushSize;
    ctx.strokeStyle = brushColor;
  }, [brushSize, brushColor]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    isDrawing.current = true;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    isDrawing.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const exportCanvas = (format: 'png' | 'jpeg' | 'webp') => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    // Determine MIME type based on format
    const mimeType = format === 'jpeg' ? 'image/jpeg' : format === 'webp' ? 'image/webp' : 'image/png';
    
    // Create a temporary link element to trigger download
    const link = document.createElement('a');
    link.download = `canvas-export.${format}`;
    link.href = canvas.toDataURL(mimeType, format === 'jpeg' ? 0.9 : undefined);
    link.click();
  };

  // Expose methods to parent component
  useImperativeHandle(ref, () => ({
    clearCanvas,
    exportCanvas
  }));

  return (
    <div className="canvas-container">
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        style={{ touchAction: 'none' }} // For better mobile touch handling
      />
    </div>
  );
});

CanvasComponent.displayName = 'CanvasComponent';

export default CanvasComponent;