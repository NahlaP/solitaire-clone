'use client';

import {
  Box,
  Button,
  Drawer,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Chip,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { CloseIcon } from 'yet-another-react-lightbox';
import { useRouter } from 'next/navigation';
import awsAxios from 'src/utils/aws-axios';
import { IBaseForm } from 'src/types/base';
import { FORMFLOW, STATUSNAMES } from 'src/types/forms/form-names';
import { set } from 'nprogress';

export interface IVersionList {
  version: number;

  status: number;
  link: string;
}

interface Props {
  unitId: string;
  formNumber: number;
}

const VersionList: React.FC<Props> = ({ unitId, formNumber }) => {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const [versions, setVersions] = useState<IVersionList[]>([]);

  useEffect(() => {
    const fetchVersions = async () => {
      try {
        const { data } = await awsAxios.get(`/forms/unit/${unitId}/form/${formNumber}/details`);

        if (data && Array.isArray(data)) {
          const response = data as IBaseForm[];
          // Find the highest version number
          const maxVersion = Math.max(...response.map((item) => item.version || 0));

          const formattedVersions: IVersionList[] = response.map((item) => ({
            version: item.version || 0,
            status: item.statusId || 0,
            link:
              (item.version || 0) === maxVersion
                ? FORMFLOW[formNumber.toString()].link(unitId, true)
                : FORMFLOW[formNumber.toString()].link(unitId, true) + `?version=${item.version}`,
          }));

          setVersions(formattedVersions);
        }
      } catch (error) {
        console.error('Error fetching versions:', error);
      }
    };
    fetchVersions();
  }, [unitId, formNumber]);

  if (versions.length === 0) return null;

  return (
    <>
      <Box sx={{ mb: 4 }}>
        <Button
          variant="outlined"
          size="small"
          sx={{
            '&:hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.08)', // Adjust the hover color as needed
            },
          }}
          onClick={() => setOpen(true)}
        >
          Submission History
        </Button>
      </Box>
      <Drawer anchor="top" open={open} onClose={() => setOpen(false)} sx={{ padding: '20px' }}>
        <Box>
          <IconButton
            onClick={() => setOpen(false)}
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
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
                  <TableCell>
                    <Typography>Version</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography>Status</Typography>
                  </TableCell>
                  {/* <TableCell>
                    <Typography>Reviewed</Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Typography>Status</Typography>
                  </TableCell> */}
                </TableRow>
              </TableHead>
              <TableBody>
                {versions.map((item, index) => (
                  <TableRow
                    key={index}
                    onClick={() => {
                      setOpen(false);
                      if (typeof window !== 'undefined') {
                        window.location.href = item.link;
                      } else {
                        router.push(item.link);
                        router.refresh();
                      }
                    }}
                    sx={{
                      '&:hover': {
                        backgroundColor: 'rgba(0, 0, 0, 0.08)', // Adjust the hover color as needed
                        cursor: 'pointer',
                      },
                    }}
                  >
                    <TableCell>{item.version}</TableCell>
                    {/* <TableCell>{item.submitted}</TableCell>
                    <TableCell>{item.reviewed}</TableCell> */}
                    <TableCell>
                      <Chip
                        label={
                          STATUSNAMES[item.status.toString() as keyof typeof STATUSNAMES] ||
                          'Unknown Status'
                        }
                        color={item.status === 2 ? 'success' : 'error'}
                        sx={{ width: '100%' }}
                        // color={
                        //   item.status === 1
                        //     ? 'success'
                        //     : item.status === 2
                        //     ? 'error'
                        //     : 'default'
                        // }
                      />
                      {/* <Chip
                        type={item.status === 'APPROVED' ? 'success' : 'error'}
                        message={item.status}
                      /> */}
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
