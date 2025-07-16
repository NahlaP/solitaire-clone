import { TableRow, TableCell } from '@mui/material';

interface Props {
  number: number;
  title: string;
  days?: number;
  date: string;
  version?: React.ReactNode;
}

export default function HistoricalRow({ number, title, days, date, version }: Props) {
  return (
    <TableRow>
      <TableCell>{number}</TableCell>
      <TableCell>{title}</TableCell>
      {/* <TableCell>{date}</TableCell> */}
      <TableCell>{version}</TableCell>
    </TableRow>
  );
}
