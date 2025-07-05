import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { CivilDefenseDrawingCreateView } from 'src/sections/forms/formCivilDefenseDrawing/view';
import { CivilDefenseDrawingEditView } from 'src/sections/forms/formCivilDefenseDrawing/view/formCivilDefenseDrawing-edit-view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 14);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Civil Defense Drawing | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function FormCivilDefenseDrawingCreatePage({ params }: Props) {
  const { id } = params;

  const data = await getFormInformation(id, 14);

  console.log('data', data);

  if (!data) return <NotFoundView hideLayout />;

  return <CivilDefenseDrawingEditView unitId={id} data={data} />;
}
