"use client";

import React, { useState, useRef, useEffect } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import SignatureCanvas from "react-signature-canvas";

const Signature: React.FC = () => {
  const [open, setOpen] = useState(false);
  const sigCanvasRef = useRef<SignatureCanvas>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [canvasWidth, setCanvasWidth] = useState(500); // Default width

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleClear = () => {
    sigCanvasRef.current?.clear();
  };

  const handleSave = () => {
    const signatureData = sigCanvasRef.current?.toDataURL(); // Save the signature as a data URL
    console.log("Signature Data:", signatureData);
    handleClose();
  };

  useEffect(() => {
    console.log("Dialog Ref:", dialogRef.current);
    if (open) {

      const updateCanvasWidth = () => {
        const dialog = document.getElementById("signature-dialog");
        if (dialog) {
          setCanvasWidth(dialog.clientWidth); // Adjust for padding
        }
      };

      updateCanvasWidth();
      window.addEventListener("resize", updateCanvasWidth);

      return () => {
        window.removeEventListener("resize", updateCanvasWidth);
      };
    }
  }, [open, dialogRef]);

  return (
    <div>
      <Button variant="contained" size="large" onClick={handleOpen}>
        Sign Form
      </Button>

      <Dialog open={open} onClose={handleClose} ref={dialogRef}>
        <DialogTitle>Sign Here</DialogTitle>
        <DialogContent id="signature-dialog" >
          <SignatureCanvas
            ref={sigCanvasRef}
            penColor="black"
            canvasProps={{
              width: canvasWidth, // Dynamically set width
              height: 200,
              className: "sigCanvas",
              style: { border: "1px solid #ccc", borderRadius: "4px" },
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClear} color="secondary">
            Clear
          </Button>
          <Button onClick={handleSave} variant="contained" color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default Signature;