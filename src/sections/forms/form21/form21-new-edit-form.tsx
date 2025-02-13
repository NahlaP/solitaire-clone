// types
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';
// mui
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';
// routes
import { useRouter } from 'src/routes/hooks';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';

 import {SetFormDefaultValues} from "src/types/forms/form";
 import {type IForm21, Form21Schema, type Form21SchemaType} from "src/types/forms/form21";


 const ConfirmationStatus = [
    'Approved',
    'Not Approved',
]

const Status = [
    'Open',
    'Closed',
]

type Props = {
    currentForm21?: IForm21;
    unitNo?: string;
};


export default function Form21NewEditForm({currentForm21, unitNo}: Props){

    const defaultValues = useMemo(
        () => ({
          ...SetFormDefaultValues(currentForm21),
          ...{ fields: currentForm21?.fields || {
            tarConfirmationDate: '',
            architecturalSnagsCompletionDate: '',
            mepSnagsCompletionDate: '',
            cdCompletionCertificateCompletionDate: '',
            municipalityCompletionCertificateCompletionDate: '',
            closeOutAndAsBuiltDrawingsCompletionDate: '',
            checklist1: false,
            checklist2: false,
            rddConfirmationDate: '',
            financeConfirmationDate: '',
            generalManagerConfirmationDate: '',
            }}
        }), [currentForm21]
      )

    const methods = useForm<Form21SchemaType>({
    resolver: zodResolver(Form21Schema),
    defaultValues
    })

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
        toast.success(currentForm21? 'Update success!' : 'Create success!');
        router.push(paths.dashboard.product.root);
        console.info('DATA', data);
    } catch (error) {
        console.error(error);
    }
    });


    const renderLease = (

        <Card>
            <CardHeader title="Unit Details" subheader="Unit Information" sx={{ mb: 3 }} />
            <Divider />

            <Stack spacing={3} sx={{ p: 3 }}>

                <Box
                    columnGap={2}
                    rowGap={3}
                    display="grid"
                    gridTemplateColumns={{
                        xs: 'repeat(1, 1fr)',
                        md: 'repeat(2, 1fr)',
                    }}
                >
                    <Field.Text name="tenantDetails.shop" label="Shop Name" disabled/>
                    <Field.Text name="unitDetails.unitNumber" label="Unit Number" disabled/>

                    <Field.Text name="unitDetails.floor" label="Location" disabled/>
                    <Field.DatePicker name="Date" label="Date" />

                </Box>

            </Stack>

        </Card>

    );

    const renderTarRequest = (

        <Card>
            <CardHeader title="Tenant/ TAR Request" sx={{ mb: 3 }} />
            <Divider />

            <Stack spacing={3} sx={{ p: 3 }}>

                <Typography variant="subtitle2" sx={{ mb: 0.5, textAlign: 'justify' }}>
                    I, the undersigned hereby request reimbursement of the fit-out deposit as per attached copy  of the undated cheque received as issued to SOLITAIRE.
                    By signing this request, I confirm to have completed all fit-out snags and fulfilled the necessary Close-out  documents. 
                </Typography>

                <Box
                    columnGap={2}
                    rowGap={3}
                    display="grid"
                    gridTemplateColumns={{
                        xs: 'repeat(1, 1fr)',
                        md: 'repeat(2, 1fr)',
                    }}
                >
                    <Field.Text name="tarName" label="Tenant/ TAR Name" disabled/>
                    <Field.Text name="tarDesignation" label="Designation" disabled/>
                    <Field.Text name="tarCompanyName" label="Company" disabled/>
                    <Field.Text name="tarContactNo" label="Contact/ Mob. No." disabled/>
                    <Field.Text name="tarEmail" label="Email Address" disabled/>

                </Box>

                <Box
                    columnGap={2}
                    rowGap={3}
                    display="grid"
                    gridTemplateColumns={{
                        xs: 'repeat(1, 1fr)',
                        md: 'repeat(2, 1fr)',
                    }}
                >

                    <Field.Autocomplete
                        name="ConfirmationStatus"
                        label="Confirmation Status"
                        autoHighlight
                        options={ConfirmationStatus.map((option) => option)}
                        getOptionLabel={(option) => option}
                        renderOption={(props, option) => (
                            <li {...props} key={option}>
                                {option}
                            </li>
                        )}
                    />

                    <Field.DatePicker name="fields.tarConfirmationDate" label="Confirmation Date" />

                </Box>

            </Stack>

        </Card>

    );

    const renderRddUse = (

        <Card>
            <CardHeader title="RDD Use" sx={{ mb: 3 }} />
            <Divider />

            <Stack spacing={3} sx={{ p: 3 }}>

                <Box
                    columnGap={2}
                    rowGap={3}
                    display="grid"
                    gridTemplateColumns={{
                        xs: 'repeat(1, 1fr)',
                        md: 'repeat(3, 1fr)',
                    }}
                >

                    <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                        1. Architectural snags
                    </Typography>

                    <Field.DatePicker name="fields.architecturalSnagsCompletionDate" label="Completion Date" />
                    <Field.Autocomplete
                        name="Status"
                        label="Status"
                        autoHighlight
                        options={Status.map((option) => option)}
                        getOptionLabel={(option) => option}
                        renderOption={(props, option) => (
                            <li {...props} key={option}>
                                {option}
                            </li>
                        )}
                    />

                </Box>

                <Box
                    columnGap={2}
                    rowGap={3}
                    display="grid"
                    gridTemplateColumns={{
                        xs: 'repeat(1, 1fr)',
                        md: 'repeat(3, 1fr)',
                    }}
                >

                    <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                        2. MEP snags
                    </Typography>

                    <Field.DatePicker name="fields.mepSnagsCompletionDate" label="Completion Date" />
                    <Field.Autocomplete
                        name="Status"
                        label="Status"
                        autoHighlight
                        options={Status.map((option) => option)}
                        getOptionLabel={(option) => option}
                        renderOption={(props, option) => (
                            <li {...props} key={option}>
                                {option}
                            </li>
                        )}
                    />

                </Box>

                <Box
                    columnGap={2}
                    rowGap={3}
                    display="grid"
                    gridTemplateColumns={{
                        xs: 'repeat(1, 1fr)',
                        md: 'repeat(3, 1fr)',
                    }}
                >

                    <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                        3. CD Completion Certificate
                    </Typography>

                    <Field.DatePicker name="fields.cdCompletionCertificateCompletionDate" label="Completion Date" />
                    <Field.Autocomplete
                        name="Status"
                        label="Status"
                        autoHighlight
                        options={Status.map((option) => option)}
                        getOptionLabel={(option) => option}
                        renderOption={(props, option) => (
                            <li {...props} key={option}>
                                {option}
                            </li>
                        )}
                    />

                </Box>

                <Box
                    columnGap={2}
                    rowGap={3}
                    display="grid"
                    gridTemplateColumns={{
                        xs: 'repeat(1, 1fr)',
                        md: 'repeat(3, 1fr)',
                    }}
                >

                    <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                        4. Municipality Completion Certificate
                    </Typography>

                    <Field.DatePicker name="fields.municipalityCompletionCertificateCompletionDate" label="Completion Date" />
                    <Field.Autocomplete
                        name="Status"
                        label="Status"
                        autoHighlight
                        options={Status.map((option) => option)}
                        getOptionLabel={(option) => option}
                        renderOption={(props, option) => (
                            <li {...props} key={option}>
                                {option}
                            </li>
                        )}
                    />

                </Box>

                <Box
                    columnGap={2}
                    rowGap={3}
                    display="grid"
                    gridTemplateColumns={{
                        xs: 'repeat(1, 1fr)',
                        md: 'repeat(3, 1fr)',
                    }}
                >

                    <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                        5. Close-out & As-Built Drawings
                    </Typography>

                    <Field.DatePicker name="fields.closeOutAndAsBuiltDrawingsCompletionDate" label="Completion Date" />
                    <Field.Autocomplete
                        name="Status"
                        label="Status"
                        autoHighlight
                        options={Status.map((option) => option)}
                        getOptionLabel={(option) => option}
                        renderOption={(props, option) => (
                            <li {...props} key={option}>
                                {option}
                            </li>
                        )}
                    />

                </Box>

            </Stack>

        </Card>

    );

    const renderReimbursementStatus = (

        <Card>
            <CardHeader title="Reimbursement Status" sx={{ mb: 3 }} />
            <Divider />

            <Stack spacing={3} sx={{ p: 3 }}>

                <Field.Checkbox name="fields.checklist1" label={<Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                    Deductible amount, if any. Refer to attached document / statement of account							
                </Typography>} />

                <Field.Checkbox name="fields.checklist2" label={<Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                    Deductible amount not applicable							
                </Typography>} />

            </Stack>

        </Card>

    );

    const renderDepositClearance = (

        <Card>
            <CardHeader title="Fit-out Deposit Cleared by" sx={{ mb: 3 }} />
            <Divider />

            <Stack spacing={3} sx={{ p: 3 }}>

                <Box
                    columnGap={2}
                    rowGap={3}
                    display="grid"
                    gridTemplateColumns={{
                        xs: 'repeat(1, 1fr)',
                        md: 'repeat(2, 1fr)',
                    }}
                >

                    <Field.Text name="RDDName" label="RDD - Tenancy Delivery Manager" disabled/>
                    <Field.Autocomplete
                        name="ConfirmationStatus"
                        label="Confirmation Status"
                        autoHighlight
                        options={ConfirmationStatus.map((option) => option)}
                        getOptionLabel={(option) => option}
                        renderOption={(props, option) => (
                            <li {...props} key={option}>
                                {option}
                            </li>
                        )}
                    />

                    <Field.DatePicker name="fields.rddConfirmationDate" label="Confirmation Date" />
                </Box>

                <Divider sx={{ borderStyle: 'dashed' }} />

                <Box
                    columnGap={2}
                    rowGap={3}
                    display="grid"
                    gridTemplateColumns={{
                        xs: 'repeat(1, 1fr)',
                        md: 'repeat(2, 1fr)',
                    }}
                >

                    <Field.Text name="FinanceName" label="Asset Transaction/Finance Department" disabled/>
                    <Field.Autocomplete
                        name="ConfirmationStatus"
                        label="Confirmation Status"
                        autoHighlight
                        options={ConfirmationStatus.map((option) => option)}
                        getOptionLabel={(option) => option}
                        renderOption={(props, option) => (
                            <li {...props} key={option}>
                                {option}
                            </li>
                        )}
                    />

                    <Field.DatePicker name="fields.financeConfirmationDate" label="Confirmation Date" />
                </Box>

                <Divider sx={{ borderStyle: 'dashed' }} />

                <Box
                    columnGap={2}
                    rowGap={3}
                    display="grid"
                    gridTemplateColumns={{
                        xs: 'repeat(1, 1fr)',
                        md: 'repeat(2, 1fr)',
                    }}
                >

                    <Field.Text name="MallManagemetName" label="Mall Management (GM)" disabled/>
                    <Field.Autocomplete
                        name="ConfirmationStatus"
                        label="Confirmation Status"
                        autoHighlight
                        options={ConfirmationStatus.map((option) => option)}
                        getOptionLabel={(option) => option}
                        renderOption={(props, option) => (
                            <li {...props} key={option}>
                                {option}
                            </li>
                        )}
                    />

                    <Field.DatePicker name="fields.generalManagerConfirmationDate" label="Confirmation Date" />
                </Box>

            </Stack>

        </Card>

    );

    const renderActions = (
        <Box sx={{ width: '100%' }}>
            <Stack spacing={3} direction="column" alignItems="flex-end" flexWrap="wrap">
                <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
                {!currentForm21 ? 'Submit' : 'Save changes'}
                </LoadingButton>
            </Stack>
        </Box>
    );

    return (
        <Form methods={methods} onSubmit={onSubmit}>
            <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
                {renderLease}
                {renderTarRequest}
                {renderRddUse}
                {renderReimbursementStatus}
                {renderDepositClearance}
                {renderActions}
            </Stack>
        </Form>
    );

};