import { useRef, useEffect, useState } from 'react';

import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import DialogContent from '@mui/material/DialogContent';

import { RddFlow } from 'src/assets/illustrations';

import { useResizeDetector } from 'react-resize-detector';
import { Iconify } from '../../components/iconify';
import { IconButton, Modal, Stack } from '@mui/material';
import SeperateFlow from './seperate-flow';
import SvgViewer, { SvgViewerHandle } from './svg-viewer';
import SvgComponent from 'src/assets/illustrations/rdd-svg-v6';
import { paths } from 'src/routes/paths';
import { useRouter } from 'next/navigation';
import { PtlfDashboard } from 'src/types/ptlf-dashboard';

type Props = {
  onFullScreen: () => void;
  formStatuses: PtlfDashboard['rddFlowWidget'];
  id: string;
  isOffline?: boolean;
};

export default function RddFlowWidget({ onFullScreen, formStatuses, id, isOffline }: Props) {
  const router = useRouter();
  const { width, height, ref } = useResizeDetector();
  const [zoomState, setZoomState] = useState({ x: 150, y: 150, zoomLevel: 50 });
  const [open, setOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const svgViewerRef = useRef<SvgViewerHandle>(null);
  const divRef = useRef<HTMLDivElement>(null);

  const [cardDimension, setCardDimensions] = useState({
    height: 0,
    width: 0,
  });

  useEffect(() => {
    if (divRef.current) {
      setDimensions({
        width: divRef.current.clientWidth,
        height: divRef.current.clientHeight,
      });
    }
  }, []);

  useEffect(() => {
    setZoomState({ x: 100, y: 900, zoomLevel: 50 });
  }, []);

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

  const handleReset = () => {
    if (svgViewerRef.current) {
      svgViewerRef.current.resetViewBox();
    }
  };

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
            // <Button onClick={() => setOpen(true)}
            //         endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={18} sx={{ml: -0.5}}/>}>View All</Button>
            <Stack direction="row" spacing={1}>
              <IconButton onClick={() => handleReset()}>
                <Iconify icon="eva:refresh-outline" width={20} />
              </IconButton>
              <IconButton onClick={() => setOpen(true)}>
                <Iconify icon="eva:expand-outline" width={20} />
              </IconButton>
            </Stack>
          }
        />
        <CardContent ref={divRef} style={{ padding: 0, flexGrow: 1 }}>
          {/* <RddFlow parentWidth={width} parentHeight={height} panX={zoomState.x} panY={zoomState.y} zoomLevel={zoomState.zoomLevel} /> */}
          <SvgViewer ref={svgViewerRef} width={dimensions.width} height={dimensions.height}>
            <SvgComponent forms={formStatuses} id={id} offlineMode={isOffline} />
          </SvgViewer>
        </CardContent>
      </Card>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <SeperateFlow formStatuses={formStatuses} id={id} />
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
