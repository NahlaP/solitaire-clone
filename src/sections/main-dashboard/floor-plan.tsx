'use client';

import React, { useState } from 'react';
import { Box, Card, CardHeader, Tabs, Tab, IconButton } from '@mui/material';
import { TransformWrapper, TransformComponent, ReactZoomPanPinchState } from 'react-zoom-pan-pinch';
import Add from '@mui/icons-material/Add';
import Remove from '@mui/icons-material/Remove';
import RestartAlt from '@mui/icons-material/RestartAlt';

import { useTabs } from 'src/hooks/use-tabs';
import { varAlpha } from 'src/theme/styles';
import { useFloorPlanContext } from './floor-plan-context';
import unitsData from 'src/_mock/_units/units.json';
import { type IUnit } from 'src/types/unit';

const extractFloorFromUnitNumber = (unitNumber: string): string => {
  const prefix = unitNumber.split('#')[0];
  switch (prefix) {
    case 'GF':
      return 'gf';
    case '1F':
      return '1f';
    case '2F':
      return '2f';
    default:
      return 'gf';
  }
};

//import GroundFloor from 'src/assets/illustrations/ground-floor';
import GroundFloor from 'src/assets/illustrations/solitaire-gf';
//import FirstFloor from 'src/assets/illustrations/first-floor';
import FirstFloor from 'src/assets/illustrations/solitaire-1f';
//import SecondFloor from 'src/assets/illustrations/second-floor';
import SecondFloor from 'src/assets/illustrations/solitaire-2f';

type ZoomControlsProps = {
  zoomIn: () => void;
  zoomOut: () => void;
  resetTransform: () => void;
};

export default function FloorPlan() {
  const { selectedTab, setSelectedTab, highlightedUnit, setHighlightedFromFloorPlan, unitData } = useFloorPlanContext();
  const tabs = useTabs(selectedTab);
  const [transformState, setTransformState] = useState<ReactZoomPanPinchState>({
    scale: 1,
    positionX: 0,
    positionY: 0,
    previousScale: 1,
  });

  // Update tabs when selectedTab changes from context
  React.useEffect(() => {
    tabs.setValue(selectedTab);
  }, [selectedTab, tabs]);

  // Check which floors have units based on the real data from context
  // Use unitData from context (populated by the unit list component with real backend data)
  const realUnits = Object.values(unitData);
  const floorsWithUnits = new Set(
    realUnits.map((unit) => {
      // Use the floor field from the real data if available, otherwise extract from unit number
      if (unit.floor) {
        if (unit.floor.toLowerCase().includes('ground') || unit.floor === 'Ground Floor') return 'gf';
        if (unit.floor.toLowerCase().includes('first') || unit.floor === 'First Floor') return '1f';
        if (unit.floor.toLowerCase().includes('second') || unit.floor === 'Second Floor') return '2f';
      }
      // Fallback to extracting from unit number
      return extractFloorFromUnitNumber(unit.unit || '');
    })
  );

  // Determine initial floor based on priority: GF > 1F > 2F
  const getInitialFloor = () => {
    if (floorsWithUnits.has('gf')) return 'gf';
    if (floorsWithUnits.has('1f')) return '1f';
    if (floorsWithUnits.has('2f')) return '2f';
    return 'gf'; // fallback
  };

  // Set initial tab if current selection has no units, but only when we have real data
  React.useEffect(() => {
    if (realUnits.length > 0 && !floorsWithUnits.has(selectedTab)) {
      const initialFloor = getInitialFloor();
      setSelectedTab(initialFloor);
    }
  }, [floorsWithUnits, selectedTab, setSelectedTab, realUnits.length]);

  const TAB_OPTIONS = [
    { value: 'gf', label: 'Ground Floor', disabled: realUnits.length > 0 && !floorsWithUnits.has('gf') },
    { value: '1f', label: 'First Floor', disabled: realUnits.length > 0 && !floorsWithUnits.has('1f') },
    { value: '2f', label: 'Second Floor', disabled: realUnits.length > 0 && !floorsWithUnits.has('2f') },
  ];

  // Helper functions for minimap viewport calculations
  const calculateViewportWidth = (state: ReactZoomPanPinchState) => {
    return Math.min(100, 100 / state.scale);
  };

  const calculateViewportHeight = (state: ReactZoomPanPinchState) => {
    return Math.min(100, 100 / state.scale);
  };

  const calculateViewportLeft = (state: ReactZoomPanPinchState) => {
    const viewportWidth = calculateViewportWidth(state);
    const centerOffsetX = 50 - state.positionX / state.scale / 10;
    return Math.max(0, Math.min(100 - viewportWidth, centerOffsetX - viewportWidth / 2));
  };

  const calculateViewportTop = (state: ReactZoomPanPinchState) => {
    const viewportHeight = calculateViewportHeight(state);
    const centerOffsetY = 50 - state.positionY / state.scale / 10;
    return Math.max(0, Math.min(100 - viewportHeight, centerOffsetY - viewportHeight / 2));
  };

  const renderMinimap = (
    FloorComponent: React.FC<{ 
      highlightedUnit?: string | null; 
      unitData?: Record<string, any>;
      setHighlightedFromFloorPlan?: (unitId: string | null) => void;
    }>
  ) => {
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
          }}
        >
          <FloorComponent 
            highlightedUnit={highlightedUnit} 
            unitData={unitData} 
            setHighlightedFromFloorPlan={() => {}} 
          />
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
        opacity: 0.8,
        minWidth: 180,
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: 'error.main',
              flexShrink: 0,
            }}
          />
          <Box sx={{ fontSize: '12px', fontWeight: 500 }}>Pending Design</Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: 'warning.main',
              flexShrink: 0,
            }}
          />
          <Box sx={{ fontSize: '12px', fontWeight: 500 }}>Under Design</Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: 'success.main',
              flexShrink: 0,
            }}
          />
          <Box sx={{ fontSize: '12px', fontWeight: 500 }}>Approved Design</Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: 'primary.main',
              flexShrink: 0,
            }}
          />
          <Box sx={{ fontSize: '12px', fontWeight: 500 }}>Unit Handed Over</Box>
        </Box>
      </Box>
    </Box>
  );

  const svgWrapperStyle = {
    width: '100%',
    height: '100%',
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
  };

  return (
    <Card sx={{ height: '100%', minHeight: 600, display: 'flex', flexDirection: 'column' }}>
      <CardHeader title="Tenants Fit-Out Progress Status" />
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: 0,
          p: 2,
        }}
      >
        <Tabs
          value={tabs.value}
          onChange={(e, value) => {
            tabs.onChange(e, value);
            setSelectedTab(value);
            // Reset transform state when switching tabs
            setTransformState({
              scale: 1,
              positionX: 0,
              positionY: 0,
              previousScale: 1,
            });
          }}
          sx={{
            px: 3,
            boxShadow: (theme) =>
              `inset 0 -2px 0 0 ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
          }}
        >
          {TAB_OPTIONS.map((tab) => (
            <Tab key={tab.value} value={tab.value} label={tab.label} disabled={tab.disabled} />
          ))}
        </Tabs>
        <Box
          sx={{
            flex: 1,
            minHeight: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'auto',
          }}
        >
          {tabs.value === 'gf' && (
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
                  <TransformComponent wrapperStyle={svgWrapperStyle} contentStyle={svgWrapperStyle}>
                    <GroundFloor 
                      highlightedUnit={highlightedUnit} 
                      unitData={unitData} 
                      setHighlightedFromFloorPlan={setHighlightedFromFloorPlan}
                    />
                  </TransformComponent>
                  {renderControls({ zoomIn, zoomOut, resetTransform })}
                  {renderMinimap(GroundFloor)}
                  {renderLegend()}
                </Box>
              )}
            </TransformWrapper>
          )}
          {tabs.value === '1f' && (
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
                  <TransformComponent wrapperStyle={svgWrapperStyle} contentStyle={svgWrapperStyle}>
                    <FirstFloor 
                      highlightedUnit={highlightedUnit} 
                      unitData={unitData} 
                      setHighlightedFromFloorPlan={setHighlightedFromFloorPlan}
                    />
                  </TransformComponent>
                  {renderControls({ zoomIn, zoomOut, resetTransform })}
                  {renderMinimap(FirstFloor)}
                  {renderLegend()}
                </Box>
              )}
            </TransformWrapper>
          )}
          {tabs.value === '2f' && (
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
                  <TransformComponent wrapperStyle={svgWrapperStyle} contentStyle={svgWrapperStyle}>
                    <SecondFloor 
                      highlightedUnit={highlightedUnit} 
                      unitData={unitData} 
                      setHighlightedFromFloorPlan={setHighlightedFromFloorPlan}
                    />
                  </TransformComponent>
                  {renderControls({ zoomIn, zoomOut, resetTransform })}
                  {renderMinimap(SecondFloor)}
                  {renderLegend()}
                </Box>
              )}
            </TransformWrapper>
          )}
        </Box>
      </Box>
    </Card>
  );
}
