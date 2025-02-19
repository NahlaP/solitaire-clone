import { TableRow, TableCell } from "@mui/material";

interface Props {
  number: number;
  title: string;
  days?: number;
  date: string;  
}

export default function MilestoneRow({
  number,
  title,
  days,
  date
}:Props){
  return (
    <TableRow>
      <TableCell>{number}</TableCell>
      <TableCell>{title}</TableCell>
      <TableCell>{days}</TableCell>
      <TableCell>{date}</TableCell>
    </TableRow>
  ) 
}