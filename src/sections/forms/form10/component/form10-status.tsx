import { Grid } from "@mui/material";
import { Field } from "src/components/hook-form";
import StatusField from "../../fields/status-field";

interface Props {
  name?: string;
  disabled?: boolean;
  isTar?: boolean;
  isTarDisabled?: boolean;
  isApprover?: boolean;
  isApproverDisabled?: boolean;
}

const Form10Status: React.FC<Props> = ({
  name,
  disabled,
  isTar,
  isApprover,
  isTarDisabled,
  isApproverDisabled
}) => (
  <Grid container spacing={2} mb={2}>
    <Grid item md={12} lg={4}>
      <Field.DatePicker
        name={`formFields.${name}request`}
        label="Requested Date"
        disabled={disabled || !isTar || isTarDisabled}
      />
    </Grid>
    <Grid item md={12} lg={4}>
      <Field.DatePicker
        name={`formFields.${name}inspection`}
        disabled={disabled || !isApprover || isTarDisabled || isApproverDisabled}
        label="Inspection Date"
      />
    </Grid>
    <Grid item md={12} lg={4}>
      <StatusField
        name={`formFields.${name}status`}
        label="Status"
        disabled={disabled || !isApprover || isTarDisabled || isApproverDisabled}
      />
    </Grid>
  </Grid>
);

export default Form10Status;