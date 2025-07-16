import { useRef, useEffect, useState } from 'react';

import { TransformWrapper, TransformComponent, ReactZoomPanPinchState } from 'react-zoom-pan-pinch';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Dialog from '@mui/material/Dialog';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import DialogContent from '@mui/material/DialogContent';
import Add from '@mui/icons-material/Add';
import Remove from '@mui/icons-material/Remove';
import RestartAlt from '@mui/icons-material/RestartAlt';

import { Iconify } from '../../components/iconify';
import { IconButton, Modal, Stack, Button } from '@mui/material';
import SeperateFlow from './seperate-flow';
import SvgViewer, { SvgViewerHandle } from './svg-viewer';
import SvgComponent from 'src/assets/illustrations/rdd-svg-v6';
import { PtlfDashboard } from 'src/types/ptlf-dashboard';
import { useRouter } from 'next/navigation';

type Props = {
  formStatuses: PtlfDashboard['rddFlowWidget'];
  id: string;
  isOffline: boolean;
};

export default function RddFlowWidget({ formStatuses, id, isOffline }: Props) {
  const [open, setOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const svgViewerRef = useRef<SvgViewerHandle>(null);
  const divRef = useRef<HTMLDivElement>(null);

  const [transformState, setTransformState] = useState<ReactZoomPanPinchState>({
    scale: 1,
    positionX: 0,
    positionY: 0,
    previousScale: 1,
  });

  const router = useRouter();

  useEffect(() => {
    if (divRef.current) {
      setDimensions({
        width: divRef.current.clientWidth,
        height: divRef.current.clientHeight,
      });
    }
  }, []);

  const handleReset = () => {
    if (svgViewerRef.current) {
      svgViewerRef.current.resetViewBox();
    }
  };

  type ZoomControlsProps = {
    zoomIn: () => void;
    zoomOut: () => void;
    resetTransform: () => void;
  };

  const renderControls = ({ zoomIn, zoomOut, resetTransform }: ZoomControlsProps) => (
    <Box
      sx={{
        position: 'absolute',
        right: 16,
        bottom: 16,
        zIndex: 1000,
        display: 'flex',
        gap: 1,
        bgcolor: 'background.paper',
        borderRadius: 1,
        boxShadow: 2,
        p: 0.5,
      }}
    >
      <IconButton
        onClick={() => zoomIn()}
        size="small"
        sx={{
          bgcolor: 'background.default',
          '&:hover': { bgcolor: 'action.hover' },
        }}
      >
        <Add />
      </IconButton>
      <IconButton
        onClick={() => zoomOut()}
        size="small"
        sx={{
          bgcolor: 'background.default',
          '&:hover': { bgcolor: 'action.hover' },
        }}
      >
        <Remove />
      </IconButton>
      <IconButton
        onClick={() => resetTransform()}
        size="small"
        sx={{
          bgcolor: 'background.default',
          '&:hover': { bgcolor: 'action.hover' },
        }}
      >
        <RestartAlt />
      </IconButton>
    </Box>
  );

  // Helper functions for minimap viewport calculations
  const calculateViewportWidth = (state: ReactZoomPanPinchState) => {
    return Math.min(100, 100 / state.scale);
  };

  const calculateViewportHeight = (state: ReactZoomPanPinchState) => {
    return Math.min(100, 100 / state.scale);
  };

  const calculateViewportLeft = (state: ReactZoomPanPinchState) => {
    const viewportWidth = calculateViewportWidth(state);
    // Adjust the calculation to better match the actual viewport position
    const normalizedX = -state.positionX / (dimensions.width * (state.scale - 1));
    const leftPosition = normalizedX * (100 - viewportWidth);
    return Math.max(0, Math.min(100 - viewportWidth, leftPosition));
  };

  const calculateViewportTop = (state: ReactZoomPanPinchState) => {
    const viewportHeight = calculateViewportHeight(state);
    // Adjust the calculation to better match the actual viewport position
    const normalizedY = -state.positionY / (dimensions.height * (state.scale - 1));
    const topPosition = normalizedY * (100 - viewportHeight);
    return Math.max(0, Math.min(100 - viewportHeight, topPosition));
  };

  const renderMinimap = () => {
    if (transformState.scale <= 1) return null;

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
            '& svg': {
              width: '100%',
              height: '100%',
              maxWidth: '100%',
              maxHeight: '100%',
              objectFit: 'contain',
            },
          }}
        >
          <svg
            width="100%"
            height="100%"
            viewBox="-100 -100 3200 1200"
            preserveAspectRatio="xMidYMid meet"
            style={{
              width: '100%',
              height: '100%',
            }}
          >
            <SvgComponent forms={formStatuses} id={id} />
          </svg>
        </Box>

        {/* Viewport indicator */}
        <Box
          sx={{
            position: 'absolute',
            border: '2px solid',
            borderColor: 'primary.main',
            bgcolor: 'primary.main',
            opacity: 0.3,
            left: `${calculateViewportLeft(transformState)}%`,
            top: `${calculateViewportTop(transformState)}%`,
            width: `${calculateViewportWidth(transformState)}%`,
            height: `${calculateViewportHeight(transformState)}%`,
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

  const renderLegend = () => (
    <Box
      sx={{
        position: 'absolute',
        top: 16,
        right: 16,
        zIndex: 1000,
        bgcolor: 'background.paper',
        borderRadius: 1,
        boxShadow: 2,
        p: 1.5,
        opacity: 0.9,
        minWidth: 140,
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: '#fff',
              border: '1px solid #ccc',
              flexShrink: 0,
            }}
          />
          <Box sx={{ fontSize: '12px', fontWeight: 500 }}>Active</Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: '#e5e4dc',
              flexShrink: 0,
            }}
          />
          <Box sx={{ fontSize: '12px', fontWeight: 500 }}>Inactive</Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: '#ade597',
              flexShrink: 0,
            }}
          />
          <Box sx={{ fontSize: '12px', fontWeight: 500 }}>Approved</Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: '#e86f6f',
              flexShrink: 0,
            }}
          />
          <Box sx={{ fontSize: '12px', fontWeight: 500 }}>Rejected</Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: '#f8d7cd',
              flexShrink: 0,
            }}
          />
          <Box sx={{ fontSize: '12px', fontWeight: 500 }}>Under Review</Box>
        </Box>
      </Box>
    </Box>
  );

  return (
    <>
      <Card
        style={{ height: '75vh', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
        ref={cardRef}
      >
        <CardHeader
          title="Process"
          sx={{ pb: 2, mb: 1 }}
          action={
            <Stack direction="row" spacing={10}>
              {/* Chronology Report button moved below */}
              <IconButton onClick={() => setOpen(true)}>
                <Iconify icon="eva:expand-outline" width={20} />
              </IconButton>
            </Stack>
          }
        />
        <CardContent ref={divRef} style={{ padding: 0, flexGrow: 1, position: 'relative' }}>
          <TransformWrapper
            initialScale={1}
            minScale={0.5}
            maxScale={4}
            centerOnInit
            wheel={{ wheelDisabled: false }}
            onTransformed={(_, state) =>
              setTransformState((prev) => ({ ...state, previousScale: prev.scale }))
            }
          >
            {({ zoomIn, zoomOut, resetTransform }) => (
              <Box sx={{ width: '100%', height: '100%', position: 'relative' }}>
                <TransformComponent
                  wrapperStyle={{ width: '100%', height: '100%' }}
                  contentStyle={{ width: '100%', height: '100%' }}
                >
                  <SvgViewer ref={svgViewerRef} width={dimensions.width} height={dimensions.height}>
                    <SvgComponent forms={formStatuses} id={id} offlineMode={isOffline} />
                  </SvgViewer>
                </TransformComponent>

                <Box
                  sx={{
                    position: 'absolute',
                    left: 16,
                    bottom: 16,
                    zIndex: 1000,
                  }}
                >
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => router.push(`/forms/historicalData/${id}/view`)}
                  >
                    Chronology Report
                  </Button>
                </Box>
                {renderControls({ zoomIn, zoomOut, resetTransform })}
                {renderMinimap()}
                {renderLegend()}
              </Box>
            )}
          </TransformWrapper>
        </CardContent>
      </Card>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <SeperateFlow formStatuses={formStatuses} id={id} onClose={() => setOpen(false)} />
      </Modal>
    </>
  );
}

type DialogProps = {
  open: boolean;
  onClose: () => void;
};

export function RddFlowDialog({ open, onClose }: DialogProps) {
  return (
    <Dialog fullWidth maxWidth="xl" open={open} onClose={onClose}>
      <DialogContent sx={{ p: 0 }}>null</DialogContent>
    </Dialog>
  );
}
