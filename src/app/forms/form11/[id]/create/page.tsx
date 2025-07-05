import { getFormInformation } from 'src/lib/api';
import { Form11CreateView } from 'src/sections/forms/form11/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 21);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 11 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function Form11CreatePage({ params }: Props) {
  const { id } = params;
  return <Form11CreateView unitId={id} />;
}
