import { MenuItem } from "@mui/material"
import { Field, RHFSelectProps } from "src/components/hook-form"


const StatusField:React.FC<Omit<RHFSelectProps, "children">> = (props) => {
  return (
    <Field.Select {...props}>
      <MenuItem value="approved">Approved</MenuItem>
      <MenuItem value="notapproved">Not Approved</MenuItem>
    </Field.Select>
  )
}

export default StatusField;