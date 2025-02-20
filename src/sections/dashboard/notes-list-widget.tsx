import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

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
  return (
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
                  <TableCell></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Scrollbar>
      </TableContainer>
    </Card>
  );
}
