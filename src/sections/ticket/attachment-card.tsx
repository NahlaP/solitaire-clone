import React from "react";
import { Card, CardContent, Typography, Box, IconButton } from "@mui/material";
import { Icon } from "@iconify/react";

interface FileAttachmentProps {
  fileName: string;
  fileUrl: string;
  isImage?: boolean;
}

const FileAttachment: React.FC<FileAttachmentProps> = ({ fileName, fileUrl, isImage }) => {
  return (
    <Card
      sx={{
        display: "flex",
        alignItems: "center",
        padding: 2,
        borderRadius: 2,
        boxShadow: 2,
        maxWidth: 400,
        margin: "10px auto",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 60,
          height: 60,
          borderRadius: "8px",
          backgroundColor: "#f5f5f5",
          marginRight: 2,
        }}
      >
        {isImage ? (
          <Icon icon="mdi:image" style={{ fontSize: 40, color: "#1976d2" }} />
        ) : (
          <Icon icon="mdi:file-document-outline" style={{ fontSize: 40, color: "#1976d2" }} />
        )}
      </Box>
      <CardContent sx={{ flex: 1, padding: "0 8px" }}>
        <Typography variant="body1" noWrap>
          {fileName}
        </Typography>
        <Typography variant="caption" color="textSecondary">
          {isImage ? "Image File" : "Document File"}
        </Typography>
      </CardContent>
      <IconButton
        component="a"
        href={fileUrl}
        download={fileName}
        sx={{ color: "#1976d2" }}
      >
        <Icon icon="mdi:download" style={{ fontSize: 24 }} />
      </IconButton>
    </Card>
  );
};

export default FileAttachment;