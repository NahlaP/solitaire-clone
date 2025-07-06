import { getFormInformation } from 'src/lib/api';
import { Form04CreateView } from 'src/sections/forms/form04/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 7);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 04 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function Form04CreatePage({ params }: Props) {
  const { id } = params;
  return <Form04CreateView unitId={id} />;
}
