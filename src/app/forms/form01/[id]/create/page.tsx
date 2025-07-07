import { getFormInformation } from 'src/lib/api';
import { Form01CreateView } from 'src/sections/forms/form01/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 1);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 01 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function Form01CreatePage({ params }: Props) {
  const { id } = params;
  return <Form01CreateView unitId={id} />;
}
