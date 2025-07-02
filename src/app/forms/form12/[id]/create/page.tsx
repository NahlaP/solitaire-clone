import { getFormInformation } from 'src/lib/api';
import { Form12CreateView } from 'src/sections/forms/form12/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 22);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 12 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function Form12CreatePage({ params }: Props) {
  const { id } = params;
  return <Form12CreateView unitId={id} />;
}
