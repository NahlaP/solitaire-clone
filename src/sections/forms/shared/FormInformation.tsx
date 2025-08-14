import { Card, CardHeader, Box, Divider, Stack, MenuItem } from '@mui/material';
import { Field } from 'src/components/hook-form';
import useIsMobile from 'src/hooks/use-mobile';
import { Category } from 'src/sections/category/view/category-list';
import { Unit } from 'src/sections/unit-main/view/unit-list';
import { useCategoryStore } from 'src/store/useCategories';
import { Autocomplete, TextField } from '@mui/material';
import { Controller, useFormContext } from 'react-hook-form';

const AutocompleteField = ({
  name,
  label,
  options,
  getOptionLabel,
  disabled,
  sx,
}: {
  name: string;
  label: string;
  options: any[];
  getOptionLabel: (option: any) => string;
  disabled?: boolean;
  sx?: any;
}) => (
  <Controller
    name={name}
    render={({ field, fieldState }) => (
      <Autocomplete
        options={options}
        getOptionLabel={getOptionLabel}
        value={options.find((option) => option.id === field.value) || null}
        onChange={(_, newValue) => field.onChange(newValue ? newValue.id : '')}
        disabled={disabled}
        sx={sx}
        isOptionEqualToValue={(option, value) => option.id === value.id}
        renderInput={(params) => (
          <TextField
            {...params}
            label={label}
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
            fullWidth
          />
        )}
      />
    )}
  />
);

const FormInformation: React.FC<{
  isApproved: boolean;
  description?: string;
  edit?: boolean;
  unitList?: Unit[];
  categoryList?: Category[];
  nonPtlf?: boolean;
  showSectionNumber?: boolean;
  showFloorZoneSectionNumber?: boolean;
  showUnitNumberSectionNumber?: boolean;
  showUnitCategorySectionNumber?: boolean;
  showAreaCommentSectionNumber?: boolean;
}> = ({
  isApproved,
  description,
  edit,
  unitList,
  categoryList,
  nonPtlf,
  showSectionNumber,
  showFloorZoneSectionNumber,
  showUnitNumberSectionNumber,
  showUnitCategorySectionNumber,
  showAreaCommentSectionNumber,
}) => {
  const isMobile = useIsMobile();
  const { watch } = useFormContext();

  // Watch the categoryId field to determine if subcategory should be enabled
  const categoryId = watch('categoryId');

  return (
    <Card>
      <CardHeader
        title={showSectionNumber ? 'SECTION 1 - TENANCY LOCATION' : 'TENANCY LOCATION'}
        subheader={
          <Box>
            Development and Unit Information
            {isMobile && <Box>{description}</Box>}
          </Box>
        }
        sx={{ mb: 3 }}
      />
      {/* <Divider /> */}

      <Stack spacing={3} sx={{ p: 3 }}>
        {edit && unitList ? (
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: 2,
            }}
          >
            <AutocompleteField
              name="unitId"
              label="Unit List"
              options={unitList}
              getOptionLabel={(option) => option.unitNumber || ''}
              disabled={isApproved || nonPtlf}
              sx={{ maxWidth: { md: '100px' }, width: '100%', flex: { md: '0 0 auto' } }}
            />

            <Field.Text
              name="shopName"
              label="Proposed Shop Name"
              disabled={nonPtlf}
              key={nonPtlf ? `${Math.random()}` : undefined}
            />
          </Box>
        ) : (
          <Field.Text
            name="shopName"
            label="Proposed Shop Name"
            disabled={nonPtlf}
            key={nonPtlf ? `${Math.random()}` : undefined}
          />
        )}

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          <Field.Text
            key={`${Math.random()}`}
            disabled={true}
            name={nonPtlf ? 'floor' : 'unitDetails.floor'}
            label={showFloorZoneSectionNumber ? '1.2 Floor/ Zone' : 'Floor/ Zone'}
          />
          <Field.Text
            key={`${Math.random()}`}
            disabled={true}
            name={nonPtlf ? 'unitNumber' : 'unitDetails.unitNumber'}
            label={showUnitNumberSectionNumber ? '1.3 Unit Number' : 'Unit Number'}
          />
          <Field.Text
            key={`${Math.random()}`}
            disabled={true}
            name={nonPtlf ? 'area' : 'unitDetails.area'}
            label="Unit Area(sqm)"
          />

          {/* <Field.Text
            key={`${Math.random()}`}
            disabled={true}
            name={nonPtlf ? 'zone' : 'unitDetails.zone'}
            label="Unit Zone"
          /> */}
        </Box>

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <AutocompleteField
            name="categoryId"
            label={showUnitCategorySectionNumber ? '1.4 Unit Category' : 'Unit Category'}
            options={categoryList?.filter((item) => item.isParent) || []}
            getOptionLabel={(option) => option.name.replace(/_/g, ' ')}
            disabled={isApproved || nonPtlf}
            sx={{ textTransform: 'capitalize' }}
          />
          <AutocompleteField
            name="subcategoryId"
            label="Unit Subcategory"
            options={categoryList?.filter((item) => !item.isParent) || []}
            getOptionLabel={(option) => option.name.replace(/_/g, ' ')}
            disabled={isApproved || nonPtlf || !categoryId}
            sx={{ textTransform: 'capitalize' }}
          />
        </Box>

        <Field.Text
          disabled={isApproved}
          name="fields.areaComment"
          label={showAreaCommentSectionNumber ? '1.5 Area / Comment' : 'Area/ Comment'}
          multiline
          rows={2}
        />
      </Stack>
    </Card>
  );
};

export default FormInformation;
