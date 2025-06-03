import { useState, useEffect } from 'react';

import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import CardHeader from '@mui/material/CardHeader';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';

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

const mockDataNotes = async (): Promise<Note[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, text: 'First note', date: '2025-03-01' },
        { id: 2, text: 'Second note', date: '2025-03-02' },
      ]);
    }, 1000);
  });
};

const formatDate = (date: Date) => {
  return date.toISOString().split('T')[0];
};

export default function NotesListWidget() {
  const [notesData, setNotesData] = useState<Note[]>([]);
  const [currentNote, setCurrentNote] = useState<Note | null>(null);

  const popover = usePopover();
  const addNotesList = useBoolean();

  useEffect(() => {
    const fetchNotes = async () => {
      const notes = await mockDataNotes();
      setNotesData(notes);
    };

    fetchNotes();
  }, []);

  const handleAddNote = async (note: Note) => {
    const newNote = { ...note, id: Date.now(), date: formatDate(new Date()) };
    setNotesData((prev) => [newNote, ...prev]);
    addNotesList.onFalse();
  };

  const handleEditNote = async (note: Note) => {
    const updatedNote = { ...note, date: formatDate(new Date()) };
    setNotesData((prev) => [updatedNote, ...prev.filter((n) => n.id !== note.id)]);
    addNotesList.onFalse();
    setCurrentNote(null);
  };

  const handleDeleteNote = async (id: number) => {
    setNotesData((prev) => prev.filter((note) => note.id !== id));
    popover.onClose();
  };

  const handleOpenDialog = (note: Note | null = null) => {
    setCurrentNote(note);
    addNotesList.onTrue();
  };

  useEffect(() => {
    if (currentNote) {
      addNotesList.onTrue();
    }
  }, [currentNote]);

  return (
    <Card>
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
                  <TableCell
                    sx={{
                      maxWidth: 200,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {note.text}
                  </TableCell>
                  <TableCell>{note.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Scrollbar>
      </TableContainer>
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
        key={currentNote?.id || 'new'}
      />
    </Card>
  );
}
