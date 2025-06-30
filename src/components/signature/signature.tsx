'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, SxProps } from '@mui/material';
import SignatureCanvas from 'react-signature-canvas';
import { useAuthContext } from 'src/auth/hooks';
import awsAxios from 'src/utils/aws-axios';
import { USERAPI } from 'src/types/official/user';
import { toast } from 'sonner';
import axios from 'axios';
import { LoadingButton } from '@mui/lab';
import { set } from 'nprogress';
import Image from 'next/image';

interface Props {
  sx?: SxProps;
  onChange?: (signature: string) => void;
  formMode?: boolean;
  isSigned?: boolean;
  disabled?: boolean;
  viewMode?: boolean;
  isOpen?: boolean; // <-- Add this line
  onOpenChange?: (open: boolean) => void; // <-- Optional: callback for controlled mode
  noChild?: boolean; // Optional prop to disable child rendering
  submitAction?: () => void; // Optional prop for submit action
}

const Signature: React.FC<Props> = ({
  sx,
  onChange,
  formMode = false,
  isSigned = false,
  disabled = false,
  viewMode = false,
  isOpen, // <-- Add this line
  onOpenChange, // <-- Add this line
  noChild = false, // Optional prop to disable child rendering,
  submitAction, // Optional prop for submit action
}) => {
  const { user, setState } = useAuthContext();
  const [internalOpen, setInternalOpen] = useState(false);
  const open = typeof isOpen === 'boolean' ? isOpen : internalOpen; // <-- Controlled or uncontrolled

  const [editMode, setEditMode] = useState(!Boolean(user?.signatureImageDownloadUrl));
  const sigCanvasRef = useRef<SignatureCanvas>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [canvasWidth, setCanvasWidth] = useState(500);
  const [loading, setLoading] = useState(false);

  const handleOpen = () => {
    if (typeof isOpen === 'boolean') {
      onOpenChange?.(true);
    } else {
      setInternalOpen(true);
    }
  };

  const handleClose = () => {
    if (typeof isOpen === 'boolean') {
      onOpenChange?.(false);
    } else {
      setInternalOpen(false);
    }
  };

  useEffect(() => {
    console.log('User signature URL:', user?.signatureImageDownloadUrl);
    if (!user?.signatureImageDownloadUrl) {
      setEditMode(true); // If no signature exists, set to edit mode
    }
  }, [user?.signatureImageDownloadUrl]);

  const handleClear = () => {
    sigCanvasRef.current?.clear();
  };

  const handleSave = async () => {
    const signatureData = sigCanvasRef.current?.toDataURL(); // Save the signature as a data URL

    if (signatureData && user) {
      setLoading(true);
      const res = await fetch(signatureData);
      const blob = await res.blob();

      // send singature to the server
      try {
        const generateFileName = `signature-${user?.userId}-${Date.now()}.png`;
        console.log('URL', `${USERAPI}/${encodeURIComponent(user?.PK || '')}`);
        console.log('SEND DATA', {
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          contact: user.contact,
          address: user.address,
          initials: user.initials,
          role: user.role,
          units: user.units,
          updatedBy: user?.PK,
          signatureImage: {
            fileName: generateFileName,
          },
        });

        const { data } = await awsAxios.put(`${USERAPI}/${encodeURIComponent(user?.PK || '')}`, {
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          contact: user.contact,
          address: user.address,
          initials: user.initials,
          role: user.role,
          units: user.units,
          updatedBy: user?.PK,
          signatureImage: {
            fileName: generateFileName,
          },
        });

        if (data.signatureImage && data.signatureImage.uploadUrl) {
          await axios.put(data.signatureImage.uploadUrl, blob, {
            headers: {
              'Content-Type': 'image/png',
            },
          });

          setEditMode(false); // Exit edit mode after saving
          onOpenChange ? onOpenChange(false) : setInternalOpen(false); // Close the dialog

          setState?.({
            user: user
              ? {
                  ...user,
                  signatureImageDownloadUrl: data.signatureImageDownloadUrl,
                }
              : null,
            loading: false,
          });

          toast.success('Signature saved successfully!');
        }
      } catch (error) {
        toast.error('Failed to save signature. Please try again.');
        console.error('Error saving signature:', error);
      }
    }
    setLoading(false);

    handleClose();
  };

  // handle on change sign form
  const signForm = () => {
    if (user?.signatureImageDownloadUrl && onChange) {
      onChange(user.signatureImageDownloadUrl);
      toast.success('Signature applied to form successfully!');
    } else {
      toast.error('No signature available to apply to the form.');
    }

    setInternalOpen(false);
  };

  useEffect(() => {
    if (open) {
      const updateCanvasWidth = () => {
        const dialog = document.getElementById('signature-dialog');
        if (dialog) {
          setCanvasWidth(dialog.clientWidth); // Adjust for padding
        }
      };

      updateCanvasWidth();
      window.addEventListener('resize', updateCanvasWidth);

      return () => {
        window.removeEventListener('resize', updateCanvasWidth);
      };
    }
  }, [open, dialogRef]);

  return (
    <>
      {!noChild && (
        <Button variant="contained" size="small" onClick={handleOpen} sx={sx} disabled={disabled}>
          {formMode && isSigned ? 'Signed' : formMode ? 'Sign Here' : 'Signature'}
        </Button>
      )}
      <Dialog open={open} onClose={handleClose} ref={dialogRef}>
        <DialogTitle>{editMode ? 'Sign here' : 'Current Signature'}</DialogTitle>
        {editMode ? (
          <>
            <DialogContent id="signature-dialog">
              <SignatureCanvas
                ref={sigCanvasRef}
                penColor="black"
                canvasProps={{
                  width: canvasWidth, // Dynamically set width
                  height: 200,
                  className: 'sigCanvas',
                  style: { border: '1px solid #ccc', borderRadius: '4px' },
                }}
              />
            </DialogContent>
            {!viewMode && (
              <DialogActions>
                <Button onClick={handleClear} color="secondary" disabled={loading}>
                  Clear
                </Button>
                <LoadingButton
                  onClick={handleSave}
                  variant="contained"
                  color="primary"
                  loading={loading}
                >
                  Save
                </LoadingButton>
              </DialogActions>
            )}
          </>
        ) : (
          <>
            <DialogContent>
              {user?.signatureImageDownloadUrl ? (
                <div style={{ width: canvasWidth, height: '200px' }}>
                  <img
                    src={user.signatureImageDownloadUrl}
                    alt="Signature"
                    // style={{ width: "400px", height: "auto", borderRadius: "4px" }}
                  />
                </div>
              ) : (
                <p>No signature available.</p>
              )}
            </DialogContent>
            {!viewMode && (
              <DialogActions>
                <Button onClick={() => setEditMode(true)} color="primary" variant="contained">
                  Edit Signature
                </Button>
                {formMode && (
                  <Button
                    onClick={() => {
                      submitAction ? submitAction() : signForm();
                      handleClose();
                    }}
                    color="primary"
                    variant="contained"
                  >
                    Sign
                  </Button>
                )}
              </DialogActions>
            )}
          </>
        )}
      </Dialog>
    </>
  );
};

export default Signature;
