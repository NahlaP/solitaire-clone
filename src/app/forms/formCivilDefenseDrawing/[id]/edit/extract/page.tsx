import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormCivilDefenseDrawingTemplateView } from 'src/sections/forms/formCivilDefenseDrawing/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 14);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Civil Defense Drawing | ${shopName}`,
  };
}

export default async function FormCivilDefenseDrawingExtractionPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const data = await getFormInformation(id, 14);

  if (!data) return <NotFoundView hideLayout />;

  return <FormCivilDefenseDrawingTemplateView data={data} />;
}
