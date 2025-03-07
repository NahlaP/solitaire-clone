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

    setViewBox((prev) => ({
      ...prev,
      x: prev.x - dx,
      y: prev.y - dy,
    }));

    setStartPoint({ x: event.clientX, y: event.clientY });
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  const handleWheel = (event: React.WheelEvent<SVGSVGElement>) => {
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

  useEffect(() => {
    const preventDefault = (e: Event) => e.preventDefault();
    window.addEventListener('wheel', preventDefault, { passive: false });

    return () => {
      window.removeEventListener('wheel', preventDefault);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      width={width}
      height={height}
      viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onWheel={handleWheel}
      style={{ cursor: isPanning ? 'grabbing' : 'grab', background: '#fff' }}
    >
      {children}
    </svg>
  );
});

SvgViewer.displayName = 'SvgViewer';

export default SvgViewer;