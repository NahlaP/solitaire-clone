import type { GridCellParams } from '@mui/x-data-grid';

import  { Label } from "src/components/label"

import { type archInspectionItem } from "src/types/forms/form15";

type Props ={
    row: archInspectionItem,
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
