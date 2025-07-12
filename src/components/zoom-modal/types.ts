import { ReactNode } from 'react';
import { DialogProps } from '@mui/material/Dialog';
import { ReactZoomPanPinchState } from 'react-zoom-pan-pinch';

export interface ZoomConfig {
  minScale?: number;
  maxScale?: number;
  initialScale?: number;
  step?: number;
}

export interface ZoomModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  showMinimap?: boolean;
  minimapContent?: ReactNode;
  zoomConfig?: ZoomConfig;
  onTransformChange?: (state: ReactZoomPanPinchState) => void;
  containerProps?: Omit<DialogProps, 'open' | 'onClose'>;
}

export interface ZoomControlsProps {
  zoomIn: () => void;
  zoomOut: () => void;
  resetTransform: () => void;
  currentScale: number;
}

export interface MinimapProps {
  transformState: ReactZoomPanPinchState;
  children: ReactNode;
  dimensions: {
    width: number;
    height: number;
  };
}