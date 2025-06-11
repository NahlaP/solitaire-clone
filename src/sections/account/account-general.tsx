import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { isValidPhoneNumber } from 'react-phone-number-input/input';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

import { fData } from 'src/utils/format-number';

import { toast } from 'src/components/snackbar';
import { Form, Field, schemaHelper } from 'src/components/hook-form';

import { useAuthContext, useMockedUser } from 'src/auth/hooks';
import Signature from 'src/components/signature/signature';
import { USERAPI, UserType, UserTypeSchema } from 'src/types/official/user';
import { CardHeader } from '@mui/material';
import awsAxios from 'src/utils/aws-axios';

// ----------------------------------------------------------------------

export type UpdateUserSchemaType = zod.infer<typeof UpdateUserSchema>;

export const UpdateUserSchema = zod.object({
  displayName: zod.string().min(1, { message: 'Name is required!' }),
  email: zod
    .string()
    .min(1, { message: 'Email is required!' })
    .email({ message: 'Email must be a valid email address!' }),
  photoURL: schemaHelper.file({ message: { required_error: 'Avatar is required!' } }),
  phoneNumber: schemaHelper.phoneNumber({ isValidPhoneNumber }),
  country: schemaHelper.objectOrNull({ message: { required_error: 'Country is required!' } }),
  address: zod.string().min(1, { message: 'Address is required!' }),
  state: zod.string().min(1, { message: 'State is required!' }),
  city: zod.string().min(1, { message: 'City is required!' }),
  zipCode: zod.string().min(1, { message: 'Zip code is required!' }),
  about: zod.string().min(1, { message: 'About is required!' }),
  // Not required
  isPublic: zod.boolean(),
});

export function AccountGeneral() {
  const { user, setState } = useAuthContext();

  const defaultValues:UserType = {
    address: user?.address || '',
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    initials: user?.initials || '',
    contact: user?.contact || '',
    email: user?.email || '',
    role: user?.role || '',
  };

  const methods = useForm<UserType>({
    // mode: 'all',
    resolver: zodResolver(UserTypeSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      const { data:response, status } = await awsAxios.put(`${USERAPI}/${encodeURIComponent(user?.PK || "")}`, {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        contact: data.contact,
        address: data.address,
        initials: data.initials,
        role: data.role,
        units: user?.units,
        updatedBy: user?.PK
      });
      
      console.log('response', response, status);

      if (status === 200) {
        toast.success('Update success!');
        setState?.({
          user: response,
          loading: false,
        });
      } else {
        toast.error('Update failed!');
      }
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Grid container spacing={3}>
        <Grid xs={12} md={4}>
          <Card
            sx={{
              pt: 10,
              pb: 5,
              px: 3,
              textAlign: 'center',
            }}
          >
            <Field.UploadAvatar
              name="photoURL"
              maxSize={3145728}
              helperText={
                <Typography
                  variant="caption"
                  sx={{
                    mt: 3,
                    mx: 'auto',
                    display: 'block',
                    textAlign: 'center',
                    color: 'text.disabled',
                  }}
                >
                  Allowed *.jpeg, *.jpg, *.png, *.gif
                  <br /> max size of {fData(3145728)}
                </Typography>
              }
            />

            <Field.Switch
              name="isPublic"
              labelPlacement="start"
              label="Public profile"
              sx={{ mt: 5 }}
            />

            <Stack spacing={1} direction="column" alignItems="center" sx={{ mt: 3 }}>
            
            <Signature
              sx={{ width: '100%',py: 2 }}
            />
            <Button variant="soft" color="error" fullWidth>
              Delete user
            </Button>
            </Stack>
          </Card>
        </Grid>

        <Grid xs={12} md={8}>
          <Card sx={{ p: 3 }}>
            {/* <CardHeader
              title="Account Information"
            /> */}
            <Box
              rowGap={3}
              columnGap={2}
              display="grid"
              gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }}
              
            >
              <Field.Text name="email" label="Email address" disabled />
              <Field.Text name="role" label="Role" disabled />
              <Field.Text name="firstName" label="First name" />
              <Field.Text name="lastName" label="Last name" />
              <Field.Text name="initials" label="Initials" />
              <Field.Text name="contact" label="Contact number" />
              <Field.Text name="address" label="Address" />
              {/* <Field.Text name="displayName" label="Name" />
              <Field.Text name="email" label="Email address" />
              <Field.Phone name="phoneNumber" label="Phone number" />
              <Field.Text name="address" label="Address" />

              <Field.CountrySelect name="country" label="Country" placeholder="Choose a country" />

              <Field.Text name="state" label="State/region" />
              <Field.Text name="city" label="City" />
              <Field.Text name="zipCode" label="Zip/code" /> */}
            </Box>

            <Stack spacing={3} alignItems="flex-end" sx={{ mt: 3 }}>
              {/* <Field.Text name="about" multiline rows={4} label="About" /> */}

              <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
                Save changes
              </LoadingButton>
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Form>
  );
}
