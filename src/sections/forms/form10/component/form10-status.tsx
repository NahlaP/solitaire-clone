import { Grid } from "@mui/material";
import { Field } from "src/components/hook-form";

interface Props {
  name?: string;
}

const Form10Status:React.FC<Props> = () => (
  <Grid container spacing={2} mb={2}>
    <Grid item md={12} lg={4}>
      <Field.DatePicker
      name=""
      label="Requested Date"
      />
    </Grid>
    <Grid item md={12} lg={4}>
      <Field.DatePicker
      name=""
      label="Inspection Date"
      />
    </Grid>
    <Grid item md={12} lg={4}>
      <Field.Autocomplete
        name=""
        label="Status"
        options={['Approved', 'Not Approved']}
      />
    </Grid>
  </Grid>  
);


export default Form10Status;