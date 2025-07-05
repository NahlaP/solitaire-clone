import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormHGRTemplateView } from 'src/sections/forms/formHGR/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 31);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Hoarding Graphics Removal | ${shopName}`,
  };
}

export default async function FormHGRExtractionPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const data = await getFormInformation(id, 31);

  if (!data) return <NotFoundView hideLayout />;

  return <FormHGRTemplateView data={data} />;
}
