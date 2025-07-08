import { Alert, AlertTitle, Typography } from '@mui/material';
import { FORMFLOW } from 'src/types/forms/form-names';

interface Props {
  statusId: number;
  formNumber: number;
  isEditor: boolean;
}

const SubmittedAlert: React.FC<Props> = ({ statusId, formNumber, isEditor }) => {
  const formReviewers = FORMFLOW[formNumber.toString()]?.reviewer || [];

  if (statusId !== 1 || !isEditor) return null;
  return (
    <Alert>
      <AlertTitle>Form Submitted</AlertTitle>
      <Typography variant="body2">
        Your form has been successfully submitted, please wait for a reviewer to process the form.
      </Typography>
      <Typography variant="body2" sx={{ mt: 1 }}>
        Reviewers: {formReviewers.join(', ')}
      </Typography>
    </Alert>
  );
};

export default SubmittedAlert;
