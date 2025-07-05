import { getFormInformation } from 'src/lib/api';
import { FormHGPCreateView } from 'src/sections/forms/formHGP/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 13);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Hoarding Graphics and Payment | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function FormHGPCreatePage({ params }: Props) {
  const { id } = params;
  return <FormHGPCreateView unitId={id} />;
}
