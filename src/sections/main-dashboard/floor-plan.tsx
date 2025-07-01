'use client';

import { Box, Card, CardHeader, Tabs, Tab, IconButton } from '@mui/material';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import Add from '@mui/icons-material/Add';
import Remove from '@mui/icons-material/Remove';
import RestartAlt from '@mui/icons-material/RestartAlt';

import { useTabs } from 'src/hooks/use-tabs';
import { varAlpha } from 'src/theme/styles';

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
  const tabs = useTabs('gf');

  const TAB_OPTIONS = [
    { value: 'gf', label: 'Ground Floor' },
    { value: '1f', label: 'First Floor' },
    { value: '2f', label: 'Second Floor' },
  ];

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
          '&:hover': { bgcolor: 'action.hover' }
        }}
      >
        <Add />
      </IconButton>
      <IconButton 
        onClick={() => zoomOut()} 
        size="small"
        sx={{ 
          bgcolor: 'background.default',
          '&:hover': { bgcolor: 'action.hover' }
        }}
      >
        <Remove />
      </IconButton>
      <IconButton 
        onClick={() => resetTransform()} 
        size="small"
        sx={{ 
          bgcolor: 'background.default',
          '&:hover': { bgcolor: 'action.hover' }
        }}
      >
        <RestartAlt />
      </IconButton>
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
            onChange={tabs.onChange}
            sx={{
              px: 3,
              boxShadow: (theme) =>
                `inset 0 -2px 0 0 ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
            }}
          >
            {TAB_OPTIONS.map((tab) => (
              <Tab key={tab.value} value={tab.value} label={tab.label} />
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
              >
                {({ zoomIn, zoomOut, resetTransform, ...rest }) => (
                  <Box sx={{ width: '100%', height: '100%', position: 'relative' }}>
                    <TransformComponent
                      wrapperStyle={svgWrapperStyle}
                      contentStyle={svgWrapperStyle}
                    >
                      <GroundFloor />
                    </TransformComponent>
                    {renderControls({ zoomIn, zoomOut, resetTransform })}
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
              >
                {({ zoomIn, zoomOut, resetTransform, ...rest }) => (
                  <Box sx={{ width: '100%', height: '100%', position: 'relative' }}>
                    <TransformComponent
                      wrapperStyle={svgWrapperStyle}
                      contentStyle={svgWrapperStyle}
                    >
                      <FirstFloor />
                    </TransformComponent>
                    {renderControls({ zoomIn, zoomOut, resetTransform })}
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
              >
                {({ zoomIn, zoomOut, resetTransform, ...rest }) => (
                  <Box sx={{ width: '100%', height: '100%', position: 'relative' }}>
                    <TransformComponent
                      wrapperStyle={svgWrapperStyle}
                      contentStyle={svgWrapperStyle}
                    >
                      <SecondFloor />
                    </TransformComponent>
                    {renderControls({ zoomIn, zoomOut, resetTransform })}
                  </Box>
                )}
              </TransformWrapper>
            )}
          </Box>
      </Box>
    </Card>
  );
}
