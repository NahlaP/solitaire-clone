import { getFormInformation } from 'src/lib/api';
import { CivilDefenseDrawingCreateView } from 'src/sections/forms/formCivilDefenseDrawing/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 14);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Civil Defense Drawing | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function FormCivilDefenseDrawingCreatePage({ params }: Props) {
  const { id } = params;
  return <CivilDefenseDrawingCreateView unitId={id} />;
}
