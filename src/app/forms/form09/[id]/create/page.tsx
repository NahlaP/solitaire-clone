import { getFormInformation } from 'src/lib/api';
import { Form09CreateView } from 'src/sections/forms/form09/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 15);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 09 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function Form09CreatePage({ params }: Props) {
  const { id } = params;
  return <Form09CreateView unitId={id} />;
}
