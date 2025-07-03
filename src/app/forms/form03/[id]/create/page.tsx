import { getFormInformation } from 'src/lib/api';
import { Form03CreateView } from 'src/sections/forms/form03/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 2);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 03 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function Form03CreatePage({ params }: Props) {
  const { id } = params;
  return <Form03CreateView unitId={id} />;
}
