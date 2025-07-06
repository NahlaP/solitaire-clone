import { getFormInformation } from 'src/lib/api';
import { Form10CreateView } from 'src/sections/forms/form10/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 19);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 10 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function Form10CreatePage({ params }: Props) {
  const { id } = params;
  return <Form10CreateView unitId={id} />;
}
