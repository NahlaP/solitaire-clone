import { useRef, useEffect, useState } from "react";
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from '@mui/material/Button';
import SvgViewer, { SvgViewerHandle } from "./svg-viewer";
import SvgComponent from "src/assets/illustrations/rdd-svg-v6";
import { paths } from "src/routes/paths";
import { useRouter } from "next/navigation";

export default function SeperateFlow() {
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

  const handleClick = (event: React.MouseEvent<SVGGElement, MouseEvent>) => {
    // alert(`Clicked on SVG object with ID: ${event.currentTarget.id}`);
    const formId = event.currentTarget.id.split(".")[1];

    

    const formPath = paths.form[formId as keyof typeof paths.form];
    if (formPath) {
      
      router.push(formPath.edit("GF09"));
    } else {
      console.error(`No path found for ID: ${event.currentTarget.id}`);
    }
  };

  return (
    <Card style={{ overflow: 'hidden', height: "90%", width: "80%" }}>
      <CardContent ref={divRef} style={{ height: '100%', padding: 0 }}>
        <SvgViewer ref={svgViewerRef} width={dimensions.width} height={dimensions.height}>
          <SvgComponent onClick={handleClick} />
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
