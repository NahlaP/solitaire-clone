import { IUpload } from "src/types/base";
import { Stack, Box, Typography, IconButton } from "@mui/material";
import { Iconify } from "src/components/iconify";

const FileViwer: React.FC<{
  files: IUpload[];
}> = ({ files }) => {
  return (
    <Stack spacing={2}>
      {files.map((file, idx) => (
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
            <Typography variant="body1">{file.fileName}</Typography>
          </Box>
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
        </Box>
      ))}
    </Stack>
  );
};

export default FileViwer;