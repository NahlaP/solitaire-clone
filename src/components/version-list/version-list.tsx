"use client";

import { Box, Button, Drawer, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography } from "@mui/material";
import React from "react";
import { CloseIcon } from "yet-another-react-lightbox";
import Chip from "../custom-chip/Chips";
import { useRouter } from "next/navigation";

export interface IVersionList {
  version: string;
  submitted: string;
  reviewed: string;
  status: string;
  link: string;
}

interface Props {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  data: IVersionList[];
}

const VersionList: React.FC<Props> = ({ isOpen, setIsOpen, data }) => {

  const router = useRouter();

  return (
    <>
      <Box sx={{  }}>
        <Button
          variant="outlined"
          onClick={() => setIsOpen(true)}
          size="small"
          sx={{
            '&:hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.08)', // Adjust the hover color as needed
            },
          }}
        >
          Submission History
        </Button>
      </Box>
      <Drawer anchor="top" open={isOpen}  onClose={() => setIsOpen(false)} sx={{padding: "20px"}}>
        <Box>
          <IconButton onClick={() => setIsOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Box display="flex" flexDirection="column" alignItems="center" pb={2}>
          <TableContainer
            sx={{
              width: {
                xs: '100%',
                md: '50%',
              },
              borderRadius: '0px',
            }}
            component={Paper}
            
          >
            <Table>
              <TableHead sx={{ backgroundColor: 'transparent' }}>
                <TableRow>
                  <TableCell><Typography>Version</Typography></TableCell>
                  <TableCell><Typography>Submitted</Typography></TableCell>
                  <TableCell><Typography>Reviewed</Typography></TableCell>
                  <TableCell align="center"><Typography>Status</Typography></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.map((item, index) => (
                  <TableRow
                    key={index}
                    onClick={() => {router.push(item.link); setIsOpen(false);}}
                    sx={{
                      "&:hover": {
                        backgroundColor: 'rgba(0, 0, 0, 0.08)', // Adjust the hover color as needed
                        cursor: 'pointer',
                      }
                    }}
                  >
                    <TableCell>{item.version}</TableCell>
                    <TableCell>{item.submitted}</TableCell>
                    <TableCell>{item.reviewed}</TableCell>
                    <TableCell>
                      <Chip
                        type={item.status === 'APPROVED' ? 'success' : 'error'}
                        message={item.status}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Drawer>
    </>
  );
};

export default VersionList;