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

import axios from 'axios';
import awsAxios, { baseURL } from 'src/utils/aws-axios';

import NewNotesDialog from 'src/sections/notes/new-note-dialog';

import { INotes, type Note } from 'src/types/notes';
import { useAuthContext } from 'src/auth/hooks';

const NOTES_LIST = [
  { id: 'note', label: 'Note' },
  { id: 'date', label: 'Date' },
];

const formatDate = (date: Date) => {
  return date.toISOString().split('T')[0];
};

export default function NotesList() {
  const { user } = useAuthContext();
  const [notesData, setNotesData] = useState<Note[]>([]);
  const [currentNote, setCurrentNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const popover = usePopover();
  const addNotesList = useBoolean();

  // Fetch notes from API (per user)
  useEffect(() => {
    if (!user?.userId) return;
    const fetchNotes = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await awsAxios.get(`/notes/user/${encodeURIComponent(user.userId)}`);
        setNotesData((res.data || []).map((note: any) => ({ ...note, id: note.noteId })));
        console.log('Fetched notesData:', res.data);
      } catch (err: any) {
        setError('Failed to load notes');
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, [user?.userId]);

  // Create note
  const handleAddNote = (note: Partial<Note>) => {
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await awsAxios.post('/notes', {
          subject: note.subject,
          body: note.body,
          userId: user?.userId,
          unitId: note.unitId,
        });
        const newNote = { ...res.data, id: res.data.noteId };
        setNotesData((prev) => [newNote, ...prev]);
        addNotesList.onFalse();
      } catch (err: any) {
        setError('Failed to add note');
      } finally {
        setLoading(false);
      }
    })();
  };

  // Update note
  const handleEditNote = (note: Partial<Note>) => {
    console.log('Editing note:', note);
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await awsAxios.put(`/notes/${encodeURIComponent(note.id!)}`, {
          subject: note.subject,
          body: note.body,
          userId: user?.userId,
          unitId: note.unitId,
        });
        const updatedNote = { ...res.data, id: res.data.noteId };
        setNotesData((prev) => [updatedNote, ...prev.filter((n) => n.id !== note.id)]);
        addNotesList.onFalse();
        setCurrentNote(null);
        setError(null);
      } catch (err: any) {
        setError('Failed to update note');
      } finally {
        setLoading(false);
      }
    })();
  };

  // Delete note
  const handleDeleteNote = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await awsAxios.delete(`/notes/${encodeURIComponent(id)}`, {
        data: { userId: user?.userId },
      });
      setNotesData((prev) => prev.filter((note) => note.id !== id));
      popover.onClose();
    } catch (err: any) {
      setError('Failed to delete note');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (note: Note | null = null) => {
    setCurrentNote(note);
    setError(null);
    addNotesList.onTrue();
  };

  useEffect(() => {
    if (currentNote) {
      addNotesList.onTrue();
    }
  }, [currentNote]);

  const stripHtml = (html: string) => html.replace(/<[^>]+>/g, '');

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

      {error && <div style={{ color: 'red', padding: 8 }}>{error}</div>}
      {loading && <div style={{ padding: 8 }}>Loading...</div>}

      <TableContainer>
        <Scrollbar>
          <Table>
            <TableHeadCustom
              headLabel={[
                { id: 'subject', label: 'Subject' },
                { id: 'body', label: 'Preview' },
                { id: 'date', label: 'Date' },
              ]}
            />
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
                    {note.subject}
                  </TableCell>
                  <TableCell
                    sx={{
                      maxWidth: 300,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {stripHtml(note.body)}
                  </TableCell>
                  <TableCell>{note.date ? new Date(note.date).toLocaleDateString() : ''}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Scrollbar>
      </TableContainer>
      <NewNotesDialog
        open={addNotesList.value}
        onClose={() => {
          addNotesList.onFalse();
          setError(null);
        }}
        onSave={currentNote ? handleEditNote : handleAddNote}
        onDelete={
          currentNote
            ? () => {
                handleDeleteNote(currentNote.id);
                addNotesList.onFalse();
                setError(null);
              }
            : undefined
        }
        currentNote={currentNote}
        key={currentNote?.id || 'new'}
      />
    </Card>
  );
}
