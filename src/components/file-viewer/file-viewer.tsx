import { IUpload } from "src/types/base";
import { Stack, Box, Typography, IconButton } from "@mui/material";
import { Iconify } from "src/components/iconify";
import React, { useEffect, useState } from "react";

const FileViwer: React.FC<{
  files: IUpload[];
  edit?: boolean;
  onChange?: (toDelete: string[]) => void;
}> = ({ files, edit, onChange }) => {
  // Track which files are marked for deletion (by fileKey)
  const [toDelete, setToDelete] = useState<string[]>([]);

  const handleDelete = (fileKey: string) => {
    setToDelete((prev) => {
      const updated = prev.includes(fileKey)
        ? prev.filter((key) => key !== fileKey) // undelete
        : [...prev, fileKey]; // delete

      onChange?.(updated); // Notify parent component of changes
      return updated;
    });
  };


  if (!files || files.length === 0) return null;

  return (
    <Stack spacing={2}>
      
      {files.map((file, idx) => {
        const markedForDelete = toDelete.includes(file.fileKey);
        return (
          <Box
            key={file.fileKey || idx}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              border: 1,
              borderColor: "divider",
              borderRadius: 1,
              px: 2,
              py: 1,
              bgcolor: "background.paper",
            }}
          >
            <Box>
              <Typography
                variant="body1"
                sx={markedForDelete ? { textDecoration: "line-through", color: "text.disabled" } : undefined}
              >
                {file.fileName}
              </Typography>
            </Box>
            {edit ? (
              <IconButton
                color={markedForDelete ? "default" : "error"}
                aria-label={markedForDelete ? "Undo Delete" : "Delete"}
                onClick={() => handleDelete(file.fileKey)}
              >
                <Iconify
                  icon={markedForDelete ? "solar:undo-left-bold" : "solar:trash-bin-trash-bold"}
                  width={24}
                  height={24}
                />
              </IconButton>
            ) : (
              <IconButton
                component="a"
                href={file.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                color="primary"
                aria-label="Download"
              >
                <Iconify icon="solar:cloud-download-bold" width={24} height={24} />
              </IconButton>
            )}
          </Box>
        );
      })}
    </Stack>
  );
};

export default FileViwer;