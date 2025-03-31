'use client';

import React, { useRef, useState, useEffect, forwardRef, useImperativeHandle } from 'react';

type Props = {
  width: number;
  height: number;
  children: React.ReactNode;
};

export interface SvgViewerHandle {
  resetViewBox: () => void;
}

const SvgViewer = forwardRef<SvgViewerHandle, Props>(({ width, height, children }, ref) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [viewBox, setViewBox] = useState({ x: 0, y: 0, width: 100, height: 100 });
  const [initialViewBox, setInitialViewBox] = useState({ x: 0, y: 0, width: 100, height: 100 });
  const [isPanning, setIsPanning] = useState(false);
  const [startPoint, setStartPoint] = useState({ x: 0, y: 0 });
  const [lastTouchDistance, setLastTouchDistance] = useState<number | null>(null);

  useEffect(() => {
    if (svgRef.current) {
      const bbox = svgRef.current.getBBox();
      setViewBox({ x: bbox.x, y: bbox.y, width: bbox.width, height: bbox.height });
      setInitialViewBox({ x: bbox.x, y: bbox.y, width: bbox.width, height: bbox.height });
    }
  }, []);

  useImperativeHandle(ref, () => ({
    resetViewBox: () => {
      setViewBox(initialViewBox);
    },
  }));

  const handleMouseDown = (event: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    setIsPanning(true);
    setStartPoint({ x: event.clientX, y: event.clientY });
  };

  const handleMouseMove = (event: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    if (!isPanning) return;

    const dx = (event.clientX - startPoint.x) * (viewBox.width / width);
    const dy = (event.clientY - startPoint.y) * (viewBox.height / height);

    setViewBox((prev) => {
      const newX = prev.x - dx;
      const newY = prev.y - dy;

      // Ensure the new viewBox stays within the boundaries of the SVG
      const boundedX = Math.max(initialViewBox.x, Math.min(newX, initialViewBox.x + initialViewBox.width - prev.width));
      const boundedY = Math.max(initialViewBox.y, Math.min(newY, initialViewBox.y + initialViewBox.height - prev.height));

      return {
        ...prev,
        x: boundedX,
        y: boundedY,
      };
    });

    setStartPoint({ x: event.clientX, y: event.clientY });
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  const handleWheel = (event: React.WheelEvent<SVGSVGElement>) => {
    if (event.ctrlKey) {
      event.preventDefault();
      event.stopPropagation();

      const zoomFactor = 1.1;
      const { deltaY, clientX, clientY } = event;
      const zoom = deltaY > 0 ? zoomFactor : 1 / zoomFactor;

      applyZoom(clientX, clientY, zoom);
    }
  };

  const applyZoom = (clientX: number, clientY: number, zoom: number) => {
    const svgRect = svgRef.current?.getBoundingClientRect();
    if (!svgRect) return;

    const cursorX = clientX - svgRect.left;
    const cursorY = clientY - svgRect.top;

    const svgX = (cursorX / width) * viewBox.width + viewBox.x;
    const svgY = (cursorY / height) * viewBox.height + viewBox.y;

    setViewBox((prev) => ({
      x: svgX - (svgX - prev.x) * zoom,
      y: svgY - (svgY - prev.y) * zoom,
      width: prev.width * zoom,
      height: prev.height * zoom,
    }));
  };

  // Handle touch events for mobile pinch zoom
  const handleTouchStart = (event: React.TouchEvent<SVGSVGElement>) => {
    if (event.touches.length === 1) {
      // Single touch for panning
      setIsPanning(true);
      setStartPoint({ x: event.touches[0].clientX, y: event.touches[0].clientY });
    } else if (event.touches.length === 2) {
      // Two touches for pinch zoom
      const distance = getTouchDistance(event.touches[0], event.touches[1]);
      setLastTouchDistance(distance);
      event.preventDefault(); // Prevent default to avoid browser zoom
    }
  };

  const handleTouchMove = (event: React.TouchEvent<SVGSVGElement>) => {
    if (event.touches.length === 1 && isPanning) {
      // Handle panning with one finger
      const dx = (event.touches[0].clientX - startPoint.x) * (viewBox.width / width);
      const dy = (event.touches[0].clientY - startPoint.y) * (viewBox.height / height);

      setViewBox((prev) => {
        const newX = prev.x - dx;
        const newY = prev.y - dy;

        // Ensure the new viewBox stays within boundaries
        const boundedX = Math.max(initialViewBox.x, Math.min(newX, initialViewBox.x + initialViewBox.width - prev.width));
        const boundedY = Math.max(initialViewBox.y, Math.min(newY, initialViewBox.y + initialViewBox.height - prev.height));

        return {
          ...prev,
          x: boundedX,
          y: boundedY,
        };
      });

      setStartPoint({ x: event.touches[0].clientX, y: event.touches[0].clientY });
    } else if (event.touches.length === 2 && lastTouchDistance !== null) {
      // Handle pinch zoom with two fingers
      event.preventDefault(); // Prevent default browser behavior
      
      const currentDistance = getTouchDistance(event.touches[0], event.touches[1]);
      const zoomRatio = currentDistance / lastTouchDistance;
      
      // Only apply zoom if the change is significant
      if (Math.abs(zoomRatio - 1) > 0.02) {
        // Find the center point between the two touches
        const centerX = (event.touches[0].clientX + event.touches[1].clientX) / 2;
        const centerY = (event.touches[0].clientY + event.touches[1].clientY) / 2;
        
        // Apply zoom at the center point between the two touches
        applyZoom(centerX, centerY, 1 / zoomRatio);
        
        // Update for next move
        setLastTouchDistance(currentDistance);
      }
    }
  };

  const handleTouchEnd = () => {
    setIsPanning(false);
    setLastTouchDistance(null);
  };

  // Calculate distance between two touch points
  const getTouchDistance = (touch1: React.Touch, touch2: React.Touch) => {
    const dx = touch1.clientX - touch2.clientX;
    const dy = touch1.clientY - touch2.clientY;
    return Math.sqrt(dx * dx + dy * dy);
  };

  useEffect(() => {
    const svgElement = svgRef.current;
    if (svgElement) {
      svgElement.addEventListener('mouseup', handleMouseUp);
      svgElement.addEventListener('mouseleave', handleMouseUp);
    }
    return () => {
      if (svgElement) {
        svgElement.removeEventListener('mouseup', handleMouseUp);
        svgElement.removeEventListener('mouseleave', handleMouseUp);
      }
    };
  }, []);

  // Prevent browser zoom in the SVG container
  useEffect(() => {
    const container = svgRef.current;
    
    const preventZoom = (e: any) => {
      // Check if it's a pinch/zoom gesture (two fingers) or ctrl+wheel
      if (e.ctrlKey || e.metaKey || (e.touches && e.touches.length > 1)) {
        e.preventDefault();
        return false;
      }
    };
    
    // Add the event listeners
    container?.addEventListener('wheel', preventZoom, { passive: false });
    container?.addEventListener('touchstart', preventZoom, { passive: false });
    container?.addEventListener('touchmove', preventZoom, { passive: false });
    
    // Clean up
    return () => {
      container?.removeEventListener('wheel', preventZoom);
      container?.removeEventListener('touchstart', preventZoom);
      container?.removeEventListener('touchmove', preventZoom);
    };
  }, []);

  return (
    <div style={{ position: 'relative', width, height }}>
      <svg
        ref={svgRef}
        width={width}
        height={height}
        viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        style={{ cursor: isPanning ? 'grabbing' : 'grab', background: '#fff', touchAction: 'none' }}
      >
        {children}
      </svg>
      <div style={{ position: 'absolute', bottom: 10, right: 10, border: '1px solid #ccc', background: '#fff' }}>
        <svg
          width={100}
          height={50}
          viewBox={`${initialViewBox.x} ${initialViewBox.y} ${initialViewBox.width} ${initialViewBox.height}`}
        >
          {children}
          <rect
            x={viewBox.x}
            y={viewBox.y}
            width={viewBox.width}
            height={viewBox.height}
            fill="none"
            stroke="black"
            strokeWidth={12} 
          />
        </svg>
      </div>
    </div>
  );
});

SvgViewer.displayName = 'SvgViewer';

export default SvgViewer;