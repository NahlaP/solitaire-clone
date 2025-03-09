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
    }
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

  // remove the zoom in and zoom out function when inside the svg
  useEffect(() => {
    const container = svgRef.current;
    
    const preventZoom = (e:any) => {
      // Check if it's a pinch/zoom gesture (two fingers)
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
        style={{ cursor: isPanning ? 'grabbing' : 'grab', background: '#fff' }}
      >
        {children}
      </svg>
      <div style={{ position: 'absolute', bottom: 10, right: 10, border: '1px solid #ccc', background: '#fff' }}>
        <svg
          width={100}
          height={100}
          viewBox={`${initialViewBox.x} ${initialViewBox.y} ${initialViewBox.width} ${initialViewBox.height}`}
        >
          {/* Grey out the areas outside the SVG content */}
          <rect
            x={initialViewBox.x - 1000}
            y={initialViewBox.y - 1000}
            width={1000}
            height={initialViewBox.height + 2000}
            fill="rgba(0, 0, 0, 0.5)"
          />
          <rect
            x={initialViewBox.x + initialViewBox.width}
            y={initialViewBox.y - 1000}
            width={1000}
            height={initialViewBox.height + 2000}
            fill="rgba(0, 0, 0, 0.5)"
          />
          <rect
            x={initialViewBox.x}
            y={initialViewBox.y - 1000}
            width={initialViewBox.width}
            height={1000}
            fill="rgba(0, 0, 0, 0.5)"
          />
          <rect
            x={initialViewBox.x}
            y={initialViewBox.y + initialViewBox.height}
            width={initialViewBox.width}
            height={1000}
            fill="rgba(0, 0, 0, 0.5)"
          />
          {children}
          <rect
            x={viewBox.x}
            y={viewBox.y}
            width={viewBox.width}
            height={viewBox.height}
            fill="none"
            stroke="black"
            strokeWidth={1}
          />
          {/* Grey out the areas outside the current viewBox */}
          <rect
            x={initialViewBox.x}
            y={initialViewBox.y}
            width={viewBox.x - initialViewBox.x}
            height={initialViewBox.height}
            fill="rgba(0, 0, 0, 0.5)"
          />
          <rect
            x={viewBox.x + viewBox.width}
            y={initialViewBox.y}
            width={initialViewBox.width - (viewBox.x + viewBox.width - initialViewBox.x)}
            height={initialViewBox.height}
            fill="rgba(0, 0, 0, 0.5)"
          />
          <rect
            x={viewBox.x}
            y={initialViewBox.y}
            width={viewBox.width}
            height={viewBox.y - initialViewBox.y}
            fill="rgba(0, 0, 0, 0.5)"
          />
          <rect
            x={viewBox.x}
            y={viewBox.y + viewBox.height}
            width={viewBox.width}
            height={initialViewBox.height - (viewBox.y + viewBox.height - initialViewBox.y)}
            fill="rgba(0, 0, 0, 0.5)"
          />
          {/* Grey out the areas outside the minimap */}
          <rect
            x={0}
            y={0}
            width={100}
            height={100}
            fill="rgba(0, 0, 0, 0.5)"
            mask="url(#minimapMask)"
          />
          <mask id="minimapMask">
            <rect
              x={initialViewBox.x}
              y={initialViewBox.y}
              width={initialViewBox.width}
              height={initialViewBox.height}
              fill="white"
            />
          </mask>
        </svg>
      </div>
    </div>
  );
});

SvgViewer.displayName = 'SvgViewer';

export default SvgViewer;