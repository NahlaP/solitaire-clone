import { useEffect, useState, useRef } from 'react';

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
  Input,
} from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import {
  DataGrid,
  GridToolbarExport,
  GridActionsCellItem,
  GridColDef,
  gridClasses,
  GridRowSelectionModel,
  GridToolbarContainer,
  GridToolbarFilterButton,
  GridToolbarColumnsButton,
} from '@mui/x-data-grid';

import { useBoolean } from 'src/hooks/use-boolean';

import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog/confirm-dialog';
import { EmptyContent } from 'src/components/empty-content';

import {
  extractTicketFromString,
  type ITicket,
  ITicketList,
  ITicketMain,
  TicketType,
} from 'src/types/ticket';
import { IRoles } from 'src/types/official/user';
import ticketsData from 'src/_mock/_tickets/tickets.json';
import TicketNewEditForm from './ticket-new-edit-form';
import { toast } from 'sonner';
import awsAxios from 'src/utils/aws-axios';
import { useAuthContext } from 'src/auth/hooks';
import { status } from 'nprogress';
import { Field } from 'src/components/hook-form';

type Props = {
  currentUserRole: IRoles;
  canCreateOverride?: boolean;
  tab?: 'myTicket' | 'assignedTicket';
  highlightTicketId?: string | null;
};

function LegendItem({
  label,
  count,
  color,
  onClick,
  chipSx,
}: {
  label: string;
  count: number;
  color: 'default' | 'info' | 'warning' | 'success';
  onClick: () => void;
  chipSx?: object;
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
        ...chipSx,
      }}
    />
  );
}

export default function TicketList({ currentUserRole, canCreateOverride, tab, highlightTicketId }: Props) {
  const { user } = useAuthContext();

  const confirmDeleteRows = useBoolean();
  const addEditTicket = useBoolean();
  const [selectedRowIds, setSelectedRowIds] = useState<GridRowSelectionModel>([]);
  const [tickets, setTickets] = useState<ITicket[]>([]);
  const [currentTicket, setCurrentTicket] = useState<string | null>(null);
  const [readOnly, setReadOnly] = useState(false);
  const [ticketToResolve, setTicketToResolve] = useState<ITicket | null>(null);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [reason, setReason] = useState<string>('');
  const [isResolving, setIsResolving] = useState(false); // Add loading state
  const [filterButtonEl, setFilterButtonEl] = useState<HTMLButtonElement | null>(null);

  // fetch TICKETS
  useEffect(() => {
    const fetchTickets = async () => {
      if (user) {
        try {
          const { data } = await awsAxios.get(
            currentUserRole === 'SMT' && tab === 'assignedTicket'
              ? '/tickets'
              : `/tickets/submitter/${encodeURIComponent(user?.PK || '')}`
          );

          if (Array.isArray(data)) {
            const response = data as ITicketList[];

            setTickets(
              response.map((ticket) => {
                return {
                  id: ticket.PK,
                  status: ticket.status,
                  type: ticket.category as TicketType,
                  dateSubmitted: ticket.GSI1SK ? ticket.GSI1SK : ticket.GSI2SK ? ticket.GSI2SK : '',
                  subject: ticket.subject,
                };
              })
            );
          } else throw null;
        } catch (err) {
          toast.error('Error fetching tickets');
        }
      }
    };

    fetchTickets();
  }, []);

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
      return [updatedTicket, ...prevTickets];
    });

    addEditTicket.onFalse();
  };

  const handleEditTicket = (ticket: ITicket, readOnlyMode = false) => {
    setCurrentTicket(ticket.id);
    setReadOnly(readOnlyMode);
    addEditTicket.onTrue();
  };

  const handleDeleteTicket = (id: string) => {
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

  const handleResolveConfirm = async () => {
    if (ticketToResolve) {
      setIsResolving(true); // Start loading
      try {
        const { data } = await awsAxios.put(
          `/tickets/${encodeURIComponent(ticketToResolve.id)}/status`,
          {
            status: 'Closed',
            resolution: reason,
            updatedBy: user?.PK,
            sendNotifications: true,
          }
        );

        if ('error' in data) {
          toast.error(data.error);
          setTicketToResolve(null);
        } else {
          toast.success('Ticket resolved successfully');
          setTickets((prevTickets) =>
            prevTickets.map((t) => (t.id === ticketToResolve.id ? { ...t, status: 'Closed' } : t))
          );
          setTicketToResolve(null);
        }
      } catch (err) {
        toast.error('Error resolving ticket');
        setTicketToResolve(null);
      } finally {
        setIsResolving(false); // Stop loading
      }
    }
  };

  const filteredTickets = statusFilter ? tickets.filter((t) => t.status === statusFilter) : tickets;

  const columns: GridColDef[] = [
    {
      field: 'id',
      headerName: 'Ticket Number',
      flex: 1,
      minWidth: 150,
      filterable: true,
      hideable: false,
    },
    {
      field: 'type',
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
      field: 'dateSubmitted',
      headerName: 'Date Issued',
      flex: 1,
      minWidth: 160,
      filterable: true,
      renderCell: (params) => new Date(params.value).toLocaleString(),
    },
    {
      field: 'status',
      headerName: 'Status',
      filterable: true,
      flex: 1,
      minWidth: 140,
      renderCell: (params) => {
        const status = params.value;
        let chipProps = {};
        // let color: 'default' | 'info' | 'warning' | 'success' | 'error' = 'default';

        if (status === 'Open') {
          chipProps = {
            sx: { bgcolor: '#f4a58d', color: '#fff' },
          };
        } else if (status === 'In-Progress') {
          chipProps = {
            sx: { bgcolor: '#f8d7cd', color: '#fff' },
          };
        } else if (status === 'Closed') {
          chipProps = {
            sx: { bgcolor: '#ade597', color: '#fff' },
          };
        }

        return <Chip label={status} size="small" {...chipProps} />;
      },
    },
    // {
    //   field: 'comments',
    //   headerName: 'Comments',
    //   flex: 1,
    //   minWidth: 260,
    //   filterable: true,
    // },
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

  const renderToolbar = () => (
    <GridToolbarContainer>
      <Stack
        direction="row"
        textAlign="center"
        justifyContent="flex-start"
        spacing={1}
        sx={{ flexGrow: 1 }}
      >
        <Typography variant="h6">Ticket List</Typography>
      </Stack>

      <Stack
        direction="row"
        textAlign="center"
        justifyContent="center"
        spacing={1}
        sx={{ flexGrow: 1 }}
      >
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
          chipSx={{ bgcolor: '#f4a58d', color: '#fff', borderColor: '#f4a58d' }}
        />
        <LegendItem
          label="In-Progress"
          count={tickets.filter((t) => t.status === 'In-Progress').length}
          color="warning"
          onClick={() => setStatusFilter('In-Progress')}
          chipSx={{ bgcolor: '#f8d7cd', color: '#fff', borderColor: '#f8d7cd' }}
        />
        <LegendItem
          label="Closed"
          count={tickets.filter((t) => t.status === 'Closed').length}
          color="success"
          onClick={() => setStatusFilter('Closed')}
          chipSx={{ bgcolor: '#ade597', color: '#fff', borderColor: '#ade597' }}
        />
      </Stack>

      <Stack
        direction="row"
        textAlign="center"
        justifyContent="flex-end"
        spacing={1}
        sx={{ flexGrow: 1 }}
      >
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
        <GridToolbarColumnsButton />
        <GridToolbarFilterButton />
        {/* <GridToolbarExport /> */}
      </Stack>
    </GridToolbarContainer>
  );

  return (
    <>
      {/* <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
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
      </Stack> */}

      <DataGrid
        columns={columns}
        rows={filteredTickets}
        checkboxSelection
        disableRowSelectionOnClick
        pageSizeOptions={[5, 10, 25]}
        getRowClassName={(params) => 
          highlightTicketId && params.id === highlightTicketId ? 'highlighted-row' : ''
        }
        sx={{
          '.MuiDataGrid-cell:focus, .MuiDataGrid-cell:focus-within': {
            outline: 'none',
          },
          '& .highlighted-row': {
            backgroundColor: 'action.hover',
            '&:hover': {
              backgroundColor: 'action.selected',
            },
          },
        }}
        onRowSelectionModelChange={(newSelectionMode) => {
          setSelectedRowIds(newSelectionMode);
        }}
        slots={{
          toolbar: renderToolbar,
        }}
      />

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
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography variant="body1">
            Are you sure you want to mark ticket <strong>{ticketToResolve?.id}</strong> as resolved?
          </Typography>

          <Input
            multiline
            placeholder="Write solution..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            sx={{ p: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancelResolve} disabled={isResolving}>
            Cancel
          </Button>
          <LoadingButton
            color="success"
            onClick={handleResolveConfirm}
            loading={isResolving} // Show loading spinner
          >
            Resolve
          </LoadingButton>
        </DialogActions>
      </Dialog>

      <TicketNewEditForm
        open={addEditTicket.value}
        onClose={addEditTicket.onFalse}
        onEditCreate={handleAddEditTicket}
        newId={tickets.length + 1}
        newTicketNumber={''}
        currentTicket={currentTicket}
        readOnly={readOnly}
        currentUserRole={currentUserRole}
      />
    </>
  );
}
