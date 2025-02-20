import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import { IconButton } from '@mui/material';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';
import { usePopover, CustomPopover } from 'src/components/custom-popover';
import { useBoolean } from 'src/hooks/use-boolean';

const NOTES_LIST = [
  { id: 'message', label: 'Message' },
  { id: 'date', label: 'Date' },
  { id: 'actions', label: '' },
];

const notesData = [
  { text: 'Lorem Ipsum Dolor', date: '02/18/2025' },
  { text: 'Lorem Ipsum Dolor', date: '02/10/2025' },
  { text: 'Lorem Ipsum Dolor', date: '02/10/2025' },
];

export default function NotesListWidget() {
  const popover = usePopover();

  return (
    <>
      <Card sx={{ minHeight: 300 }}>
        <CardHeader
          title="Notes"
          sx={{ mb: 3 }}
          action={
            <Button
              endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={18} sx={{ ml: -0.5 }} />}
            >
              View All
            </Button>
          }
        />
        <TableContainer>
          <Scrollbar>
            <Table>
              <TableHeadCustom headLabel={NOTES_LIST} />
              <TableBody>
                {notesData.map((note, index) => (
                  <TableRow key={index}>
                    <TableCell>{note.text}</TableCell>
                    <TableCell>{note.date}</TableCell>
                    <TableCell>
                      <IconButton
                        color={popover.open ? 'inherit' : 'default'}
                        onClick={popover.onOpen}
                      >
                        <Iconify icon="eva:more-vertical-fill" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Scrollbar>
        </TableContainer>
      </Card>
      <CustomPopover
        open={popover.open}
        anchorEl={popover.anchorEl}
        onClose={popover.onClose}
        slotProps={{ arrow: { placement: 'right-top' } }}
      >
        <MenuList>
          <MenuItem>
            <Iconify icon="solar:eye-bold" />
            View
          </MenuItem>

          <MenuItem>
            <Iconify icon="solar:pen-bold" />
            Edit
          </MenuItem>

          <Divider sx={{ borderStyle: 'dashed' }} />

          <MenuItem sx={{ color: 'error.main' }}>
            <Iconify icon="solar:trash-bin-trash-bold" />
            Delete
          </MenuItem>
        </MenuList>
      </CustomPopover>
    </>
  );
}
