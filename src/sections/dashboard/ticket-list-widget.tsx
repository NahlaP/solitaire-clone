import Box from "@mui/material/Box"
import Card from "@mui/material/Card"
import Table from "@mui/material/Table"
import Button from "@mui/material/Button"
import Divider from "@mui/material/Divider";
import TableBody from "@mui/material/TableBody";
import CardHeader from "@mui/material/CardHeader";
import TableContainer from "@mui/material/TableContainer";

import {Scrollbar} from "src/components/scrollbar";
import {TableNoData, TableHeadCustom} from "src/components/table";

import {Iconify} from "../../components/iconify";

const COLUMN_LABEL = [
    {id: 'type', label: 'Type'},
    {id: 'subject', label: 'Subject'},
    {id: 'priority', label: 'Priority'},
    {id: 'status', label: 'Status'},
]

export default function TicketListWidget(){
    return (
        <Card>
            <CardHeader
                title="Tickets"
                sx={{ pb: 2, backgroundColor: "rgba(0,0,0,0.05)" }}
                action={
                    <Button
                        startIcon={<Iconify icon="mingcute:add-line" />}
                        color= 'primary'
                    >
                        New Ticket
                    </Button>
                }
            />
            <TableContainer>
                <Scrollbar>
                    <Table>
                        <TableHeadCustom sx={{background: "rgba(0,0,0,0.5)"}} headLabel={COLUMN_LABEL}/>
                        <TableBody>
                            <TableNoData notFound/>
                        </TableBody>
                    </Table>
                </Scrollbar>
            </TableContainer>

            <Divider sx={{ borderStyle: 'dashed' }}/>

            <Box sx={{ p: 3, textAlign: 'right' }}>
                <Button
                    size="small"
                    endIcon={
                        <Iconify icon="eva:arrow-ios-forward-fill" />
                    }
                >
                    View All
                </Button>
            </Box>
        </Card>
    )
}
