import { getFormInformation } from 'src/lib/api';
import { Form14CreateView } from 'src/sections/forms/form14/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 23);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 14 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function Form14CreatePage({ params }: Props) {
  const { id } = params;
  return <Form14CreateView unitId={id} />;
}
