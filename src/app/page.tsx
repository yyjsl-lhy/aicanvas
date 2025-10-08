'use client';

import { useState, useRef, useEffect } from 'react';
import CanvasComponent, { CanvasRef } from '@/components/Canvas';

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [canvasSize, setCanvasSize] = useState({ width: 800, height: 600 });
  const [brushSize, setBrushSize] = useState(5);
  const [brushColor, setBrushColor] = useState('#000000');

  const canvasRef = useRef<CanvasRef>(null);

  // Handle window resize to adjust canvas size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        // Mobile: canvas takes full available space
        setCanvasSize({
          width: window.innerWidth,
          height: window.innerHeight - 60, // Account for header
        });
      } else {
        // Desktop: canvas size based on available space
        setCanvasSize({
          width: window.innerWidth * 0.7, // 70% of screen width for canvas
          height: window.innerHeight * 0.7, // 70% of screen height for canvas
        });
      }
    };

    // Initial resize
    handleResize();

    // Add event listener
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleBrushSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBrushSize(parseInt(e.target.value));
  };

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBrushColor(e.target.value);
  };

  const exportPNG = () => {
    if (canvasRef.current) {
      canvasRef.current.exportCanvas('png');
    }
  };

  const exportJPEG = () => {
    if (canvasRef.current) {
      canvasRef.current.exportCanvas('jpeg');
    }
  };

  const exportWEBP = () => {
    if (canvasRef.current) {
      canvasRef.current.exportCanvas('webp');
    }
  };

  const clearCanvas = () => {
    if (canvasRef.current) {
      canvasRef.current.clearCanvas();
    }
  };

  return (
    <div className="container">
      {/* Top Navigation Bar (Mobile Only) */}
      <div className="row mobile-menu">
        <div className="col-12">
          <nav className="flex justify-between items-center bg-blue p-3 text-white">
            <h1 className="text-xl font-bold">AI Canvas</h1>
            <button 
              className="bg-white text-blue p-2 rounded"
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              ☰
            </button>
          </nav>
          
          {/* Mobile Menu Overlay */}
          {isMobileMenuOpen && (
            <div className="menu-overlay" onClick={toggleMobileMenu}>
              <div className="menu-content" onClick={(e) => e.stopPropagation()}>
                <h2>Options</h2>
                <ul className="list-unstyled">
                  <li className="mt-2 mb-2">
                    <label>Brush Size</label>
                    <input 
                      type="range" 
                      min="1" 
                      max="50" 
                      value={brushSize} 
                      onChange={handleBrushSizeChange}
                      className="w-100" 
                    />
                  </li>
                  <li className="mt-2 mb-2">
                    <label>Color</label>
                    <input 
                      type="color" 
                      value={brushColor} 
                      onChange={handleColorChange}
                      className="w-100 p-1" 
                    />
                  </li>
                  <li className="mt-2 mb-2">
                    <button className="btn btn-primary block w-100" onClick={exportPNG}>PNG</button>
                  </li>
                  <li className="mt-2 mb-2">
                    <button className="btn btn-primary block w-100" onClick={exportJPEG}>JPEG</button>
                  </li>
                  <li className="mt-2 mb-2">
                    <button className="btn btn-primary block w-100" onClick={exportWEBP}>WEBP</button>
                  </li>
                  <li className="mt-2 mb-2">
                    <button className="btn btn-secondary block w-100" onClick={clearCanvas}>Clear</button>
                  </li>
                  <li className="mt-2 mb-2">
                    <button className="btn btn-secondary block w-100" onClick={() => setIsMobileMenuOpen(false)}>Close</button>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="row">
        {/* Desktop Sidebar Menu */}
        <div className="col-2 desktop-menu">
          <div className="p-3">
            <h2>AI Canvas</h2>
            <hr className="mt-2 mb-2" />
            <div className="mt-3">
              <h3>Brush Size</h3>
              <div className="mt-2 mb-2">
                <input 
                  type="range" 
                  min="1" 
                  max="50" 
                  value={brushSize} 
                  onChange={handleBrushSizeChange}
                  className="w-100" 
                />
              </div>
            </div>
            
            <div className="mt-3">
              <h3>Color</h3>
              <div className="mt-2 mb-2">
                <input 
                  type="color" 
                  value={brushColor} 
                  onChange={handleColorChange}
                  className="w-100 p-1" 
                />
              </div>
            </div>
            
            <div className="mt-3">
              <h3>Tools</h3>
              <div className="mt-2 mb-2">
                <button className="btn btn-primary block w-100" onClick={clearCanvas}>Clear Canvas</button>
              </div>
            </div>
            
            <div className="mt-3">
              <h3>Export</h3>
              <div className="mt-2 mb-2">
                <button className="btn btn-primary block w-100" onClick={exportPNG}>PNG</button>
              </div>
              <div className="mt-2 mb-2">
                <button className="btn btn-primary block w-100" onClick={exportJPEG}>JPEG</button>
              </div>
              <div className="mt-2 mb-2">
                <button className="btn btn-primary block w-100" onClick={exportWEBP}>WEBP</button>
              </div>
            </div>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="col-12 col-10-md">
          <div className="p-3">
            <div className={`canvas-fullscreen ${isMobileMenuOpen ? 'blur' : ''}`}>
              <CanvasComponent 
                width={canvasSize.width} 
                height={canvasSize.height} 
                brushSize={brushSize}
                brushColor={brushColor}
                ref={canvasRef} 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}