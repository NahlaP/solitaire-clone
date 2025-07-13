import * as React from 'react';
import { memo, useEffect, useRef, useState } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { SvgFormId } from 'src/types/rddFlow';
import { Iconify } from '../../components/iconify';
import SvgComponent from './rdd-svg-v6';

type Props = {
  parentHeight: number | undefined;
  parentWidth: number | undefined;
  panX: number;
  panY: number;
  zoomLevel: number;
  fullscreen?: boolean;
};

function RddFlow({ parentHeight, parentWidth, panX, panY, zoomLevel, fullscreen }: Props) {
  const router = useRouter();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  // Remove Viewer ref and ReactSVGPanZoom type usage

  const handleMouseOver = (event: React.MouseEvent<SVGGElement, MouseEvent>) => {
    setHoveredId(event.currentTarget.id);
  };

  const handleMouseOut = () => {
    setHoveredId(null);
  };

  const handleClick = (event: React.MouseEvent<SVGGElement, MouseEvent>) => {
    // alert(`Clicked on SVG object with ID: ${event.currentTarget.id}`);
    const formId = event.currentTarget.id.split('.')[1];

    const formPath = paths.form[formId as keyof typeof paths.form];
    if (formPath) {
      router.push(formPath.edit('GF09'));
    } else {
      console.error(`No path found for ID: ${event.currentTarget.id}`);
    }
  };

  // Remove useEffect for Viewer.current.pan

  return (
    <>
      {parentWidth || parentHeight ? (
        <TransformWrapper initialScale={1} minScale={0.5} maxScale={4} centerOnInit>
          <TransformComponent
            wrapperStyle={{
              width: parentWidth || 0,
              height: fullscreen ? parentHeight || 100 : (parentHeight || 100) - 100,
            }}
          >
            <Box
              component="svg"
              width="100%"
              height="100%"
              //  viewBox="0 0 3016 968"
              viewBox="0 0 2750 1100"
              preserveAspectRatio="none"
              xmlSpace="preserve"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* <SvgComponent onClick={handleClick} /> */}
            </Box>
          </TransformComponent>
        </TransformWrapper>
      ) : null}
    </>
  );
}

export default RddFlow;
