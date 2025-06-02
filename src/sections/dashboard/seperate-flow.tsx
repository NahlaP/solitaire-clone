import { useRef, useEffect, useState } from "react";
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from '@mui/material/Button';
import SvgViewer, { SvgViewerHandle } from "./svg-viewer";
import SvgComponent from "src/assets/illustrations/rdd-svg-v6";
import { paths } from "src/routes/paths";
import { useRouter } from "next/navigation";
import { PtlfDashboard } from "src/types/ptlf-dashboard";

export default function SeperateFlow({
  formStatuses,
  id
}: {
  formStatuses: PtlfDashboard["rddFlowWidget"];
  id: string;
}) {
  const divRef = useRef<HTMLDivElement>(null);
  const svgViewerRef = useRef<SvgViewerHandle>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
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

  return (
    <Card style={{ overflow: 'hidden', height: "90%", width: "80%" }}>
      <CardContent ref={divRef} style={{ height: '100%', padding: 0 }}>
        <SvgViewer ref={svgViewerRef} width={dimensions.width} height={dimensions.height}>
          <SvgComponent forms={formStatuses} id={id}  />
        </SvgViewer>
      </CardContent>
      <Button
        variant="contained"
        color="primary"
        onClick={handleReset}
        style={{
          position: 'absolute',
          bottom: 16,
          left: 16,
        }}
      >
        Reset View
      </Button>
    </Card>
  );
}
