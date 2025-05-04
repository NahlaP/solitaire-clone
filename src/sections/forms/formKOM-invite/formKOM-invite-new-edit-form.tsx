import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

// mui
import type { GridColDef, GridRowSelectionModel } from '@mui/x-data-grid';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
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
import InputAdornment from '@mui/material/InputAdornment';

// routes
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog/confirm-dialog';

import { IInviteModel } from 'src/types/forms/types';
import { type IMaterialSample } from 'src/types/forms/formMaterialSample';
import NewMaterialDialog from './formKOM-invite-new-item-dialog';
import EmailInput from './email-input';
import { FormKOMInviteSchema, IFormKOMInvite } from 'src/types/forms/formKOM-invite';
import { zodResolver } from '@hookform/resolvers/zod';
import { getFormInformation, setBaseData } from 'src/lib/api';
import { useCategoryStore } from 'src/store/useCategories';
import awsAxios from 'src/utils/aws-axios';
import { POSTPTLFAPI } from 'src/types/ptlf';

const INVITE_MOCK:IInviteModel[] = [
  {
    id: 1,
    email: "tester@tester.com",
    title: 'KOM Design',
    meetingDetails: "",
    date: new Date(),
    status: 'Pending',
  },
  {
    id: 2,
    email: "john_doe@tester.com",
    title: 'Material Fault',
    meetingDetails: "",
    date: new Date(),
    status: 'Confirmed',
  }
];

const columns: GridColDef[] = [
  // {
  //   field: 'photoReference',
  //   headerName: 'Photo Reference',
  //   flex: 1,
  //   minWidth: 160,
  //   filterable: false,
  //   // renderCell: (params) => <RenderCellPhotoRef params={params} />,
  // },
  {
    field: 'email',
    headerName: 'Email',
    flex: 1,
    minWidth: 260,
    filterable: false,
    hideable: false,
  },
  {
    field: 'title',
    headerName: 'Title',
    flex: 1,
    minWidth: 260,
    filterable: false,
    hideable: false,
  },
  {
    field: 'date',
    headerName: 'Date',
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

type Props = {
  currentFormMaterialSample?: IFormKOMInvite;
  unitNo?: string;
};

export default function FormKOMInviteNewEditForm({
  currentFormMaterialSample,
  unitNo,
}: Props) {
  const { categories } = useCategoryStore();
  const [emails,setEmails] = useState<string[]>([]);
  const [cc, setCC] = useState<string[]>([]);
  const [bcc, setBCC] = useState<string[]>([]);

  const methods = useForm({
    resolver: zodResolver(FormKOMInviteSchema),
    defaultValues: currentFormMaterialSample,
  });

  const isApproved = typeof currentFormMaterialSample?.statusId === 'number' && currentFormMaterialSample.statusId >= 1;

  useEffect(() => {
    if (currentFormMaterialSample?.formFields.to) {
      setEmails(currentFormMaterialSample.formFields.to);
    }
    if (currentFormMaterialSample?.formFields.cc) {
      setCC(currentFormMaterialSample.formFields.cc);
    }
  }, [currentFormMaterialSample]);

  const {
    reset,
    watch,
    setValue,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;


  // if edit then fetch the ptlf to insert base data
  useEffect(() => {
    if (categories.length > 0) {
      const fetchData = async () => {
        if (!currentFormMaterialSample) {
          const data = await setBaseData(unitNo || "", 2);

          const findCategory = categories.find((category) => category.id === data.categoryId);
          const findSubCategory = categories.find((category) => category.id === data.subcategoryId);

          reset({
            ...data,
            categoryName: findCategory?.name || "",
            subcategoryName: findSubCategory?.name || "",
          });
        }
      };
  
      fetchData();
    }
  }, [categories]);

  useEffect(() => {
    setValue('formFields.to', emails);
  }, [emails])


  const router = useRouter();

  const savedDraft = handleSubmit(async ( data ) => {
    try {
      console.log('saved draft', data);

      const { data:response } = await awsAxios.post(
        POSTPTLFAPI,
        {
          ...data,
          statusId: 0,
        }
      );

      if ("message" in response) {
        toast.error("Saved as draft");
      } else {
        router.replace(`/forms/formKOMInvite/${unitNo}/edit`)
      }

    } catch (error) {
      console.error(error);
    }
  }, () => {
    toast.error("Please fill in all required fields");
  })

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(currentFormMaterialSample ? 'Update success!' : 'Create success!');
      router.push(paths.dashboard.product.root);
      console.info('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  const renderUnitDetails = (
    <Box
      display="grid"
      gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }}
      sx={{ m: 4 }}
    >
      <Stack spacing={1.5} sx={{ typography: 'body2', mb: 1.5 }}>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Unit No.:
          </Box>
          {}
        </Stack>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Unit Name:
          </Box>
          {}
        </Stack>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Location:
          </Box>
          {}
        </Stack>
      </Stack>
      <Stack sx={{ typography: 'body2' }}>
        <Stack direction="row">
          <Box component="span" sx={{ width: 120, flexShrink: 0, typography: 'subtitle2' }}>
            Date:
          </Box>
          {}
        </Stack>
      </Stack>
    </Box>
  );

  const renderEmailHeader = (
    <Card>
      <CardHeader title="RECIPIENT DETAILS" sx={{ mb: 3 }} />
      <Divider />
      <Stack spacing={3} sx={{ p: 3 }}>
        <EmailInput label='to:' value={emails} onChange={setEmails} />
        <EmailInput label='cc:' value={cc} onChange={setCC} />
        <EmailInput label='bcc:' value={bcc} onChange={setBCC} />
      </Stack>
    </Card>
  )

  const renderMeetingDetails = (
    <Card>
      <CardHeader title="RECIPIENT DETAILS" sx={{ mb: 3 }} />
      <Divider />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Stack direction="row" spacing={3}>
          {/* <Field.DatePicker
            name='Date'
          /> */}
          <Field.Text 
            name='formFields.meetingLink'
            label='Meeting Link'
          />
          <Field.MobileDateTimePicker
            name='formFields.meetingTime'
            label='Time'
          />
        </Stack>
        <Field.Text name="formFields.message" label="Message" multiline rows={4} />
      </Stack>
    </Card>
  )

  const renderComment = (
    <Card>
      <CardHeader title="RECIPIENT DETAILS" sx={{ mb: 3 }} />
      <Divider />
      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="formFields.remarks" label="Comment" multiline rows={4} />
      </Stack>
    </Card>
  )

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="row" justifyContent="flex-end" flexWrap="wrap">
        {!isApproved && (
          <LoadingButton
            color="inherit"
            size="large"
            variant="outlined"
            type='button'
            loading={isSubmitting}
            disabled={isApproved}
            onClick={savedDraft}
          >
            Save as draft
          </LoadingButton>
      )}
      {!isApproved && (
        <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting} disabled={isApproved}>
          {!currentFormMaterialSample ? 'Submit' : 'Save changes'}
        </LoadingButton>
      )}
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack direction="column" spacing={4}>
        {/* <Card>
          <CardHeader title="INVITE COMMENT" />
          {renderUnitDetails}
        </Card>
        <Divider sx={{ borderStyle: 'dashed' }} /> */}
        {renderEmailHeader}
        {renderMeetingDetails}
        {renderComment}
        {renderActions}
      </Stack>
    </Form>
  );
}
