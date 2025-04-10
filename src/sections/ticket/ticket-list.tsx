import { useState } from 'react';

// mui
import { Box, Card, Stack, Button, Divider, Typography, CardHeader } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import {
  DataGrid,
  GridToolbarExport,
  GridActionsCellItem,
  GridColDef,
  GridRowSelectionModel,
  GridToolbarContainer,
  GridToolbarFilterButton,
  GridToolbarColumnsButton,
} from '@mui/x-data-grid';

import { useBoolean } from 'src/hooks/use-boolean';

import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog/confirm-dialog';

import { type ITicket, TicketType } from 'src/types/ticket';
import ticketsData from 'src/_mock/_tickets/tickets.json';
import TicketNewEditForm from './ticket-new-edit-form';

export default function TicketList() {
  const confirmDeleteRows = useBoolean();
  const addEditTicket = useBoolean();
  const [selectedRowIds, setSelectedRowIds] = useState<GridRowSelectionModel>([]);
  const [tickets, setTickets] = useState<ITicket[]>(
    ticketsData.map((ticket) => ({
      ...ticket,
      ticketType: ticket.ticketType as TicketType,
    }))
  );
  const [currentTicket, setCurrentTicket] = useState<ITicket | null>(null);

  const handleAddEditTicket = (updatedTicket: ITicket) => {
    setTickets((prevTickets) => {
      const index = prevTickets.findIndex((t) => t.id === updatedTicket.id);
      if (index !== -1) {
        return prevTickets.map((t) => (t.id === updatedTicket.id ? updatedTicket : t));
      }
      return [...prevTickets, updatedTicket];
    });

    addEditTicket.onFalse();
  };

  const handleEditTicket = (ticket: ITicket) => {
    setCurrentTicket(ticket);
    addEditTicket.onTrue();
  };

  const handleDeleteTicket = (id: number) => {
    setTickets((prevTickets) => prevTickets.filter((t) => t.id !== id));
  };

  const handleDeleteAll = () => {
    setTickets((prevTickets) =>
      prevTickets.filter((ticket) => !selectedRowIds.includes(ticket.id))
    );
    setSelectedRowIds([]);
    confirmDeleteRows.onFalse();
  };

  const generateNextTicketNumber = (tickets: ITicket[]) => {
    const ticketNumbers = tickets.map((t) => t.ticketNumber);
    const numbers = ticketNumbers
      .map((num) => parseInt(num.replace('TKT-', ''), 10))
      .filter((n) => !isNaN(n));

    const max = Math.max(0, ...numbers);
    const next = max + 1;

    return `TKT-${next.toString().padStart(4, '0')}`;
  };

  const columns: GridColDef[] = [
    {
      field: 'ticketNumber',
      headerName: 'Ticket Number',
      flex: 1,
      minWidth: 150,
      filterable: true,
      hideable: false,
    },
    {
      field: 'ticketType',
      headerName: 'Type',
      flex: 1,
      minWidth: 160,
      filterable: true,
    },
    {
      field: 'subject',
      headerName: 'Subject',
      flex: 1,
      minWidth: 260,
      filterable: false,
      hideable: false,
    },
    {
      field: 'issueDate',
      headerName: 'Date Issued',
      flex: 1,
      minWidth: 160,
      filterable: true,
    },
    {
      field: 'status',
      headerName: 'Status',
      filterable: true,
    },
    {
      field: 'comments',
      headerName: 'Comments',
      flex: 1,
      minWidth: 260,
      filterable: true,
    },
    {
      field: 'actions',
      type: 'actions',
      disableColumnMenu: true,
      sortable: false,
      filterable: false,
      align: 'right',
      headerAlign: 'right',
      getActions: (params: { row: ITicket }) => [
        <GridActionsCellItem
          label="Edit"
          showInMenu
          icon={<Iconify icon="solar:pen-bold" />}
          onClick={() => handleEditTicket(params.row)}
        />,
        <GridActionsCellItem
          label="Delete"
          showInMenu
          icon={<Iconify icon="solar:trash-bin-trash-bold" />}
          onClick={() => handleDeleteTicket(params.row.id)}
        />,
      ],
    },
  ];

  const renderDataGrid = (
    <DataGrid
      columns={columns}
      rows={tickets}
      checkboxSelection
      disableRowSelectionOnClick
      pageSizeOptions={[5, 10, 25]}
      sx={{
        '.MuiDataGrid-cell:focus, .MuiDataGrid-cell:focus-within': {
          outline: 'none',
        },
      }}
      onRowSelectionModelChange={(newSelectionMode) => {
        setSelectedRowIds(newSelectionMode);
      }}
      slots={{
        toolbar: () => (
          <>
            <GridToolbarContainer>
              <Stack
                direction="row"
                textAlign="center"
                justifyContent="space-between"
                spacing={1}
                sx={{ flexGrow: 1 }}
              >
                {<Typography variant="h6">Ticket List</Typography>}
                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    startIcon={<Iconify icon="mingcute:add-line" />}
                    onClick={() => {
                      setCurrentTicket(null);
                      addEditTicket.onTrue();
                    }}
                  >
                    New Ticket
                  </Button>

                  {!!selectedRowIds.length && (
                    <Button
                      size="small"
                      startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
                      color="error"
                      onClick={confirmDeleteRows.onTrue}
                    >
                      Delete ({selectedRowIds.length})
                    </Button>
                  )}
                  <GridToolbarColumnsButton />
                  <GridToolbarFilterButton />
                  {/* <GridToolbarExport /> */}
                </Stack>
              </Stack>
            </GridToolbarContainer>
          </>
        ),
      }}
    />
  );

  return (
    <>
      <Card>{renderDataGrid}</Card>

      <ConfirmDialog
        title="Delete"
        open={confirmDeleteRows.value}
        onClose={confirmDeleteRows.onFalse}
        content={
          <>
            Are you sure you want to delete <strong> {selectedRowIds.length} </strong> items?
          </>
        }
        action={
          <Button color="error" onClick={handleDeleteAll}>
            Delete
          </Button>
        }
      />
      <TicketNewEditForm
        open={addEditTicket.value}
        onClose={addEditTicket.onFalse}
        onEditCreate={handleAddEditTicket}
        newId={tickets.length + 1}
        newTicketNumber={generateNextTicketNumber(tickets)}
        currentTicket={currentTicket}
      />
    </>
  );
}
