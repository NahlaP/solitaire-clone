import { useRef, useEffect, useState } from "react";
import { TransformWrapper, TransformComponent, ReactZoomPanPinchState } from "react-zoom-pan-pinch";
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import { IconButton } from "@mui/material";
import Add from '@mui/icons-material/Add';
import Remove from '@mui/icons-material/Remove';
import RestartAlt from '@mui/icons-material/RestartAlt';
import Close from '@mui/icons-material/Close';
import SvgViewer, { SvgViewerHandle } from "./svg-viewer";
import SvgComponent from "src/assets/illustrations/rdd-svg-v6";
import { PtlfDashboard } from "src/types/ptlf-dashboard";

export default function SeperateFlow({
  formStatuses,
  id,
  onClose
}: {
  formStatuses: PtlfDashboard["rddFlowWidget"];
  id: string;
  onClose?: () => void;
}) {
  const divRef = useRef<HTMLDivElement>(null);
  const svgViewerRef = useRef<SvgViewerHandle>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const [transformState, setTransformState] = useState<ReactZoomPanPinchState>({
    scale: 1,
    positionX: 0,
    positionY: 0,
    previousScale: 1,
  });

  useEffect(() => {
    if (divRef.current) {
      setDimensions({
        width: divRef.current.clientWidth,
        height: divRef.current.clientHeight,
      });
    }
  }, []);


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
    const normalizedX = -state.positionX / (dimensions.width * (state.scale - 1));
    const leftPosition = normalizedX * (100 - viewportWidth);
    return Math.max(0, Math.min(100 - viewportWidth, leftPosition));
  };

  const calculateViewportTop = (state: ReactZoomPanPinchState) => {
    const viewportHeight = calculateViewportHeight(state);
    const normalizedY = -state.positionY / (dimensions.height * (state.scale - 1));
    const topPosition = normalizedY * (100 - viewportHeight);
    return Math.max(0, Math.min(100 - viewportHeight, topPosition));
  };

  const renderCloseButton = () => {
    if (!onClose) return null;
    
    return (
      <IconButton
        onClick={onClose}
        sx={{
          position: 'absolute',
          top: 16,
          right: 16,
          zIndex: 1001,
          bgcolor: 'background.paper',
          boxShadow: 2,
          '&:hover': { bgcolor: 'action.hover' },
        }}
      >
        <Close />
      </IconButton>
    );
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
        bottom: 16,
        left: 16,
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
    <Card style={{ overflow: 'hidden', height: "100vh", width: "100vw", position: 'relative' }}>
      <CardContent ref={divRef} style={{ height: '100%', padding: 0 }}>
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
                  <SvgComponent forms={formStatuses} id={id}  />
                </SvgViewer>
              </TransformComponent>
              {renderControls({ zoomIn, zoomOut, resetTransform })}
              {renderMinimap()}
              {renderLegend()}
              {renderCloseButton()}
            </Box>
          )}
        </TransformWrapper>
      </CardContent>
    </Card>
  );
}
