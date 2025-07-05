import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormCivilDefenseNOCTemplateView } from 'src/sections/forms/formCivilDefence/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 20);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Civil Defense NOC | ${shopName}`,
  };
}

export default async function FormCivilDefenseNOCExtractionPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const data = await getFormInformation(id, 20);

  if (!data) return <NotFoundView hideLayout />;

  return <FormCivilDefenseNOCTemplateView data={data} />;
}
