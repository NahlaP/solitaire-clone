import { getFormInformation } from 'src/lib/api';
import { Form15CreateView } from 'src/sections/forms/form15/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 24);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 15 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function Form15CreatePage({ params }: Props) {
  const { id } = params;
  return <Form15CreateView unitId={id} />;
}
