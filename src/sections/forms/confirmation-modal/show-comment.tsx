import { useState } from "react";
import { Card, CardContent, CardHeader, Typography, IconButton, Box, Fab, Fade } from "@mui/material";
import { Iconify } from "src/components/iconify";
import { STATUSNAMES } from "src/types/forms/form-names";

const ShowComment: React.FC<{
  comment?: string;
  status?: number;
}> = ({ comment, status }) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!comment || !status) return null;

  return (
    <>
      <Fade in={isVisible}>
        <Box
          sx={{
            position: "fixed",
            bottom: 20,
            right: 20,
          }}
        >
          {isVisible && (
            <Card
              sx={{
                minWidth: 300,
                boxShadow: 10,
              }}
            >
              <CardHeader
                // title="Comment"
                title={STATUSNAMES[status.toString() as keyof typeof STATUSNAMES] || "Unknown Status"}
                action={
                  <IconButton onClick={() => setIsVisible(false)}>
                    <Iconify icon="eva:close-fill" width={20} height={20} />
                  </IconButton>
                }
              />
              <CardContent>
                <Typography variant="body2" color="text.secondary">
                  {comment}
                </Typography>
              </CardContent>
            </Card>
          )}
        </Box>
      </Fade>

      <Fade in={!isVisible}>
        <Box
          sx={{
            position: "fixed",
            bottom: 20,
            right: 20,
          }}
        >
          {!isVisible && (
            <Fab color="primary" onClick={() => setIsVisible(true)}>
              <Iconify icon="eva:message-circle-fill" width={24} height={24} />
            </Fab>
          )}
        </Box>
      </Fade>
    </>
  );
};

export default ShowComment;