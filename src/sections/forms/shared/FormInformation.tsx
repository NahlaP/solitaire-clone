import { Card, CardHeader, Box, Divider, Stack, MenuItem } from '@mui/material';
import { Field } from 'src/components/hook-form';
import useIsMobile from 'src/hooks/use-mobile';
import { Category } from 'src/sections/category/view/category-list';
import { Unit } from 'src/sections/unit-main/view/unit-list';
import { useCategoryStore } from 'src/store/useCategories';

const FormInformation: React.FC<{
  isApproved: boolean;
  description?: string;
  edit?: boolean;
  unitList?: Unit[];
  categoryList?: Category[];
  nonPtlf?: boolean;
}> = ({ isApproved, description, edit, unitList, categoryList, nonPtlf }) => {
  const isMobile = useIsMobile();

  return (
    <Card>
      <CardHeader
        title="TENANCY LOCATION"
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
        {edit && unitList && (
          <Field.Select
            name="unitId"
            label="Unit List"
            disabled={isApproved || nonPtlf}
            placeholder="Select Unit"
          >
            {unitList.map((unit) => (
              <MenuItem key={unit.id} value={unit.id}>
                {unit.unitNumber}
              </MenuItem>
            ))}
          </Field.Select>
        )}

        <Field.Text
          name="shopName"
          label="Proposed Shop Name"
          disabled={nonPtlf}
          key={nonPtlf ? `${Math.random()}` : undefined}
        />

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
            name={nonPtlf ? 'unitNumber' : 'unitDetails.unitNumber'}
            label="Unit Number"
          />
          <Field.Text
            key={`${Math.random()}`}
            disabled={true}
            name={nonPtlf ? 'area' : 'unitDetails.area'}
            label="Unit Area(sqm)"
          />
          <Field.Text
            key={`${Math.random()}`}
            disabled={true}
            name={nonPtlf ? 'floor' : 'unitDetails.floor'}
            label="Unit Floor"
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
          <Field.Select
            placeholder="Select Category"
            name="categoryId"
            label="Unit Category"
            disabled={isApproved || nonPtlf}
            sx={{
              textTransform: 'capitalize',
            }}
            key={nonPtlf ? `${Math.random()}` : undefined}
          >
            {categoryList
              ?.filter((item) => item.isParent)
              .map((unit) => (
                <MenuItem key={unit.id} value={unit.id} sx={{ textTransform: 'capitalize' }}>
                  {unit.name.replace(/_/g, ' ')}
                </MenuItem>
              ))}
          </Field.Select>
          <Field.Select
            placeholder="Select Subcategory"
            name="subcategoryId"
            label="Unit Subcategory"
            disabled={isApproved || nonPtlf}
            key={nonPtlf ? `${Math.random()}` : undefined}
          >
            {categoryList
              ?.filter((item) => !item.isParent)
              .map((unit) => (
                <MenuItem key={unit.id} value={unit.id} sx={{ textTransform: 'capitalize' }}>
                  {unit.name.replace(/_/g, ' ')}
                </MenuItem>
              ))}
          </Field.Select>
        </Box>

        {/* <Field.Text disabled={isApproved} name="fields.areaComment" label="Area / Comment" multiline rows={4} /> */}
      </Stack>
    </Card>
  );
};

export default FormInformation;
