import { getFormInformation } from 'src/lib/api';
import { Form06CreateView } from 'src/sections/forms/form06/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 10);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 06 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function Form06CreatePage({ params }: Props) {
  const { id } = params;
  return <Form06CreateView unitId={id} />;
}
