import { useState } from 'react';

// mui
import {
  Box,
  Card,
  Stack,
  Button,
  Typography,
  CardHeader,
  Checkbox,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
} from '@mui/material';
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
import { IRoles } from 'src/types/official/user';
import ticketsData from 'src/_mock/_tickets/tickets.json';
import TicketNewEditForm from './ticket-new-edit-form';

type Props = {
  currentUserRole: IRoles;
  canCreateOverride?: boolean;
};

function LegendItem({
  label,
  count,
  color,
  onClick,
}: {
  label: string;
  count: number;
  color: 'default' | 'info' | 'warning' | 'success';
  onClick: () => void;
}) {
  return (
    <Chip
      label={
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2">{label}</Typography>
          <Box
            sx={{
              bgcolor: 'background.paper',
              px: 1,
              borderRadius: 1,
              fontSize: 12,
              fontWeight: 'bold',
              color: 'text.primary',
            }}
          >
            {count}
          </Box>
        </Box>
      }
      color={color}
      variant="outlined"
      clickable
      onClick={onClick}
      sx={{
        borderRadius: 2,
        fontWeight: 500,
        '& .MuiChip-label': {
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        },
      }}
    />
  );
}

export default function TicketList({currentUserRole, canCreateOverride}: Props) {
  const confirmDeleteRows = useBoolean();
  const addEditTicket = useBoolean();
  const [selectedRowIds, setSelectedRowIds] = useState<GridRowSelectionModel>([]);
  const [tickets, setTickets] = useState<ITicket[]>(
    ticketsData.map((ticket) => {
      const { createdBy, ...rest } = ticket;
      return {
        ...rest,
        ticketType: ticket.ticketType as TicketType,
        status: ticket.status as 'Open' | 'In-Progress' | 'Closed',
        createdBy: {
          userId: createdBy?.userId || 0,
          userName: createdBy?.userName || '',
          role: createdBy?.role || '',
        },
      };
    })
  );
  const [currentTicket, setCurrentTicket] = useState<ITicket | null>(null);
  const [readOnly, setReadOnly] = useState(false);
  const [ticketToResolve, setTicketToResolve] = useState<ITicket | null>(null);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);


  const rolesThatCanCreate: IRoles[] = ['LEAD', 'DELIVERY', 'DESIGNER', 'CAR', 'TAR', 'LEASING'];
  const rolesThatCanResolve: IRoles[] = ['LEAD', 'DELIVERY', 'DESIGNER', 'SMT'];

  const canCreate = canCreateOverride ?? rolesThatCanCreate.includes(currentUserRole);
  const canResolve = rolesThatCanResolve.includes(currentUserRole);
  const canDelete = canCreate;
  const canEdit = canCreate;
  const canView = canResolve && !canCreate;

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

  const handleEditTicket = (ticket: ITicket, readOnlyMode = false) => {
    setCurrentTicket(ticket);
    setReadOnly(readOnlyMode);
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

  const handleOpenResolve = (ticket: ITicket) => {
    setTicketToResolve(ticket);
  };

  const handleCancelResolve = () => {
    setTicketToResolve(null);
  };

  const handleResolveConfirm = () => {
    if (ticketToResolve) {
      setTickets((prevTickets) =>
        prevTickets.map((t) => (t.id === ticketToResolve.id ? { ...t, status: 'Closed' } : t))
      );
      setTicketToResolve(null);
    }
  };

  const filteredTickets = statusFilter ? tickets.filter((t) => t.status === statusFilter) : tickets;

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
      flex: 1,
      minWidth: 140,
      renderCell: (params) => {
        const status = params.value;
        let color: 'default' | 'info' | 'warning' | 'success' | 'error' = 'default';

        if (status === 'Open') color = 'info';
        else if (status === 'In-Progress') color = 'warning';
        else if (status === 'Closed') color = 'success';

        return <Chip label={status} color={color} size="small" />;
      },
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
      getActions: (params: { row: ITicket }) => {
        const { row } = params;
        const actions = [];
        const isClosed = row.status === 'Closed';
      
        // SMT logic
        if (currentUserRole === 'SMT') {
          if (!isClosed) {
            actions.push(
              <GridActionsCellItem
                label="Resolve"
                showInMenu
                icon={<Iconify icon="material-symbols:check-circle-outline-rounded" />}
                onClick={() => handleOpenResolve(row)}
              />
            );
          }

          actions.push(
            <GridActionsCellItem
              label="View"
              showInMenu
              icon={<Iconify icon="solar:eye-bold" />}
              onClick={() => handleEditTicket(row, true)}
            />
          );

          return actions;
        }

        // All other roles
        if (isClosed) {
          actions.push(
            <GridActionsCellItem
              label="View"
              showInMenu
              icon={<Iconify icon="solar:eye-bold" />}
              onClick={() => handleEditTicket(row, true)}
            />
          );
        } else {
          if (canEdit) {
            actions.push(
              <GridActionsCellItem
                label="Edit"
                showInMenu
                icon={<Iconify icon="solar:pen-bold" />}
                onClick={() => handleEditTicket(row, false)}
              />
            );
          }

          if (canResolve) {
            actions.push(
              <GridActionsCellItem
                label="Resolve"
                showInMenu
                icon={<Iconify icon="material-symbols:check-circle-outline-rounded" />}
                onClick={() => handleOpenResolve(row)}
              />
            );
          }

          if (canEdit) {
            actions.push(
              <GridActionsCellItem
                label="Delete"
                showInMenu
                icon={<Iconify icon="solar:trash-bin-trash-bold" />}
                onClick={() => handleDeleteTicket(row.id)}
              />
            );
          }
        }

        return actions;
      },
    },
  ];

  const renderDataGrid = (
    <DataGrid
      columns={columns}
      rows={filteredTickets}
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
                  {canCreate && (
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
                  )}

                  {!!selectedRowIds.length && canEdit && (
                    <Button
                      size="small"
                      color="error"
                      startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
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
      <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
        <LegendItem
          label="All"
          count={tickets.length}
          color="default"
          onClick={() => setStatusFilter(null)}
        />
        <LegendItem
          label="Open"
          count={tickets.filter((t) => t.status === 'Open').length}
          color="info"
          onClick={() => setStatusFilter('Open')}
        />
        <LegendItem
          label="In-Progress"
          count={tickets.filter((t) => t.status === 'In-Progress').length}
          color="warning"
          onClick={() => setStatusFilter('In-Progress')}
        />
        <LegendItem
          label="Closed"
          count={tickets.filter((t) => t.status === 'Closed').length}
          color="success"
          onClick={() => setStatusFilter('Closed')}
        />
      </Stack>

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

      <Dialog open={!!ticketToResolve} onClose={handleCancelResolve}>
        <DialogTitle>Resolve Ticket</DialogTitle>
        <DialogContent>
          Are you sure you want to mark ticket <strong>{ticketToResolve?.ticketNumber}</strong> as
          resolved?
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancelResolve}>Cancel</Button>
          <Button color="success" onClick={handleResolveConfirm}>
            Resolve
          </Button>
        </DialogActions>
      </Dialog>

      <TicketNewEditForm
        open={addEditTicket.value}
        onClose={addEditTicket.onFalse}
        onEditCreate={handleAddEditTicket}
        newId={tickets.length + 1}
        newTicketNumber={generateNextTicketNumber(tickets)}
        currentTicket={currentTicket}
        readOnly={readOnly}
        currentUserRole={currentUserRole}
      />
    </>
  );
}
