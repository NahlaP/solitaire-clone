import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { MaterialSampleEditView } from 'src/sections/forms/formMaterialSample/view/formMaterialSample-edit-view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 11);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Material Samples | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function FormMaterialSampleEditPage({ params }: Props) {
  const { id } = params;

  const data = await getFormInformation(id, 11);

  if (!data) return <NotFoundView hideLayout />;

  return <MaterialSampleEditView unitId={id} data={data} />;
}
