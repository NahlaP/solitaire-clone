import { getFormInformation } from 'src/lib/api';
import { FormHGRCreateView } from 'src/sections/forms/formHGR/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 31);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Hoarding Graphics Removal | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function FormHGRCreatePage({ params }: Props) {
  const { id } = params;
  return <FormHGRCreateView unitId={id} />;
}
