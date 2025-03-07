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

import { INotes, type Note } from 'src/types/notes';

const NOTES_LIST = [
  { id: 'note', label: 'Note' },
  { id: 'date', label: 'Date' },
];

export default function NotesListWidget() {
  const [notesData, setNotesData] = useState<Note[]>([]);
  const [currentNote, setCurrentNote] = useState<Note | null>(null);

  const popover = usePopover();
  const addNotesList = useBoolean();

  const handleAddNote = (note: Note) => {
    setNotesData((prev) => {
      const updatedNotes = [...prev, note];
      return updatedNotes;
    });
    addNotesList.onFalse();
  };

  const handleEditNote = (note: Note) => {
    setNotesData((prev) => prev.map((n) => (n.id === note.id ? note : n)));
    addNotesList.onFalse();
    setCurrentNote(null);
  };

  const handleDeleteNote = (id: number) => {
    setNotesData((prev) => prev.filter((note) => note.id !== id));
    popover.onClose();
  };

  const handleOpenDialog = (note: Note | null = null) => {
    setCurrentNote(note);
    addNotesList.onTrue();
  };

  return (
    <>
      <Card sx={{ minHeight: 300 }}>
        <CardHeader
          title="Notes"
          sx={{ mb: 3 }}
          action={
            <Button
              startIcon={<Iconify icon="mingcute:add-line" />}
              onClick={() => handleOpenDialog()}
            >
              New Note
            </Button>
          }
        />
        <TableContainer>
          <Scrollbar>
            <Table>
              <TableHeadCustom headLabel={NOTES_LIST} />
              <TableBody>
                {notesData.map((note) => (
                  <TableRow
                    key={note.id}
                    hover
                    onClick={() => handleOpenDialog(note)}
                    sx={{ cursor: 'pointer' }}
                  >
                    <TableCell>{note.text}</TableCell>
                    <TableCell>{note.date}</TableCell>
                    {/* <TableCell sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <IconButton
                        color={popover.open ? 'inherit' : 'default'}
                        onClick={(e) => popover.onOpen(e)}
                      >
                        <Iconify icon="eva:more-vertical-fill" />
                      </IconButton>
                       <CustomPopover
                        open={popover.open}
                        anchorEl={popover.anchorEl}
                        onClose={popover.onClose}
                      >
                        <MenuList>
                          <MenuItem
                            onClick={() => {
                              handleOpenDialog(note);
                              popover.onClose();
                            }}
                          >
                            <Iconify icon="solar:eye-bold" />
                            Edit
                          </MenuItem>

                          <Divider sx={{ borderStyle: 'dashed' }} />

                          <MenuItem
                            sx={{ color: 'error.main' }}
                            onClick={() => handleDeleteNote(note.id)}
                          >
                            <Iconify icon="solar:trash-bin-trash-bold" />
                            Delete
                          </MenuItem>
                        </MenuList>
                      </CustomPopover> 
                    </TableCell> */}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Scrollbar>
        </TableContainer>
      </Card>
      <NewNotesDialog
        open={addNotesList.value}
        onClose={addNotesList.onFalse}
        onSave={currentNote ? handleEditNote : handleAddNote}
        onDelete={
          currentNote
            ? () => {
                handleDeleteNote(currentNote.id);
                addNotesList.onFalse();
              }
            : undefined
        }
        currentNote={currentNote}
      />
    </>
  );
}
