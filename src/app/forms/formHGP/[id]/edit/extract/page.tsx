import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormHGPTemplateView } from 'src/sections/forms/formHGP/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 13);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Hoarding Graphics and Payment | ${shopName}`,
  };
}

export default async function FormHGPExtractionPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const data = await getFormInformation(id, 13);

  if (!data) return <NotFoundView hideLayout />;

  return <FormHGPTemplateView data={data} />;
}
