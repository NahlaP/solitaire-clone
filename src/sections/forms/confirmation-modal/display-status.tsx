import { Alert, AlertTitle, IconButton, Typography, Stack } from "@mui/material";
import { STATUSNAMES } from "src/types/forms/form-names";
import { Iconify } from "src/components/iconify";
import { useEffect } from "react";

interface DisplayStatusProps {
  message: string;
  statusId: number;
  upload?: { fileName: string; downloadUrl: string };
}

const statusColor = (statusId: number): "success" | "info" | "warning" | "error" => {
  if (statusId === 2) return "success";
  if (statusId > 2) return "error";
  return "info";
};

const DisplayStatus: React.FC<DisplayStatusProps> = ({ message, statusId, upload }) => {

  useEffect(() => {
    console.log("Status ID:", upload);
  }, [upload])

  if (statusId === 0 || statusId === 1) return null;

  return (
    <Alert
      severity={statusColor(statusId)}
      sx={{ width: "100%" }}
    >
      <AlertTitle>
        {STATUSNAMES[statusId as unknown as keyof typeof STATUSNAMES] || "Status"}
      </AlertTitle>
      <Typography variant="body2" sx={{ mb: upload ? 0.5 : 0 }}>
        {message}
      </Typography>
      {upload && (
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 0.5 }}>
          <Typography variant="caption" color="text.secondary">
            {upload.fileName}
          </Typography>
          <IconButton
            component="a"
            href={upload.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            color="primary"
            aria-label="Download"
            size="small"
          >
            <Iconify icon="mdi:download" width={18} height={18} />
          </IconButton>
        </Stack>
      )}
    </Alert>
  );
};

export default DisplayStatus;