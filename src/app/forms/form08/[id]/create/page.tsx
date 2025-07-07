import { getFormInformation } from 'src/lib/api';
import { Form08CreateView } from 'src/sections/forms/form08/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 16);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 08 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function Form08CreatePage({ params }: Props) {
  const { id } = params;
  return <Form08CreateView unitId={id} />;
}
