import type { GridCellParams } from '@mui/x-data-grid';

import Stack from "@mui/material/Stack"
import Avatar from "@mui/material/Avatar";

import  { Label } from "src/components/label"

import { type archFinalSnagItem } from "src/types/forms/form16";

type Props ={
    row: archFinalSnagItem,
    index: number,
}

type ParamsProps = {
    params: GridCellParams;
};

export function RenderCellStatus({ params }: ParamsProps) {
    return (
        <Label variant="soft" color={(params.row.status === 'OPEN' && 'info') || 'success'}>
            {params.row.status}
        </Label>
    );
}

export function RenderCellPhotoRef({ params }: ParamsProps) {
    return (
        <Stack direction="row" spacing={1}>
            {params.row.photoReference.map(
                (url: string) => (
                    <Avatar variant="square" src={url}/>
                )
            )}
        </Stack>
    )
}
