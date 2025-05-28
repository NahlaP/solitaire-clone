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

import {Form15ItemSchema, Form15ItemType, type archInspectionItem } from "src/types/forms/form15";
import { zodResolver } from "@hookform/resolvers/zod";
import { MenuItem } from "@mui/material";
import { toast } from "sonner";
import { uuidv4 } from "src/utils/uuidv4";


type Props = {
    open: boolean;
    onClose: VoidFunction;
    onEditCreate: (item: Form15ItemType) => void;
    newId: number;
    currentItem?: Form15ItemType;
}

export default function NewItemDialog({open, onClose, onEditCreate, newId, currentItem}: Props){

    const methods = useForm<Form15ItemType>({
        resolver: zodResolver(Form15ItemSchema),
    });

    const {
        handleSubmit,
        setValue,
        control,
        reset,
        formState: {isSubmitting},
    } = methods;

    const submit = handleSubmit((data) => {
        onEditCreate({
            ...data,
            id: uuidv4()
        })
        reset();
    }, (error) => {
        console.error('Form submission error:', error);
        toast.error("Missing fields")
    });

    // const handleDrop = useCallback(
    //     (acceptedFiles: File[]) => {
    //         const file = acceptedFiles[0];

    //         const newFile = Object.assign(file, {preview: URL.createObjectURL(file),})

    //         if (file) {
    //             setValue('photoReference', newFile, {shouldValidate: true })
    //         }
    //     }, [setValue]
    // );

    // const handleRemoveFile = useCallback(
    //     () => {
    //         // setValue('photoReference', null)
    //     }, []
    // )

    return (
            <Dialog fullWidth maxWidth='sm' open={open} onClose={onClose}>
                <Form methods={methods} onSubmit={submit}>
                <DialogTitle> { currentItem ? 'Edit Snag Item' : 'Add New Snag Item' }</DialogTitle>
                <DialogContent dividers>
                    <Stack spacing={3} pt={1}>
                        <Field.Text name="snagDescription" label="Item Description" multiline rows={2} />
                        <Stack spacing={1.5}>
                            {/* <Field.Autocomplete name='status' options={['OPEN','CLOSED']} /> */}
                            <Field.Select
                                name="status"
                                label="Status"
                            >
                                <MenuItem value="OPEN">Open</MenuItem>
                                <MenuItem value="CLOSED">Closed</MenuItem>
                            </Field.Select>
                        </Stack>
                        <Stack spacing={1.5}>

                            <Field.DatePicker
                                name="completionDate"
                                label="Completion Date"
                            />
                           
                            <Field.DatePicker
                                name="reinspectionDate"
                                label="Reinspection Date"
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
                </Form>
            </Dialog>
    )

}

