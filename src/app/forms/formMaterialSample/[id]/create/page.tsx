import { getFormInformation } from 'src/lib/api';
import { MaterialSampleCreateView } from 'src/sections/forms/formMaterialSample/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 11);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Material Sample | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function FormMaterialSampleCreatePage({ params }: Props) {
  const { id } = params;
  return <MaterialSampleCreateView unitId={id} />;
}
