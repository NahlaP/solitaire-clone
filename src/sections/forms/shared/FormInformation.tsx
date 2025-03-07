import { Card, CardHeader, Box, Divider, Stack } from "@mui/material";
import { Field } from "src/components/hook-form";
import useIsMobile from "src/hooks/use-mobile";

const FormInformation:React.FC<{
  isApproved: boolean;
  description?: string;
}> = ({
  isApproved,
  description
}) => {

  const isMobile = useIsMobile();

  return (
    <Card>
      <CardHeader
        title="TENANCY LOCATION"
        subheader={
          <Box>
            Development and Unit Information
            {isMobile && (
              <Box>
                {description}
              </Box>
            )}
          </Box>
        }
        sx={{ mb: 3 }}
      />
      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="tenantDetails.shop" label="Development" disabled={isApproved} />

        <Box
          columnGap={2}
          rowGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Field.Text disabled={isApproved} name="unitDetails.unitNumber" label="Unit Number" />
          <Field.Text disabled={isApproved} name="unitDetails.area" label="Unit Area(sqm)" />
          <Field.Text disabled={isApproved} name="unitDetails.floor" label="Unit Floor" />
          <Field.Text disabled={isApproved} name="unitDetails.zone" label="Unit Zone" />
          <Field.Select
            placeholder='Select Category'
            name="unitDetails.category"
            label="Unit Category"
            disabled={isApproved}
            
          >
            {["F&B", "Line Shop", "Anchor"].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Field.Select>
          <Field.Text disabled={isApproved} name="unitDetails.subCategory" label="Sub-Category" />
        </Box>

        <Field.Text disabled={isApproved} name="fields.areaComment" label="Area / Comment" multiline rows={4} />
      </Stack>
    </Card>
  )
}

export default FormInformation;