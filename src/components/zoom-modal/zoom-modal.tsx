import React, { useState, useRef, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Box,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import { TransformWrapper, TransformComponent, ReactZoomPanPinchState } from 'react-zoom-pan-pinch';
import Add from '@mui/icons-material/Add';
import Remove from '@mui/icons-material/Remove';
import RestartAlt from '@mui/icons-material/RestartAlt';
import Close from '@mui/icons-material/Close';
import { Iconify } from '../iconify';
import { ZoomModalProps, ZoomControlsProps, MinimapProps } from './types';

const ZoomControls: React.FC<ZoomControlsProps> = ({
  zoomIn,
  zoomOut,
  resetTransform,
  currentScale,
}) => (
  <Stack
    direction="row"
    spacing={1}
    sx={{
      position: 'absolute',
      top: 16,
      right: 16,
      zIndex: 1000,
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(4px)',
      borderRadius: 1,
      boxShadow: 2,
      p: 0.5,
      transition: 'opacity 0.3s',
      '&:hover': {
        opacity: 1,
      },
    }}
  >
    <Tooltip title="Zoom In">
      <IconButton
        onClick={zoomIn}
        size="small"
        sx={{
          bgcolor: 'background.default',
          '&:hover': { bgcolor: 'action.hover' },
        }}
      >
        <Add />
      </IconButton>
    </Tooltip>
    <Tooltip title="Zoom Out">
      <IconButton
        onClick={zoomOut}
        size="small"
        sx={{
          bgcolor: 'background.default',
          '&:hover': { bgcolor: 'action.hover' },
        }}
      >
        <Remove />
      </IconButton>
    </Tooltip>
    <Tooltip title="Reset Zoom">
      <IconButton
        onClick={resetTransform}
        size="small"
        sx={{
          bgcolor: 'background.default',
          '&:hover': { bgcolor: 'action.hover' },
        }}
      >
        <RestartAlt />
      </IconButton>
    </Tooltip>
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        px: 1,
        minWidth: 45,
        justifyContent: 'center',
      }}
    >
      <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
        {Math.round(currentScale * 100)}%
      </Typography>
    </Box>
  </Stack>
);

const Minimap: React.FC<MinimapProps> = ({ transformState, children, dimensions }) => {
  if (transformState.scale <= 1) return null;

  const calculateViewportWidth = () => Math.min(100, 100 / transformState.scale);
  const calculateViewportHeight = () => Math.min(100, 100 / transformState.scale);

  const calculateViewportLeft = () => {
    const viewportWidth = calculateViewportWidth();
    const normalizedX = -transformState.positionX / (dimensions.width * (transformState.scale - 1));
    const leftPosition = normalizedX * (100 - viewportWidth);
    return Math.max(0, Math.min(100 - viewportWidth, leftPosition));
  };

  const calculateViewportTop = () => {
    const viewportHeight = calculateViewportHeight();
    const normalizedY = -transformState.positionY / (dimensions.height * (transformState.scale - 1));
    const topPosition = normalizedY * (100 - viewportHeight);
    return Math.max(0, Math.min(100 - viewportHeight, topPosition));
  };

  return (
    <Box
      sx={{
        position: 'absolute',
        top: 16,
        left: 16,
        width: 150,
        height: 100,
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        borderRadius: 1,
        overflow: 'hidden',
        boxShadow: 2,
        zIndex: 1000,
      }}
    >
      <Box
        sx={{
          width: '100%',
          height: '100%',
          position: 'relative',
          opacity: 0.6,
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children}
      </Box>

      {/* Viewport indicator */}
      <Box
        sx={{
          position: 'absolute',
          border: '2px solid',
          borderColor: 'primary.main',
          bgcolor: 'primary.main',
          opacity: 0.3,
          left: `${calculateViewportLeft()}%`,
          top: `${calculateViewportTop()}%`,
          width: `${calculateViewportWidth()}%`,
          height: `${calculateViewportHeight()}%`,
          transition: 'all 0.1s ease-out',
          pointerEvents: 'none',
        }}
      />

      {/* Zoom level indicator */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 2,
          right: 2,
          bgcolor: 'background.paper',
          px: 0.5,
          borderRadius: 0.5,
          fontSize: '10px',
          fontWeight: 'bold',
        }}
      >
        {Math.round(transformState.scale * 100)}%
      </Box>
    </Box>
  );
};

export const ZoomModal: React.FC<ZoomModalProps> = ({
  open,
  onClose,
  title = 'Zoom View',
  children,
  showMinimap = false,
  minimapContent,
  zoomConfig = {},
  onTransformChange,
  containerProps = {},
}) => {
  const [transformState, setTransformState] = useState<ReactZoomPanPinchState>({
    scale: 1,
    positionX: 0,
    positionY: 0,
    previousScale: 1,
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const {
    minScale = 0.5,
    maxScale = 3,
    initialScale = 1,
    step = 0.1,
  } = zoomConfig;

  useEffect(() => {
    if (containerRef.current) {
      const updateDimensions = () => {
        setDimensions({
          width: containerRef.current?.clientWidth || 0,
          height: containerRef.current?.clientHeight || 0,
        });
      };

      updateDimensions();
      window.addEventListener('resize', updateDimensions);
      return () => window.removeEventListener('resize', updateDimensions);
    }
  }, [open]);

  const handleTransformChange = (ref: any, state: { scale: number; positionX: number; positionY: number }) => {
    const extendedState: ReactZoomPanPinchState = {
      ...state,
      previousScale: transformState.scale,
    };
    setTransformState(extendedState);
    onTransformChange?.(extendedState);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      fullWidth
      PaperProps={{
        sx: {
          width: '95vw',
          height: '90vh',
          maxWidth: 'none',
        },
      }}
      {...containerProps}
    >
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {title}
        <IconButton onClick={onClose} size="small">
          <Close />
        </IconButton>
      </DialogTitle>
      <DialogContent ref={containerRef} sx={{ p: 2, overflow: 'hidden' }}>
        <TransformWrapper
          initialScale={initialScale}
          minScale={minScale}
          maxScale={maxScale}
          centerOnInit={false}
          initialPositionX={0}
          initialPositionY={0}
          wheel={{ step }}
          doubleClick={{ disabled: false }}
          panning={{
            disabled: false,
            velocityDisabled: true,
          }}
          pinch={{ disabled: false }}
          onTransformed={handleTransformChange}
          alignmentAnimation={{ disabled: true }}
          centerZoomedOut={false}
          limitToBounds={false}
        >
          {({ zoomIn, zoomOut, resetTransform }) => (
            <Box sx={{ width: '100%', height: '100%', position: 'relative' }}>
              <TransformComponent
                wrapperStyle={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                contentStyle={{
                  width: 'auto',
                  height: 'auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {children}
              </TransformComponent>

              <ZoomControls
                zoomIn={zoomIn}
                zoomOut={zoomOut}
                resetTransform={resetTransform}
                currentScale={transformState.scale}
              />

              {showMinimap && minimapContent && (
                <Minimap
                  transformState={transformState}
                  dimensions={dimensions}
                >
                  {minimapContent}
                </Minimap>
              )}
            </Box>
          )}
        </TransformWrapper>
      </DialogContent>
    </Dialog>
  );
};

export default ZoomModal;