// Types
import { useCallback } from "react";
import { useForm, Controller } from 'react-hook-form'

import Stack from '@mui/material/Stack'
// mui
import Dialog from '@mui/material/Dialog'
import Button from '@mui/material/Button'
import LoadingButton from '@mui/lab/LoadingButton'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import {DateField} from "@mui/x-date-pickers/DateField";

// components
import { Form, Field } from 'src/components/hook-form';

import {type archInspectionItem } from "src/types/forms/form15";


type Props = {
    open: boolean;
    onClose: VoidFunction;
    onEditCreate: (item: archInspectionItem) => void;
    newId: number;
    currentItem?: archInspectionItem;
}

export default function NewItemDialog({open, onClose, onEditCreate, newId, currentItem}: Props){

    const methods = useForm({
        // resolver: yupResolver(snagItemSchema),
        // defaultValues,
    });

    const {
        handleSubmit,
        setValue,
        control,
        formState: {isSubmitting},
    } = methods;

    const handleDrop = useCallback(
        (acceptedFiles: File[]) => {
            const file = acceptedFiles[0];

            const newFile = Object.assign(file, {preview: URL.createObjectURL(file),})

            if (file) {
                setValue('photoReference', newFile, {shouldValidate: true })
            }
        }, [setValue]
    );

    const handleRemoveFile = useCallback(
        () => {
            // setValue('photoReference', null)
        }, []
    )

    return (
        <Form methods={methods}>
            <Dialog fullWidth maxWidth='sm' open={open} onClose={onClose}>
                <DialogTitle> { currentItem ? 'Edit Snag Item' : 'Add New Snag Item' }</DialogTitle>
                <DialogContent dividers>
                    <Stack spacing={3}>
                        <Field.Text name="itemDescription" label="Item Description" multiline rows={2} />
                        <Stack spacing={1.5}>
                            <Field.Autocomplete name='status' options={['OPEN','CLOSED']} />
                        </Stack>
                        <Stack spacing={1.5}>
                            <Controller
                            name="fields.completionDate"
                            control={control}
                            render={({field, fieldState: {error}}) => (
                                <DateField
                                    {...field}
                                    label="Acknowledgement Date"
                                    format="dd-MMM-yy"
                                    disabled/>

                            )}
                            />

                            <Controller
                            name="fields.reInspectionDate"
                            control={control}
                            render={({field, fieldState: {error}}) => (
                                <DateField
                                    {...field}
                                    label="Acknowledgement Date"
                                    format="dd-MMM-yy"
                                    disabled/>

                            )}
                            />
                        </Stack>
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button color="inherit" variant="outlined"  onClick={onClose}>Cancel</Button>
                    <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
                        { currentItem ? 'Save' : 'Add' }
                    </LoadingButton>
                </DialogActions>
            </Dialog>
        </Form>
    )

}

