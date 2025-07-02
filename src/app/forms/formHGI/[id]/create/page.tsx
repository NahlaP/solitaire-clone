import { getFormInformation } from 'src/lib/api';
import { FormHGICreateView } from 'src/sections/forms/formHGI/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 18);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Hoarding Graphics Installation | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function FormHGICreatePage({ params }: Props) {
  const { id } = params;
  return <FormHGICreateView unitId={id} />;
}
