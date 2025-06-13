import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

// mui
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';

// routes
import { paths } from 'src/routes/paths';
import { usePathname, useRouter } from 'src/routes/hooks';

// components
import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';

// types
import { SetFormDefaultValues } from 'src/types/forms/form';
import { type IForm03, Form03Schema, type Form03SchemaType } from 'src/types/forms/form03';
import FormInformation from '../shared/FormInformation';
import { useCategoryStore } from 'src/store/useCategories';
import { editData, saveData, setBaseData } from 'src/lib/api';
import awsAxios from 'src/utils/aws-axios';
import { POSTPTLFAPI } from 'src/types/ptlf';
import { useUserStore } from 'src/store/useUserStore';
import { useAuthContext } from 'src/auth/hooks';
import { FORMFLOW } from 'src/types/forms/form-names';
import useExtract from 'src/auth/hooks/use-extract';

type Props = {
  currentForm03?: IForm03;
  unitNo?: string;
};

export default function Form03NewEditForm({ currentForm03, unitNo }: Props) {
  const { categories } = useCategoryStore();
  const pathName = usePathname();
  const { user } = useAuthContext();
  const defaultValues = useMemo(() => (currentForm03 ? currentForm03 : undefined), [currentForm03]);

  const isApproved = currentForm03?.statusId === 2;

  const methods = useForm<Form03SchemaType>({
    resolver: zodResolver(Form03Schema),
    defaultValues,
  });

  const router = useRouter();

  const {
    reset,
    watch,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  // if edit then fetch the ptlf to insert base data
  useEffect(() => {
    if (categories.length > 0) {
      const fetchData = async () => {
        if (!currentForm03) {
          const data = await setBaseData(unitNo || '', 2);

          const findCategory = categories.find((category) => category.id === data.categoryId);
          const findSubCategory = categories.find((category) => category.id === data.subcategoryId);

          reset({
            ...data,
            categoryName: findCategory?.name || '',
            subcategoryName: findSubCategory?.name || '',
          });
        }
      };

      fetchData();
    }
  }, [categories]);

  const saveAsDraft = async () => {
    const data = watch();

    try {
      let response: {
        success: boolean;
        message: string;
      } = {
        success: false,
        message: '',
      };

      if (!currentForm03) {
        const serverResponse = await saveData({
          ...data,
          statusId: 0,
          createdByName: `${user?.firstName} ${user?.lastName}`,
        });

        response = serverResponse;
      } else {
        const serverResponse = await editData(
          unitNo || '',
          2,
          {
            ...data,
            statusId: 0,
            updatedByName: `${user?.firstName} ${user?.lastName}`,
          },
          user?.userId || ''
        );

        response = serverResponse;
      }

      if (response.success) {
        toast.success(response.message);

        if (!currentForm03) {
          router.replace(`/forms/form03/${unitNo}/edit`);
        }

        if (currentForm03) {
          router.refresh();
        }
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error(error);
      toast.error('Something went wrong');
    }
  };

  const onSubmit = handleSubmit(
    async (data) => {
      try {
        let response: {
          success: boolean;
          message: string;
        } = {
          success: false,
          message: '',
        };

        if (!currentForm03) {
          const serverResponse = await saveData({
            ...data,
            statusId: 1,
            createdByName: `${user?.firstName} ${user?.lastName}`,
          });

          response = serverResponse;
        } else {
          const serverResponse = await editData(
            unitNo || '',
            2,
            {
              ...data,
              statusId: 1,
              updatedByName: `${user?.firstName} ${user?.lastName}`,
            },
            user?.userId || ''
          );

          response = serverResponse;
        }

        if (response.success) {
          toast.success(response.message);

          if (!currentForm03) {
            router.replace(`/forms/form03/${unitNo}/edit`);
          }

          if (currentForm03) {
            router.refresh();
          }
        } else {
          toast.error(response.message);
        }
      } catch (error) {
        console.error(error);
        toast.error('Something went wrong');
      }
    },
    (err) => {
      console.error(err);
      toast.error('Please fill all required fields');
    }
  );

  const renderMilestoneList = (
    <Card>
      <CardHeader title="MILESTONE DATES as per the LEASE" subheader="Checklist" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Design
        </Typography>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          1. Kick-off Meeting
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day1"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="formFields.komDate" label="Date" />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          2. Tenant Authorized Rep(TAR) Appointment (Form 2)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day2"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.tarAppointmentDate"
            label="Date"
          />
        </Box>
        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          3. Designer Appointment (Form 2)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day3"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.designerAppointmentDate"
            label="Date"
          />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          4. *Concept Design Submission (Form 4)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day4"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.conceptDesignSubmissionDate"
            label="Date"
          />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          5. *ARCH Detail Design Compliant submission date 5/5a
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day5"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.archDetailCompliantSubmissionDate"
            label="Date"
          />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          6. *MEP Detail Design Compliant submission date (Form 6)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day6"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.mepDrawingCompliantSubmissionDate"
            label="Date"
          />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          7. Contractor Appointment (Form 2)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day7"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.contractorAppointmentDate"
            label="Date"
          />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          8. *Fit-out period as per the lease (no. of)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day8"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.fitOutAsPerLeaseDate"
            label="Date"
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Authority
        </Typography>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          9. Municipality building permit
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day9"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.municipalityBuildingPermitDate"
            label="Date"
          />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          10. Civil Defense Fire Life Safety drawing approval
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day10"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.civilDefenseFireLifeSafetyApprovalDate"
            label="Date"
          />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          11. Civil Defense LPG drawing approval (if applicable)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day11"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.civilDefenseShopDrawingApprovalLPGDate"
            label="Date"
          />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          12. SEC/W&E drawing approval
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day12"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.weDrawingApprovalDate"
            label="Date"
          />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          13. OTHERS: CID/HA/CB/Food Authority (if applicable)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day13"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker disabled={isApproved} name="formFields.othersDate" label="Date" />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Execution
        </Typography>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          14. *Estimated Unit Handover/ Fit-out Commencement Date (Form 8)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day14"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.earlyUnitHandoverDate"
            label="Date"
          />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          15. Site Mobilization NOC can proceed upon compliance (Form 9)
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day15"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.siteMobilizationNOCDate"
            label="Date"
          />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          16. Ceiling Closure
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day16"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.ceilingClosureDate"
            label="Date"
          />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          17. Shop Front Start
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day17"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.shopFrontStartDate"
            label="Date"
          />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          18. Second Fix Start
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day18"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.secondFixStartDate"
            label="Date"
          />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          19. Shop front Completion and Signage
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day19"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.shopFrontCompletionAndSignageDate"
            label="Date"
          />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          20. MEP Services Energization Start
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day20"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.mepServicesEnergisationStartDate"
            label="Date"
          />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          21. Merchandise/ Stocking Start
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day21"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.merchandisingStartDate"
            label="Date"
          />
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          22. *Estimated Opening Date
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="Day22"
            label="Days"
            placeholder="0"
            type="number"
            InputLabelProps={{ shrink: true }}
            disabled
          />

          <Field.DatePicker
            disabled={isApproved}
            name="formFields.estimatedOpeningTradeDate"
            label="Date"
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderPenalty = (
    <Card>
      <CardHeader title="PENALTY STRUCTURE" subheader="(applicable as per Lease)" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
          Penalty
        </Typography>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          <Field.Text
            name="unitName"
            label="Amount"
            placeholder="0.00"
            type="number"
            InputLabelProps={{ shrink: true }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Box component="span" sx={{ color: 'text.disabled' }}>
                    AED
                  </Box>
                </InputAdornment>
              ),
            }}
            disabled
          />
          <Field.Text name="Location" label="Time" disabled />
        </Box>
      </Stack>
    </Card>
  );

  const renderConfirmation = (
    <Card>
      <CardHeader title="MILESTONE PROGRAM CONFIRMATION" subheader="Signatories" sx={{ mb: 3 }} />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          {/* TODO TO BE CHANGED LATER TAR */}
          <Field.Text
            name=""
            label="Tenant Authorized Representative(TAR)"
            value={'Nashwa Hijazi'}
            disabled
          />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            disabled={isApproved}
            value={'Approved'}
            autoHighlight
            options={['Approved', 'Not Approved']}
          />
          <Field.DatePicker
            disabled={isApproved}
            name="formFields.tarConfirmationDate"
            label="Confirmation Date"
          />
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          {/* TODO TO BE CHANGED LATER RDD */}
          <Field.Text
            name=""
            label="Landlord Representative(RDD)"
            value={'VILMA GANDIA'}
            disabled
          />
          <Field.Autocomplete
            name="ConfirmationStatus"
            label="Confirmation Status"
            disabled={isApproved}
            autoHighlight
            value={'Approved'}
            options={['Approved', 'Not Approved']}
          />
          <Field.DatePicker
            disabled={isApproved}
            name="formFields.landlordConfirmationDate"
            label="Confirmation Date"
          />
        </Box>
      </Stack>
    </Card>
  );

  const renderActions = (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3} direction="row" alignItems="flex-end" justifyContent="end" flexWrap="wrap">
        {!isApproved && (
          <>
            <LoadingButton
              variant="contained"
              size="large"
              onClick={saveAsDraft}
              loading={isSubmitting}
              disabled={isApproved}
            >
              Save as Draft
            </LoadingButton>
            <LoadingButton
              type="submit"
              variant="contained"
              size="large"
              loading={isSubmitting}
              disabled={isApproved}
            >
              {!currentForm03 ? 'Submit' : 'Save changes'}
            </LoadingButton>
          </>
        )}
        {isApproved && (
          <LoadingButton
            size="large"
            variant="contained"
            color="primary"
            onClick={() => router.push(`${pathName}/extract`)}
          >
            Extract
          </LoadingButton>
        )}
      </Stack>
    </Box>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
        <FormInformation
          isApproved={isApproved}
          description="TENANT'S FIT-OUT PROGRAMME MILESTONE"
          nonPtlf
          categoryList={categories}
        />
        {renderMilestoneList}
        {/* {renderPenalty} */}
        {/* {renderConfirmation} */}
        {renderActions}
      </Stack>
    </Form>
  );
}
