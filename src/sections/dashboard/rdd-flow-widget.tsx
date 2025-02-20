import {useRef, useEffect, useState} from "react";

import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

import Box from '@mui/material/Box';
import Card from "@mui/material/Card"
import Dialog from "@mui/material/Dialog";
import Button from "@mui/material/Button";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import DialogContent from "@mui/material/DialogContent";

import {RddFlow} from 'src/assets/illustrations';

import {useResizeDetector} from "react-resize-detector";
import {Iconify} from "../../components/iconify";


type Props = {
  onFullScreen: () => void,
};

export default function RddFlowWidget({onFullScreen}: Props) {
  const { width, height, ref } = useResizeDetector();
  const [zoomState, setZoomState] = useState({ x: 150, y: 150, zoomLevel: 50 });

  useEffect(() => {
    setZoomState({ x:100, y:900, zoomLevel:50 });
  }, []);

  return (
    <Card style={{ height: '75vh', overflow: 'hidden' }}>
      <CardHeader
        title="Process"
        sx={{mb: 3}}
        action={
          <Button onClick={() => setZoomState({ x:100, y:900, zoomLevel:1 })}
                  endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={18} sx={{ml: -0.5}}/>}>View All</Button>
        }
      />
      <CardContent  ref={ref} style={{height: '100%', padding: 0 }}>
        <RddFlow parentWidth={width} parentHeight={height} panX={zoomState.x} panY={zoomState.y} zoomLevel={zoomState.zoomLevel}/>

      </CardContent>
    </Card>
  )
}

type DialogProps = {
  open: boolean,
  onClose
    :
    () => void;
};

export function RddFlowDialog({open, onClose}: DialogProps) {
  return (
    <Dialog  fullWidth maxWidth='xl' open={open} onClose={onClose}>
      <DialogContent sx={{p: 0}}>
          null
      </DialogContent>
    </Dialog>
)
}
