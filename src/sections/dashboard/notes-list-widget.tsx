import { useState } from 'react';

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
import { ConfirmDialog } from 'src/components/custom-dialog';
import { usePopover, CustomPopover } from 'src/components/custom-popover';
import { useBoolean } from 'src/hooks/use-boolean';

import NewNotesDialog from 'src/sections/dashboard/new-note-dialog';
import EditNotesDialog from 'src/sections/dashboard/noteSample';

const NOTES_LIST = [
  { id: 'note', label: 'Note' },
  { id: 'date', label: 'Date' },
  { id: 'actions', label: '' },
];

const notesData = [
  { text: 'Lorem Ipsum Dolor', date: '02/18/2025' },
  { text: 'Lorem Ipsum Dolor', date: '02/10/2025' },
  { text: 'Lorem Ipsum Dolor', date: '02/10/2025' },
];

export default function NotesListWidget() {
  const confirm = useBoolean();

  const popover = usePopover();

  const addNotesList = useBoolean();
  const addEditNotesList = useBoolean();

  return (
    <>
      <Card sx={{ minHeight: 300 }}>
        <CardHeader
          title="Notes"
          sx={{ mb: 3 }}
          action={
            <Button startIcon={<Iconify icon="mingcute:add-line" />} onClick={addNotesList.onTrue}>
              New Note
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
                    <TableCell sx={{ display: 'flex', justifyContent: 'flex-end' }}>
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
          <MenuItem onClick={addEditNotesList.onTrue}>
            <Iconify icon="solar:eye-bold" />
            Edit
          </MenuItem>

          <Divider sx={{ borderStyle: 'dashed' }} />

          <MenuItem sx={{ color: 'error.main' }}>
            <Iconify icon="solar:trash-bin-trash-bold" />
            Delete
          </MenuItem>
        </MenuList>
      </CustomPopover>
      <NewNotesDialog open={addNotesList.value} onClose={addNotesList.onFalse} />
      <EditNotesDialog open={addEditNotesList.value} onClose={addEditNotesList.onFalse} />
    </>
  );
}
