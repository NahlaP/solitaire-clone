import { getFormInformation } from 'src/lib/api';
import { Form07CreateView } from 'src/sections/forms/form07/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 8);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 07 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function Form07CreatePage({ params }: Props) {
  const { id } = params;
  return <Form07CreateView unitId={id} />;
}
