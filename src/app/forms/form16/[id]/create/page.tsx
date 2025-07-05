import { getFormInformation } from 'src/lib/api';
import { Form16CreateView } from 'src/sections/forms/form16/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 26);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 16 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function Form16CreatePage({ params }: Props) {
  const { id } = params;
  return <Form16CreateView unitId={id} />;
}
