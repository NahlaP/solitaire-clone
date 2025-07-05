import { getFormInformation } from 'src/lib/api';
import { Form17CreateView } from 'src/sections/forms/form17/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 27);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 17 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function Form17CreatePage({ params }: Props) {
  const { id } = params;
  return <Form17CreateView unitId={id} />;
}
