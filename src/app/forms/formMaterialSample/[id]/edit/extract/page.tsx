import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormMaterialSampleTemplateView } from 'src/sections/forms/formMaterialSample/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 11);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Material Sample | ${shopName}`,
  };
}

export default async function MaterialSampleExtractionPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const data = await getFormInformation(id, 11);

  if (!data) return <NotFoundView hideLayout />;

  return <FormMaterialSampleTemplateView data={data} />;
}
