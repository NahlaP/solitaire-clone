import type { GridColDef, GridRowSelectionModel } from '@mui/x-data-grid';

import { useState } from 'react';
import { useForm } from 'react-hook-form';

// mui
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';
import LoadingButton from '@mui/lab/LoadingButton';
import {
  DataGrid,
  GridToolbarExport,
  GridActionsCellItem,
  GridToolbarContainer,
  GridToolbarFilterButton,
  GridToolbarColumnsButton,
} from '@mui/x-data-grid';

// routes
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog/confirm-dialog';

import ITicket from 'src/types/ticket';
import NewTicketDialog from './ticket-new-item-dialog';

type Props = {
  currentFormTicket?: ITicket;
};

const TICKET_LIST_MOCK = [
  {
    id: 1,
    type: 'Technical',
    subject: 'Subject 01',
    priority: 'High',
    issueDate: Date(),
    status: 'Resolved',
  },
  {
    id: 2,
    type: 'Unit/ User Setup',
    subject: 'Subject 02',
    priority: 'Medium',
    issueDate: Date(),
    status: 'New',
  },
  {
    id: 3,
    type: 'Technical',
    subject: 'Subject 03',
    priority: 'Low',
    issueDate: Date(),
    status: 'New',
  },
];

const columns: GridColDef[] = [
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
    field: 'priority',
    headerName: 'Priority',
    flex: 1,
    minWidth: 260,
    filterable: true,
    hideable: false,
  },
  {
    field: 'issueDate',
    headerName: 'Date Issued',
    flex: 1,
    minWidth: 160,
    filterable: true,
    // renderCell: (params) => <RenderCellPhotoRef params={params} />,
  },
  {
    field: 'status',
    headerName: 'Status',
    filterable: true,
    // renderCell: (params) => <RenderCellStatus params={params} />,
  },
  {
    field: 'actions',
    type: 'actions',
    disableColumnMenu: true,
    sortable: false,
    filterable: false,
    align: 'right',
    headerAlign: 'right',
    getActions: () => [
      <GridActionsCellItem label="View" showInMenu icon={<Iconify icon="solar:eye-bold" />} />,
      <GridActionsCellItem label="Edit" showInMenu icon={<Iconify icon="solar:pen-bold" />} />,
      <GridActionsCellItem
        label="Delete"
        showInMenu
        icon={<Iconify icon="solar:trash-bin-trash-bold" />}
      />,
    ],
  },
];

export default function FormTicketNewEditForm({ currentFormTicket }: Props) {
  const confirmDeleteRows = useBoolean();
  const addEditTicketList = useBoolean();
  const [selectedRowIds, setSelectedRowIds] = useState<GridRowSelectionModel>([]);

  const methods = useForm({
    // resolver: zodResolver(Form14Schema),
    // defaultValues
  });

  const {
    reset,
    watch,
    setValue,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const router = useRouter();

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(currentFormTicket ? 'Update success!' : 'Create success!');
      router.push(paths.dashboard.product.root);
      console.info('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  const renderDataGrid = (
    <DataGrid
      columns={columns}
      rows={TICKET_LIST_MOCK}
      checkboxSelection
      disableRowSelectionOnClick
      pageSizeOptions={[5, 10, 25]}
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
                <Typography variant="h6">Material List</Typography>
                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    startIcon={<Iconify icon="mingcute:add-line" />}
                    onClick={addEditTicketList.onTrue}
                  >
                    Add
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
                  <GridToolbarExport />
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
      <Form methods={methods} onSubmit={onSubmit}>
        <Card>
          <CardHeader title="Ticket List" />
          {renderDataGrid}
        </Card>
      </Form>
      <ConfirmDialog
        title="Delete"
        open={confirmDeleteRows.value}
        onClose={confirmDeleteRows.onFalse}
        content={
          <>
            Are you sure you want to delete <strong> {selectedRowIds.length} </strong> items?
          </>
        }
        action={<Button color="error">Delete</Button>}
      />
      <NewTicketDialog
        open={addEditTicketList.value}
        onClose={addEditTicketList.onFalse}
        onEditCreate={() => null}
        newId={0}
      />
    </>
  );
}
